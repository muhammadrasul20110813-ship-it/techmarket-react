from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from sqlmodel import Session, func, select

from boshlangich import boshlangich_malumot_yukla
from database import engine, jadvalarni_yarat, session_ol
from models import Buyurtma, BuyurtmaQatori, Mahsulot, Mijoz, Toifa


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Server yonganda: jadvallarni yaratamiz va baza bo'sh bo'lsa to'ldiramiz.
    jadvalarni_yarat()
    boshlangich_malumot_yukla(engine)
    yield


app = FastAPI(
    title="TechMarket API",
    version="1.0.0",
    description="Qaldirg'och/TechMarket do'koni uchun backend API (FastAPI + PostgreSQL).",
    lifespan=lifespan,
)

# Frontend (Vite/Netlify) so'rov yuborishi uchun.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

SessionDep = Annotated[Session, Depends(session_ol)]


# ---------- Yordamchi sxemalar (so'rov tanasi) ----------

class YangiMahsulot(BaseModel):
    nomi: str = Field(min_length=2, description="Mahsulot nomi (kamida 2 belgi)")
    narx: int = Field(gt=0, description="Narxi so'mda, 0 dan katta")
    rasm: str = ""
    tavsif: str = ""
    mashhur: bool = False
    toifa_id: int = Field(gt=0, description="Qaysi toifaga tegishli (toifa id)")

    @field_validator("nomi")
    @classmethod
    def nomi_tekshir(cls, qiymat: str) -> str:
        tozalangan = qiymat.strip()
        if len(tozalangan) < 2:
            raise ValueError("Mahsulot nomi kamida 2 ta bob belgidan iborat bo'lishi kerak")
        return tozalangan


class MahsulotYangilash(BaseModel):
    nomi: str | None = Field(default=None, min_length=2)
    narx: int | None = Field(default=None, gt=0)
    rasm: str | None = None
    tavsif: str | None = None
    mashhur: bool | None = None
    toifa_id: int | None = Field(default=None, gt=0)

    @field_validator("nomi")
    @classmethod
    def nomi_tekshir(cls, qiymat: str | None) -> str | None:
        if qiymat is None:
            return None
        tozalangan = qiymat.strip()
        if len(tozalangan) < 2:
            raise ValueError("Mahsulot nomi kamida 2 ta bob belgidan iborat bo'lishi kerak")
        return tozalangan


class YangiToifa(BaseModel):
    nomi: str = Field(min_length=2, description="Toifa nomi")

    @field_validator("nomi")
    @classmethod
    def nomi_tekshir(cls, qiymat: str) -> str:
        tozalangan = qiymat.strip()
        if len(tozalangan) < 2:
            raise ValueError("Toifa nomi kamida 2 ta bob belgidan iborat bo'lishi kerak")
        return tozalangan


class YangiMijoz(BaseModel):
    ism: str = Field(min_length=2, description="Mijoz ismi")
    telefon: str = Field(min_length=7, description="Telefon raqami")

    @field_validator("ism", "telefon")
    @classmethod
    def matn_tekshir(cls, qiymat: str) -> str:
        tozalangan = qiymat.strip()
        if len(tozalangan) < 2:
            raise ValueError("Kamida 2 ta bob belgi kerak")
        return tozalangan


class BuyurtmaQatoriKiritish(BaseModel):
    mahsulot_id: int = Field(gt=0)
    soni: int = Field(default=1, ge=1)


class YangiBuyurtma(BaseModel):
    mijoz_id: int = Field(gt=0)
    manzil: str = Field(min_length=5, description="Yetkazib berish manzili")
    qatorlar: list[BuyurtmaQatoriKiritish]


# ---------- Umumiy ----------

@app.get("/", summary="Server holati")
def bosh_sahifa():
    return {"holat": "ok", "xabar": "TechMarket backend ishlayapti"}


@app.get("/statistika", summary="Do'kon statistikasi")
def statistika(session: SessionDep):
    jami = session.exec(select(func.count()).select_from(Mahsulot)).one()
    ortacha = session.exec(select(func.avg(Mahsulot.narx))).one()
    return {
        "mahsulotlar_soni": jami,
        "ortacha_narx": int(ortacha) if ortacha else 0,
    }


