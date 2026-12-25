from datetime import datetime, timezone
from sqlmodel import Field, SQLModel


class Toifa(SQLModel, table=True):
    """Mahsulot toifasi: masalan, Televizorlar."""

    id: int | None = Field(default=None, primary_key=True)
    nomi: str = Field(unique=True, index=True)


class Mahsulot(SQLModel, table=True):
    """Do'kondagi bitta mahsulot."""

    id: int | None = Field(default=None, primary_key=True)
    nomi: str
    narx: int
    rasm: str = ""
    tavsif: str = ""
    mashhur: bool = False
    toifa_id: int = Field(foreign_key="toifa.id")


class Mijoz(SQLModel, table=True):
    """Buyurtma bergan mijoz."""

    id: int | None = Field(default=None, primary_key=True)
    ism: str
    telefon: str = Field(unique=True, index=True)


class Buyurtma(SQLModel, table=True):
    """Mijoz bergan buyurtma (savat emas, tasdiqlangan zakaz)."""

    id: int | None = Field(default=None, primary_key=True)
    mijoz_id: int = Field(foreign_key="mijoz.id")
    manzil: str
    vaqt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    holat: str = "yangi"


class BuyurtmaQatori(SQLModel, table=True):
    """Buyurtmadagi bitta qator: qaysi mahsulot, nechta, qanchadan."""

    __tablename__ = "buyurtmaqatori"

    id: int | None = Field(default=None, primary_key=True)
    buyurtma_id: int = Field(foreign_key="buyurtma.id")
    mahsulot_id: int = Field(foreign_key="mahsulot.id")
    soni: int = Field(ge=1)
    narx: int  # sotilgan paytdagi narx
