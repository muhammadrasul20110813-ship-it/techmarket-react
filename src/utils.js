export function narxFormat(summa) {
  return String(summa).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function yakuniyNarx(mahsulot) {
  const chegirma = Number(mahsulot.chegirma) || 0;
  if (chegirma > 0 && chegirma < 100) {
    return Math.round((mahsulot.narx * (100 - chegirma)) / 100);
  }
  return mahsulot.narx;
}
