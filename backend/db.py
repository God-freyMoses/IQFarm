import hashlib
import logging
import os
import secrets
from typing import Optional

import psycopg2
from psycopg2.extras import RealDictCursor

logger = logging.getLogger(__name__)

DB_NAME = os.getenv("IQFARM_DB_NAME", "IQFarm_db")
DB_USER = os.getenv("IQFARM_DB_USER", "postgres")
DB_PASSWORD = os.getenv("IQFARM_DB_PASSWORD", "123456")
DB_HOST = os.getenv("IQFARM_DB_HOST", "127.0.0.1")
DB_PORT = os.getenv("IQFARM_DB_PORT", "5432")


def get_connection(dbname: Optional[str] = None):
    conn = psycopg2.connect(
        dbname=dbname or DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
        host=DB_HOST,
        port=DB_PORT,
    )
    conn.autocommit = True
    return conn


def init_db():
    admin_conn = None
    conn = None
    try:
        admin_conn = psycopg2.connect(
            dbname="postgres",
            user=DB_USER,
            password=DB_PASSWORD,
            host=DB_HOST,
            port=DB_PORT,
        )
        admin_conn.autocommit = True
        with admin_conn.cursor() as cur:
            cur.execute("SELECT 1 FROM pg_database WHERE datname = %s", (DB_NAME,))
            exists = cur.fetchone()
            if not exists:
                cur.execute(f"CREATE DATABASE {DB_NAME}")
                logger.info("Created PostgreSQL database %s", DB_NAME)

        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id SERIAL PRIMARY KEY,
                    full_name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    password_hash TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
                """
            )
            cur.execute(
                """
                CREATE TABLE IF NOT EXISTS user_sessions (
                    token TEXT PRIMARY KEY,
                    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
                """
            )
        logger.info("PostgreSQL tables are ready")
        return True
    except Exception as exc:
        logger.error("Database initialization failed: %s", exc)
        raise
    finally:
        if conn is not None:
            conn.close()
        if admin_conn is not None:
            admin_conn.close()


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 200_000).hex()
    return f"{salt}:{digest}"


def verify_password(password: str, stored_hash: str) -> bool:
    if not stored_hash or ":" not in stored_hash:
        return False
    salt, digest = stored_hash.split(":", 1)
    expected = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 200_000).hex()
    return expected == digest


def create_session(user_id: int) -> str:
    token = secrets.token_hex(24)
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute("INSERT INTO user_sessions (token, user_id) VALUES (%s, %s)", (token, user_id))
        return token
    finally:
        conn.close()


def validate_session(token: str):
    if not token:
        return None
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                SELECT u.id, u.full_name, u.email
                FROM user_sessions s
                JOIN users u ON u.id = s.user_id
                WHERE s.token = %s
                """,
                (token,),
            )
            return cur.fetchone()
    finally:
        conn.close()


def get_user_by_email(email: str):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("SELECT id, full_name, email, password_hash FROM users WHERE email = %s", (email.lower(),))
            return cur.fetchone()
    finally:
        conn.close()


def create_user(full_name: str, email: str, password: str):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                "INSERT INTO users (full_name, email, password_hash) VALUES (%s, %s, %s) RETURNING id, full_name, email",
                (full_name, email.lower(), hash_password(password)),
            )
            return cur.fetchone()
    finally:
        conn.close()
