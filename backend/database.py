import os
from pathlib import Path

from dotenv import load_dotenv
from sqlmodel import Session, SQLModel, create_engine

# .env har doim backend/ yonidan o'qiladi (qaysi papkadan ishga tushirilmasin).
load_dotenv(Path(__file__).with_name(".env"))

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL topilmadi. backend/.env faylga DATABASE_URL=... yozing."
    )

# Neon/SQLAlchemy uchun: postgresql:// -> postgresql+psycopg://
if DATABASE_URL.startswith("postgresql://"):
    DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg://", 1)

# pool_pre_ping: Neon uxlagan bo'lsa yoki ulanish uzilsa, qayta ulanadi.
engine = create_engine(DATABASE_URL, echo=False, pool_pre_ping=True)


def jadvalarni_yarat():
    SQLModel.metadata.create_all(engine)


def session_ol():
    with Session(engine) as session:
        yield session
