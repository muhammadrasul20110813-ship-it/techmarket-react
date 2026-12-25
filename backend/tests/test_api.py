"""36–37-mavzu talablarini avtomatik tekshirish (izolyatsiyalangan SQLite bazada)."""

import os

os.environ.setdefault("DATABASE_URL", "postgresql://test:test@localhost/neondb")

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.pool import StaticPool
from sqlmodel import SQLModel, Session, create_engine, func, select

import main
from boshlangich import boshlangich_malumot_yukla
from database import session_ol
from models import Buyurtma, BuyurtmaQatori, Mahsulot, Mijoz, Toifa


@pytest.fixture()
def app_client():
    """Har test uchun toza baza va FastAPI TestClient (lifespan ishga tushmaydi)."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(engine)
    boshlangich_malumot_yukla(engine)
    main.app.dependency_overrides[session_ol] = lambda: Session(engine)
    client = TestClient(main.app)
    yield client, engine
    main.app.dependency_overrides.clear()
    engine.dispose()


def test_modellar_va_foreign_key(app_client):
    assert len(SQLModel.metadata.tables) >= 4
    fk_soni = sum(len(t.__table__.foreign_keys) for t in (Toifa, Mahsulot, Mijoz, Buyurtma, BuyurtmaQatori))
    assert fk_soni >= 2


def test_seed_faqat_boshda_bir_marta(app_client):
    client, engine = app_client
    boshlangich_malumot_yukla(engine)  # qayta chaqirish takror yozmasligi kerak
    with Session(engine) as s:
        assert s.exec(select(func.count()).select_from(Toifa)).one() == 5
        assert s.exec(select(func.count()).select_from(Mahsulot)).one() == 10


def test_royxat_va_filtrlar(app_client):
    client, _ = app_client
    assert len(client.get("/mahsulotlar").json()) == 10
    assert len(client.get("/mahsulotlar?toifa=Noutbuklar").json()) == 2
    assert len(client.get("/mahsulotlar?toifa_id=2").json()) == 2
    assert len(client.get("/toifalar").json()) == 5
    assert len(client.get("/toifalar/1/mahsulotlar").json()) == 2


def test_bitta_mahsulot_va_maxsus_404(app_client):
    client, _ = app_client
    r = client.get("/mahsulotlar/1")
    assert r.status_code == 200
    assert r.json()["nomi"] == "ProBook Air 14"
    r = client.get("/mahsulotlar/999")
    assert r.status_code == 404
    assert "AI'siz" in r.json()["detail"]


def test_post_validatsiya_va_toifa_404(app_client):
    client, _ = app_client
    r = client.post("/mahsulotlar", json={"nomi": "AeroBook 15", "narx": 10900000, "toifa_id": 1})
    assert r.status_code == 201
    assert r.json()["id"] > 10

    r = client.post("/mahsulotlar", json={"nomi": "A", "narx": -5, "toifa_id": 1})
    assert r.status_code == 422

    r = client.post("/mahsulotlar", json={"nomi": "   ", "narx": 100, "toifa_id": 1})
    assert r.status_code == 422

    r = client.post("/mahsulotlar", json={"nomi": "Test", "narx": 100, "toifa_id": 999})
    assert r.status_code == 404
    assert r.json()["detail"] == "Toifa topilmadi"


def test_patch_va_delete(app_client):
    client, _ = app_client
    r = client.patch("/mahsulotlar/1", json={"nomi": "Yangi nom"})
    assert r.status_code == 200
    assert r.json()["nomi"] == "Yangi nom"
    assert client.delete("/mahsulotlar/1").status_code == 200
    assert client.get("/mahsulotlar/1").status_code == 404


def test_buyurtma_atomiklik(app_client):
    client, engine = app_client
    mijoz = client.post("/mijozlar", json={"ism": "Ali", "telefon": "+998901234567"})
    assert mijoz.status_code == 201
    mijoz_id = mijoz.json()["id"]

    # Bitta noto'g'ri mahsulot butun buyurtmani bekor qilishi kerak.
    r = client.post(
        "/buyurtmalar",
        json={
            "mijoz_id": mijoz_id,
            "manzil": "Toshkent, Yunusobod",
            "qatorlar": [{"mahsulot_id": 1, "soni": 1}, {"mahsulot_id": 999, "soni": 1}],
        },
    )
    assert r.status_code == 404
    with Session(engine) as s:
        assert s.exec(select(func.count()).select_from(Buyurtma)).one() == 0

    r = client.post(
        "/buyurtmalar",
        json={
            "mijoz_id": mijoz_id,
            "manzil": "Toshkent, Yunusobod",
            "qatorlar": [{"mahsulot_id": 1, "soni": 2}],
        },
    )
    assert r.status_code == 201
    assert len(r.json()["qatorlar"]) == 1
    assert r.json()["qatorlar"][0]["narx"] == 9450000
