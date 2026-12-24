import { ortakBaslat } from "./ortak.js";
import { menu } from "./menuVerisi.js";

ortakBaslat();

const ACILIS_SAATI = 8;
const KAPANIS_SAATI = 22;

function rozetiGuncelle() {
  const rozet = document.querySelector("#acikKapaliRozet");
  if (!rozet) {
    return;
  }
  const simdikiSaat = new Date().getHours();
  const acik = simdikiSaat >= ACILIS_SAATI && simdikiSaat < KAPANIS_SAATI;

  rozet.classList.remove("rozet-acik", "rozet-kapali");
  if (acik) {
    rozet.classList.add("rozet-acik");
    rozet.textContent = "Şu an açığız";
  } else {
    rozet.classList.add("rozet-kapali");
    const saatMetni = String(ACILIS_SAATI).padStart(2, "0");
    rozet.textContent = `Şu an kapalıyız · ${saatMetni}.00'de açılıyoruz`;
  }
}

function onerilenKartOlustur(urun) {
  const kart = document.createElement("article");
  kart.classList.add("onerilen-kart");

  const gorsel = document.createElement("img");
  gorsel.src = urun.gorsel;
  gorsel.alt = urun.ad;

  const baslik = document.createElement("h3");
  baslik.textContent = urun.ad;

  const aciklama = document.createElement("p");
  aciklama.textContent = urun.aciklama;

  const fiyat = document.createElement("p");
  fiyat.textContent = `${urun.fiyat} TL`;

  kart.append(gorsel, baslik, aciklama, fiyat);
  return kart;
}

function gununOnerisiniBaslat() {
  const kutu = document.querySelector("#gununOnerisiKutu");
  const dugme = document.querySelector("#baskaOnerDugme");
  if (!kutu || !dugme || menu.length === 0) {
    return;
  }

  let aktifId = -1;

  function yeniOneriSec() {
    const adaylar = menu.filter((urun) => urun.id !== aktifId);
    const havuz = adaylar.length > 0 ? adaylar : menu;
    const secilen = havuz[Math.floor(Math.random() * havuz.length)];
    aktifId = secilen.id;
    kutu.textContent = "";
    kutu.append(onerilenKartOlustur(secilen));
  }

  yeniOneriSec();
  dugme.addEventListener("click", yeniOneriSec);
}

function oneCikanlariCiz() {
  const izgara = document.querySelector("#oneCikanlarIzgara");
  if (!izgara) {
    return;
  }

  const yeniUrunler = menu.filter((urun) => urun.yeni === true);
  izgara.textContent = "";

  for (const urun of yeniUrunler) {
    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    const gorsel = document.createElement("img");
    gorsel.src = urun.gorsel;
    gorsel.alt = urun.ad;

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;

    const fiyat = document.createElement("p");
    fiyat.textContent = `${urun.fiyat} TL`;

    kart.append(gorsel, baslik, fiyat);
    izgara.append(kart);
  }
}

rozetiGuncelle();
gununOnerisiniBaslat();
oneCikanlariCiz();