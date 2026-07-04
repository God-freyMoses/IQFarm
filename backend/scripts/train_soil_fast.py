"""
Efficient soil classifier quick training.
Uses tf.data so the full pipeline is fast.
"""
import os, json, time
import numpy as np
import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout, BatchNormalization
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
TRAIN_DIR = os.path.join(ROOT, "Soil", "Train")
TEST_DIR = os.path.join(ROOT, "Soil", "test")
MODELS_DIR = os.path.join(ROOT, "models")
MODEL_PATH = os.path.join(MODELS_DIR, "soil_classifier.keras")
LABELS_PATH = os.path.join(MODELS_DIR, "class_names.json")

IMG_SIZE = (180, 180)
BATCH_SIZE = 64
EPOCHS = 15

class_names = sorted([d for d in os.listdir(TRAIN_DIR) if os.path.isdir(os.path.join(TRAIN_DIR, d))])
print("Classes:", class_names)
with open(LABELS_PATH, "w") as f:
    json.dump(class_names, f)

def load_folder(folder):
    xs, ys = [], []
    for ci, name in enumerate(class_names):
        p = os.path.join(folder, name)
        files = os.listdir(p)
        for fn in files:
            try:
                img = tf.keras.utils.load_img(os.path.join(p, fn), target_size=IMG_SIZE)
                xs.append(tf.keras.utils.img_to_array(img))
                ys.append(ci)
            except Exception as e:
                print("skip", fn, e)
    return np.array(xs, dtype=np.float32), np.array(ys, dtype=np.int32)

print("Loading train data...")
train_x, train_y = load_folder(TRAIN_DIR)
print("Loading test data...")
test_x, test_y = load_folder(TEST_DIR)
print("train:", train_x.shape, "test:", test_x.shape)

train_y_oh = tf.keras.utils.to_categorical(train_y, num_classes=len(class_names))
test_y_oh = tf.keras.utils.to_categorical(test_y, num_classes=len(class_names))

train_ds = tf.data.Dataset.from_tensor_slices((train_x, train_y_oh)).shuffle(2048)
train_ds = train_ds.map(lambda x, y: (x/255.0, y), num_parallel_calls=tf.data.AUTOTUNE)
train_ds = train_ds.map(lambda x, y: (
    tf.image.random_flip_left_right(x),
    y
)).map(lambda x, y: (
    tf.image.random_brightness(x, 0.2),
    y
)).map(lambda x, y: (
    tf.clip_by_value(x, 0.0, 1.0),
    y
)).batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE)

val_ds = tf.data.Dataset.from_tensor_slices((test_x, test_y_oh))
val_ds = val_ds.map(lambda x, y: (x/255.0, y), num_parallel_calls=tf.data.AUTOTUNE)
val_ds = val_ds.batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE)

print("Building model...")
base = MobileNetV2(weights="imagenet", include_top=False, input_shape=(*IMG_SIZE, 3))
base.trainable = False
x = base.output
x = GlobalAveragePooling2D()(x)
x = BatchNormalization()(x)
x = Dense(256, activation="relu")(x)
x = Dropout(0.4)(x)
out = Dense(len(class_names), activation="softmax")(x)
model = Model(inputs=base.input, outputs=out)

model.compile(optimizer=tf.keras.optimizers.Adam(3e-4), loss="categorical_crossentropy", metrics=["accuracy"])

callbacks = [
    EarlyStopping(monitor="val_accuracy", patience=5, restore_best_weights=True),
    ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=2, min_lr=1e-6),
]

print(f"Training {EPOCHS} epochs...")
start = time.time()
model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS, callbacks=callbacks, verbose=1)
print(f"First stage done in {time.time()-start:.0f}s")

print("Fine-tuning top layers...")
base.trainable = True
model.compile(optimizer=tf.keras.optimizers.Adam(1e-5), loss="categorical_crossentropy", metrics=["accuracy"])
model.fit(train_ds, validation_data=val_ds, epochs=8, callbacks=callbacks, verbose=1)

print("Saving...")
model.save(MODEL_PATH)
print("Saved:", MODEL_PATH)
print("File size:", os.path.getsize(MODEL_PATH)//1024//1024, "MB")
