import { temaOku, temaYaz, sepetOku } from "./depolama.js";

const KIMLIK_SATIRI = "Ödev 1 | Busenur Yalçın | 240053008";

export function ortakBaslat() {
  console.log(KIMLIK_SATIRI);

  const temaDugme = document.querySelector("#temaDugme");
  const mobilDugme = document.querySelector("#mobilMenuDugme");
  const gezinme = document.querySelector("#anaGezinme");

  const mevcutTema = temaOku();
  temaUygula(mevcutTema, temaDugme);

  if (temaDugme) {
    temaDugme.addEventListener("click", () => {
      const koyuAktif = document.body.classList.toggle("koyu");
      const yeniTema = koyuAktif ? "koyu" : "acik";
      temaYaz(yeniTema);
      temaDugme.textContent = koyuAktif ? "Açık tema" : "Koyu tema";
    });
  }

  if (mobilDugme && gezinme) {
    mobilDugme.addEventListener("click", () => {
      const acik = gezinme.classList.toggle("acik");
      mobilDugme.setAttribute("aria-expanded", String(acik));
    });
  }

  sepetRozetiGuncelle();
}

function temaUygula(tema, dugme) {
  const koyu = tema === "koyu";
  document.body.classList.toggle("koyu", koyu);
  if (dugme) {
    dugme.textContent = koyu ? "Açık tema" : "Koyu tema";
  }
}

export function sepetRozetiGuncelle() {
  const menuBaglanti = document.querySelector("#menuBaglanti");
  if (!menuBaglanti) {
    return;
  }
  const sepet = sepetOku();
  let toplam = 0;
  for (const satir of sepet) {
    toplam += Number(satir.adet) || 0;
  }
  menuBaglanti.textContent = `Menü (${toplam})`;
}