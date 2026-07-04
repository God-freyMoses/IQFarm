"""
Train / replace soil_classifier.keras with an EfficientNet-based classifier.
Defaults: 180x180, ~25 base epochs then 10 fine-tune epochs with LR reduction.
"""
import os
import json
import time
import numpy as np
import tensorflow as tf
from tensorflow.keras.applications import EfficientNetB4
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout, BatchNormalization
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau
from tensorflow.keras.preprocessing.image import ImageDataGenerator

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
TRAIN_DIR = os.path.join(ROOT, "Soil", "Train")
TEST_DIR = os.path.join(ROOT, "Soil", "test")
MODELS_DIR = os.path.join(ROOT, "models")
MODEL_PATH = os.path.join(MODELS_DIR, "soil_classifier.keras")
LABELS_PATH = os.path.join(MODELS_DIR, "class_names.json")

IMG_SIZE = (180, 180)
BATCH_SIZE = 16
EPOCHS = 25

class_names = sorted([d for d in os.listdir(TRAIN_DIR) if os.path.isdir(os.path.join(TRAIN_DIR, d))])
print("Classes:", class_names)
with open(LABELS_PATH, "w") as f:
    json.dump(class_names, f)

train_datagen = ImageDataGenerator(
    rescale=1 / 255.0,
    rotation_range=45,
    width_shift_range=0.25,
    height_shift_range=0.25,
    shear_range=0.25,
    zoom_range=0.35,
    horizontal_flip=True,
    fill_mode="nearest",
)
val_datagen = ImageDataGenerator(rescale=1 / 255.0)

print("Loading data...")
t0 = time.time()
train_data = train_datagen.flow_from_directory(
    TRAIN_DIR, target_size=IMG_SIZE, batch_size=BATCH_SIZE, class_mode="categorical"
)
val_data = val_datagen.flow_from_directory(
    TEST_DIR, target_size=IMG_SIZE, batch_size=BATCH_SIZE, class_mode="categorical"
)
print(f"Loaded in {time.time() - t0:.0f}s  train={train_data.n}  val={val_data.n}  classes={train_data.num_classes}")

NUM_CLASSES = len(class_names)
STEPS = min(train_data.n // BATCH_SIZE, 200)

base = EfficientNetB4(weights="imagenet", include_top=False, input_shape=(*IMG_SIZE, 3))
base.trainable = False

x = base.output
x = GlobalAveragePooling2D()(x)
x = BatchNormalization()(x)
x = Dense(512, activation="relu")(x)
x = Dropout(0.45)(x)
out = Dense(NUM_CLASSES, activation="softmax")(x)
model = Model(inputs=base.input, outputs=out)

opt = tf.keras.optimizers.Adam(3e-4)
model.compile(optimizer=opt, loss="categorical_crossentropy", metrics=["accuracy"])

cb = [
    EarlyStopping(monitor="val_accuracy", patience=7, restore_best_weights=True, verbose=1),
    ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=3, min_lr=1e-7, verbose=1),
]

print("Stage 1: head-only")
model.fit(
    train_data,
    validation_data=val_data,
    epochs=EPOCHS,
    steps_per_epoch=STEPS,
    callbacks=cb,
    verbose=1,
)

print("Stage 2: fine-tune top 60% of EfficientNet")
base.trainable = True
for layer in base.layers[: int(len(base.layers) * 0.4)]:
    layer.trainable = False

model.compile(optimizer=tf.keras.optimizers.Adam(1e-5), loss="categorical_crossentropy", metrics=["accuracy"])
model.fit(
    train_data,
    validation_data=val_data,
    epochs=10,
    steps_per_epoch=STEPS,
    callbacks=cb,
    verbose=1,
)

os.makedirs(MODELS_DIR, exist_ok=True)
model.save(MODEL_PATH)
print("Saved:", MODEL_PATH, "size_MB=", os.path.getsize(MODEL_PATH) // 1024 // 1024)
