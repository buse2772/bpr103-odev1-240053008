import { ortakBaslat, sepetRozetiGuncelle } from "./ortak.js";
import { menu } from "./menuVerisi.js";
import { kategoriOku, kategoriYaz, sepetOku, sepetYaz } from "./depolama.js";
import { MAKS_ADET, sepeteEkle, adetArtir, adetAzalt, urunuCikar } from "./sepet.js";
import { kategorileriCiz, urunleriCiz, ozetiCiz, sepetiCiz, sinirUyarisiGoster } from "./menuEkrani.js";

ortakBaslat();

const KATEGORILER = ["tumu", "kahve", "soguk-icecek", "tatli", "atistirmalik"];

const kategoriKutu = document.querySelector("#kategoriDugmeleri");
const vejetaryenDugme = document.querySelector("#vejetaryenDugme");
const aramaGirdisi = document.querySelector("#menuArama");
const ozetElemani = document.querySelector("#menuOzet");
const izgaraElemani = document.querySelector("#menuIzgara");
const sepetListeElemani = document.querySelector("#sepetListe");
const sepetOzetElemani = document.querySelector("#sepetOzet");
const sepetUyariElemani = document.querySelector("#sepetUyari");
const sepetiBosaltDugme = document.querySelector("#sepetiBosaltDugme");

let seciliKategori = kategoriOku();
if (!KATEGORILER.includes(seciliKategori)) {
  seciliKategori = "tumu";
}
let sadeceVejetaryen = false;
let aramaMetni = "";
let sepet = sepetOku();

function filtreliUrunleriGetir() {
  const aranan = aramaMetni.trim().toLocaleLowerCase("tr");
  return menu.filter((urun) => {
    const kategoriUygun = seciliKategori === "tumu" || urun.kategori === seciliKategori;
    const vejUygun = !sadeceVejetaryen || urun.vejetaryen;
    const ad = urun.ad.toLocaleLowerCase("tr");
    const aciklama = urun.aciklama.toLocaleLowerCase("tr");
    const aramaUygun = aranan === "" || ad.includes(aranan) || aciklama.includes(aranan);
    return kategoriUygun && vejUygun && aramaUygun;
  });
}

function menuEkraniGuncelle() {
  kategorileriCiz(kategoriKutu, KATEGORILER, seciliKategori, (yeniKategori) => {
    seciliKategori = yeniKategori;
    kategoriYaz(seciliKategori);
    menuEkraniGuncelle();
  });

  const gorunen = filtreliUrunleriGetir();
  ozetiCiz(ozetElemani, gorunen);
  urunleriCiz(izgaraElemani, gorunen, (urunId) => {
    const mevcut = sepet.find((satir) => satir.id === urunId);
    const oncekiSepet = sepet;
    sepet = sepeteEkle(sepet, urunId);
    sepetYaz(sepet);
    sepetRozetiGuncelle();
    sepetEkraniGuncelle();
    if (mevcut && mevcut.adet >= MAKS_ADET && sepet.length === oncekiSepet.length) {
      sinirUyarisiGoster(sepetUyariElemani);
    }
  });
}

function sepetEkraniGuncelle() {
  sepetiCiz(sepetListeElemani, sepetOzetElemani, sepetUyariElemani, sepet, menu, {
    onArtir: (urunId) => {
      const mevcut = sepet.find((satir) => satir.id === urunId);
      sepet = adetArtir(sepet, urunId);
      sepetYaz(sepet);
      sepetRozetiGuncelle();
      sepetEkraniGuncelle();
      if (mevcut && mevcut.adet >= MAKS_ADET) {
        sinirUyarisiGoster(sepetUyariElemani);
      }
    },
    onAzalt: (urunId) => {
      sepet = adetAzalt(sepet, urunId);
      sepetYaz(sepet);
      sepetRozetiGuncelle();
      sepetEkraniGuncelle();
    },
    onCikar: (urunId) => {
      sepet = urunuCikar(sepet, urunId);
      sepetYaz(sepet);
      sepetRozetiGuncelle();
      sepetEkraniGuncelle();
    }
  });
}

vejetaryenDugme.addEventListener("click", () => {
  sadeceVejetaryen = !sadeceVejetaryen;
  vejetaryenDugme.classList.toggle("secili", sadeceVejetaryen);
  vejetaryenDugme.setAttribute("aria-pressed", String(sadeceVejetaryen));
  menuEkraniGuncelle();
});

aramaGirdisi.addEventListener("input", () => {
  aramaMetni = aramaGirdisi.value;
  menuEkraniGuncelle();
});

sepetiBosaltDugme.addEventListener("click", () => {
  sepet = [];
  sepetYaz(sepet);
  sepetRozetiGuncelle();
  sepetEkraniGuncelle();
});

menuEkraniGuncelle();
sepetEkraniGuncelle();