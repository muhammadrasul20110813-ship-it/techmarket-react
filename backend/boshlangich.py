import json
from pathlib import Path

from sqlmodel import Session, select

from models import Mahsulot, Toifa

BOSHLANGICH_FAYL = Path(__file__).with_name("boshlangich.json")


def boshlangich_malumot_yukla(engine):
    """Baza bo'sh bo'lsa, boshlangich toifa va mahsulotlarni yozadi.

    Tekshiruv: bazada hech bo'lmaganda bitta toifa yoki mahsulot bormi?
    Bor bo'lsa, hech narsa qilmaymiz — shuning uchun server qayta yonganda
    ma'lumot takrorlanmaydi (mahsulotlar o'chirilgan, toifalar qolgan holatda
    ham unique toifa nomi xatosi chiqmaydi).
    """
    with Session(engine) as session:
        bor_toifa = session.exec(select(Toifa.id)).first()
        bor_mahsulot = session.exec(select(Mahsulot.id)).first()
        if bor_toifa is not None or bor_mahsulot is not None:
            return

        if not BOSHLANGICH_FAYL.exists():
            return

        malumotlar = json.loads(BOSHLANGICH_FAYL.read_text(encoding="utf-8"))

        # 1) Toifalarni yig'amiz: har nomdan bitta obyekt
        nomdan_toifa: dict[str, Toifa] = {}
        for m in malumotlar:
            nomi = m["toifa"]
            if nomi not in nomdan_toifa:
                nomdan_toifa[nomi] = Toifa(nomi=nomi)

        session.add_all(nomdan_toifa.values())
        session.commit()
        for t in nomdan_toifa.values():
            session.refresh(t)

        # 2) Mahsulotlarni toifa_id bilan yozamiz (id ni baza beradi)
        mahsulotlar = []
        for m in malumotlar:
            mahsulotlar.append(
                Mahsulot(
                    nomi=m["nomi"],
                    narx=m["narx"],
                    rasm=m.get("rasm", ""),
                    tavsif=m.get("tavsif", ""),
                    mashhur=bool(m.get("mashhur", False)),
                    toifa_id=nomdan_toifa[m["toifa"]].id,
                )
            )

        session.add_all(mahsulotlar)
        session.commit()