# ---------- Toifalar ----------

@app.get("/toifalar", summary="Barcha toifalar ro'yxati")
def toifalar_royxati(session: SessionDep):
    return session.exec(select(Toifa).order_by(Toifa.id)).all()


@app.post("/toifalar", status_code=201, summary="Yangi toifa qo'shish")
def toifa_qosh(yangi: YangiToifa, session: SessionDep):
    mavjud = session.exec(select(Toifa).where(Toifa.nomi == yangi.nomi)).first()
    if mavjud:
        raise HTTPException(status_code=400, detail="Bu nomli toifa allaqachon bor")
    toifa = Toifa(nomi=yangi.nomi)
    session.add(toifa)
    session.commit()
    session.refresh(toifa)
    return toifa


@app.get("/toifalar/{toifa_id}", summary="Bitta toifani olish")
def bitta_toifa(toifa_id: int, session: SessionDep):
    toifa = session.get(Toifa, toifa_id)
    if not toifa:
        raise HTTPException(status_code=404, detail="Toifa topilmadi")
    return toifa


@app.get("/toifalar/{toifa_id}/mahsulotlar", summary="Bitta toifadagi mahsulotlar")
def toifa_mahsulotlari(toifa_id: int, session: SessionDep):
    toifa = session.get(Toifa, toifa_id)
    if not toifa:
        raise HTTPException(status_code=404, detail="Toifa topilmadi")
    return session.exec(
        select(Mahsulot).where(Mahsulot.toifa_id == toifa_id)
    ).all()


# ---------- Mahsulotlar ----------

@app.get("/mahsulotlar", summary="Mahsulotlar ro'yxati (filtr bilan)")
def mahsulotlar_royxati(
    session: SessionDep,
    toifa_id: int | None = Query(default=None, description="Toifa ID bo'yicha filtr"),
    toifa: str | None = Query(default=None, description="Toifa nomi bo'yicha filtr"),
    mashhur: bool | None = Query(default=None, description="Faqat mashhurlar"),
    max_narx: int | None = Query(default=None, gt=0, description="Maksimal narx"),
):
    sorov = select(Mahsulot)
    if toifa is not None:
        topilgan = session.exec(select(Toifa).where(Toifa.nomi == toifa)).first()
        if topilgan is None:
            return []
        sorov = sorov.where(Mahsulot.toifa_id == topilgan.id)
    if toifa_id is not None:
        sorov = sorov.where(Mahsulot.toifa_id == toifa_id)
    if mashhur is not None:
        sorov = sorov.where(Mahsulot.mashhur == mashhur)
    if max_narx is not None:
        sorov = sorov.where(Mahsulot.narx <= max_narx)
    return session.exec(sorov.order_by(Mahsulot.id)).all()


@app.get("/mahsulotlar/mashhur", summary="Faqat mashhur mahsulotlar")
def mashhur_mahsulotlar(session: SessionDep):
    return session.exec(
        select(Mahsulot).where(Mahsulot.mashhur == True).order_by(Mahsulot.id)  # noqa: E712
    ).all()


@app.get("/mahsulotlar/{mahsulot_id}", summary="Bitta mahsulotni olish")
def bitta_mahsulot(mahsulot_id: int, session: SessionDep):
    mahsulot = session.get(Mahsulot, mahsulot_id)
    if not mahsulot:
        raise HTTPException(status_code=404, detail="Mahsulot topilmadi — AI'siz ham bu yerda yo'q")
    return mahsulot


@app.post("/mahsulotlar", status_code=201, summary="Yangi mahsulot qo'shish")
def mahsulot_qosh(yangi: YangiMahsulot, session: SessionDep):
    if session.get(Toifa, yangi.toifa_id) is None:
        raise HTTPException(status_code=404, detail="Toifa topilmadi")
    mahsulot = Mahsulot.model_validate(yangi)
    session.add(mahsulot)
    session.commit()
    session.refresh(mahsulot)
    return mahsulot


