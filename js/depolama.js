const TEMA_ANAHTARI = "kiyikafe_tema";
const SEPET_ANAHTARI = "kiyikafe_sepet";
const KATEGORI_ANAHTARI = "kiyikafe_kategori";
const TALEPLER_ANAHTARI = "kiyikafe_talepler";

function guvenliOku(anahtar, varsayilan) {
  try {
    const ham = localStorage.getItem(anahtar);
    if (!ham) {
      return varsayilan;
    }
    return JSON.parse(ham);
  } catch {
    return varsayilan;
  }
}

export function temaOku() {
  const deger = localStorage.getItem(TEMA_ANAHTARI);
  return deger === "koyu" ? "koyu" : "acik";
}

export function temaYaz(tema) {
  localStorage.setItem(TEMA_ANAHTARI, tema === "koyu" ? "koyu" : "acik");
}

export function sepetOku() {
  const veri = guvenliOku(SEPET_ANAHTARI, []);
  return Array.isArray(veri) ? veri : [];
}

export function sepetYaz(sepet) {
  localStorage.setItem(SEPET_ANAHTARI, JSON.stringify(sepet));
}

export function kategoriOku() {
  const deger = localStorage.getItem(KATEGORI_ANAHTARI);
  return deger || "tumu";
}

export function kategoriYaz(kategori) {
  localStorage.setItem(KATEGORI_ANAHTARI, kategori);
}

export function talepleriOku() {
  const veri = guvenliOku(TALEPLER_ANAHTARI, []);
  return Array.isArray(veri) ? veri : [];
}

export function talepleriYaz(talepler) {
  localStorage.setItem(TALEPLER_ANAHTARI, JSON.stringify(talepler));
}