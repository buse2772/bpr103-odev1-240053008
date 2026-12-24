export const MAKS_ADET = 10;

export function sepeteEkle(sepet, urunId) {
  const id = Number(urunId);
  const mevcut = sepet.find((satir) => satir.id === id);

  if (!mevcut) {
    return [...sepet, { id, adet: 1 }];
  }

  if (mevcut.adet >= MAKS_ADET) {
    return sepet.map((satir) => ({ ...satir }));
  }

  return sepet.map((satir) =>
    satir.id === id ? { ...satir, adet: satir.adet + 1 } : { ...satir }
  );
}

export function adetArtir(sepet, urunId) {
  const id = Number(urunId);
  const mevcut = sepet.find((satir) => satir.id === id);
  if (!mevcut || mevcut.adet >= MAKS_ADET) {
    return sepet.map((satir) => ({ ...satir }));
  }

  return sepet.map((satir) =>
    satir.id === id ? { ...satir, adet: satir.adet + 1 } : { ...satir }
  );
}

export function adetAzalt(sepet, urunId) {
  const id = Number(urunId);
  const mevcut = sepet.find((satir) => satir.id === id);
  if (!mevcut) {
    return sepet.map((satir) => ({ ...satir }));
  }

  if (mevcut.adet <= 1) {
    return sepet.filter((satir) => satir.id !== id);
  }

  return sepet.map((satir) =>
    satir.id === id ? { ...satir, adet: satir.adet - 1 } : { ...satir }
  );
}

export function urunuCikar(sepet, urunId) {
  const id = Number(urunId);
  return sepet.filter((satir) => satir.id !== id);
}

export function sepetToplami(sepet, menuListesi) {
  let adet = 0;
  let tutar = 0;

  for (const satir of sepet) {
    const urun = menuListesi.find((item) => item.id === satir.id);
    const miktar = Number(satir.adet) || 0;
    adet += miktar;
    if (urun) {
      tutar += urun.fiyat * miktar;
    }
  }

  return { adet, tutar };
}