@app.patch("/mahsulotlar/{mahsulot_id}", summary="Mahsulotni yangilash")
def mahsulot_yangilash(mahsulot_id: int, yangilanish: MahsulotYangilash, session: SessionDep):
    mahsulot = session.get(Mahsulot, mahsulot_id)
    if not mahsulot:
        raise HTTPException(status_code=404, detail="Bunday mahsulot bizda yo'q")
    malumot = yangilanish.model_dump(exclude_unset=True)
    if "toifa_id" in malumot and session.get(Toifa, malumot["toifa_id"]) is None:
        raise HTTPException(status_code=404, detail="Toifa topilmadi")
    for kalit, qiymat in malumot.items():
        setattr(mahsulot, kalit, qiymat)
    session.add(mahsulot)
    session.commit()
    session.refresh(mahsulot)
    return mahsulot


@app.delete("/mahsulotlar/{mahsulot_id}", summary="Mahsulotni o'chirish")
def mahsulot_ochir(mahsulot_id: int, session: SessionDep):
    mahsulot = session.get(Mahsulot, mahsulot_id)
    if not mahsulot:
        raise HTTPException(status_code=404, detail="Bunday mahsulot bizda yo'q")
    session.delete(mahsulot)
    session.commit()
    return {"ok": True, "ochirildi": mahsulot_id}


# ---------- Mijozlar ----------

@app.get("/mijozlar", summary="Mijozlar ro'yxati")
def mijozlar_royxati(session: SessionDep):
    return session.exec(select(Mijoz).order_by(Mijoz.id)).all()


@app.post("/mijozlar", status_code=201, summary="Yangi mijoz qo'shish")
def mijoz_qosh(yangi: YangiMijoz, session: SessionDep):
    mavjud = session.exec(select(Mijoz).where(Mijoz.telefon == yangi.telefon)).first()
    if mavjud:
        raise HTTPException(status_code=400, detail="Bu telefon allaqachon ro'yxatda")
    mijoz = Mijoz.model_validate(yangi)
    session.add(mijoz)
    session.commit()
    session.refresh(mijoz)
    return mijoz


# ---------- Buyurtmalar ----------

@app.get("/buyurtmalar", summary="Buyurtmalar ro'yxati")
def buyurtmalar_royxati(session: SessionDep):
    return session.exec(select(Buyurtma).order_by(Buyurtma.id.desc())).all()


@app.post("/buyurtmalar", status_code=201, summary="Yangi buyurtma yaratish")
def buyurtma_qosh(yangi: YangiBuyurtma, session: SessionDep):
    if session.get(Mijoz, yangi.mijoz_id) is None:
        raise HTTPException(status_code=404, detail="Bunday mijoz topilmadi")
    if not yangi.qatorlar:
        raise HTTPException(status_code=400, detail="Buyurtmada kamida 1 ta mahsulot bo'lsin")

    # Avval barcha mahsulotlarni tekshiramiz: xato bo'lsa buyurtma ham yaratilmaydi.
    mahsulotlar: dict[int, Mahsulot] = {}
    for q in yangi.qatorlar:
        mahsulot = session.get(Mahsulot, q.mahsulot_id)
        if mahsulot is None:
            raise HTTPException(status_code=404, detail=f"Mahsulot topilmadi: {q.mahsulot_id}")
        mahsulotlar[q.mahsulot_id] = mahsulot

    buyurtma = Buyurtma(mijoz_id=yangi.mijoz_id, manzil=yangi.manzil)
    session.add(buyurtma)
    session.flush()  # id ni olish, hali commit qilmaymiz

    for q in yangi.qatorlar:
        session.add(
            BuyurtmaQatori(
                buyurtma_id=buyurtma.id,
                mahsulot_id=q.mahsulot_id,
                soni=q.soni,
                narx=mahsulotlar[q.mahsulot_id].narx,  # sotilgan paytdagi narx
            )
        )

    try:
        session.commit()
    except Exception:
        session.rollback()
        raise

    qatorlar = session.exec(
        select(BuyurtmaQatori).where(BuyurtmaQatori.buyurtma_id == buyurtma.id)
    ).all()
    return {"buyurtma": buyurtma, "qatorlar": qatorlar}
