import { MAKS_ADET, sepetToplami } from "./sepet.js";

const KATEGORI_ETIKETLERI = {
  tumu: "Tümü",
  kahve: "Kahve",
  "soguk-icecek": "Soğuk İçecek",
  tatli: "Tatlı",
  atistirmalik: "Atıştırmalık"
};

export function kategorileriCiz(kapsayici, kategoriler, seciliKategori, onSec) {
  kapsayici.textContent = "";

  for (const kategori of kategoriler) {
    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.classList.add("filtre-dugme");
    if (kategori === seciliKategori) {
      dugme.classList.add("secili");
    }
    dugme.dataset.kategori = kategori;
    dugme.textContent = KATEGORI_ETIKETLERI[kategori] || kategori;
    dugme.addEventListener("click", () => onSec(kategori));
    kapsayici.append(dugme);
  }
}

export function urunleriCiz(izgara, urunler, onSepeteEkle) {
  izgara.textContent = "";

  if (urunler.length === 0) {
    const bosMesaj = document.createElement("p");
    bosMesaj.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
    izgara.append(bosMesaj);
    return;
  }

  for (const urun of urunler) {
    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    if (urun.yeni) {
      const yeniEtiket = document.createElement("span");
      yeniEtiket.classList.add("yeni-etiket");
      yeniEtiket.textContent = "Yeni";
      kart.append(yeniEtiket);
    }

    const gorsel = document.createElement("img");
    gorsel.src = urun.gorsel;
    gorsel.alt = urun.ad;

    const baslik = document.createElement("h2");
    baslik.textContent = urun.ad;

    const aciklama = document.createElement("p");
    aciklama.textContent = urun.aciklama;

    const fiyat = document.createElement("p");
    fiyat.textContent = `${urun.fiyat} TL`;

    kart.append(gorsel, baslik, aciklama, fiyat);

    if (urun.vejetaryen) {
      const vejEtiket = document.createElement("span");
      vejEtiket.classList.add("vejetaryen-etiket");
      vejEtiket.textContent = "Vejetaryen";
      kart.append(vejEtiket);
    }

    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.classList.add("dugme", "birincil");
    dugme.dataset.id = String(urun.id);
    dugme.textContent = "Sepete ekle";
    dugme.addEventListener("click", () => onSepeteEkle(Number(dugme.dataset.id)));

    kart.append(dugme);
    izgara.append(kart);
  }
}

export function ozetiCiz(ozetElemani, urunler) {
  if (urunler.length === 0) {
    ozetElemani.textContent = "0 ürün gösteriliyor";
    return;
  }

  let enUygun = urunler[0];
  for (let i = 1; i < urunler.length; i += 1) {
    if (urunler[i].fiyat < enUygun.fiyat) {
      enUygun = urunler[i];
    }
  }

  ozetElemani.textContent = `${urunler.length} ürün gösteriliyor · En uygun: ${enUygun.ad} (${enUygun.fiyat} TL)`;
}

export function sepetiCiz(listeElemani, ozetElemani, uyariElemani, sepet, menuListesi, olaylar) {
  listeElemani.textContent = "";
  uyariElemani.textContent = "";

  if (sepet.length === 0) {
    const bos = document.createElement("p");
    bos.textContent = "Sepetiniz boş.";
    listeElemani.append(bos);
    ozetElemani.textContent = "Toplam: 0 adet · 0 TL";
    return;
  }

  for (const satir of sepet) {
    const urun = menuListesi.find((item) => item.id === satir.id);
    if (!urun) {
      continue;
    }

    const li = document.createElement("li");
    li.classList.add("sepet-satir");

    const bilgi = document.createElement("span");
    bilgi.textContent = `${urun.ad} (${urun.fiyat * satir.adet} TL)`;

    const azaltDugme = document.createElement("button");
    azaltDugme.type = "button";
    azaltDugme.classList.add("menu-dugme");
    azaltDugme.textContent = "−";
    azaltDugme.addEventListener("click", () => olaylar.onAzalt(satir.id));

    const adetYazi = document.createElement("span");
    adetYazi.textContent = String(satir.adet);

    const artirDugme = document.createElement("button");
    artirDugme.type = "button";
    artirDugme.classList.add("menu-dugme");
    artirDugme.textContent = "+";
    artirDugme.addEventListener("click", () => olaylar.onArtir(satir.id));

    const cikarDugme = document.createElement("button");
    cikarDugme.type = "button";
    cikarDugme.classList.add("menu-dugme");
    cikarDugme.textContent = "Çıkar";
    cikarDugme.addEventListener("click", () => olaylar.onCikar(satir.id));

    li.append(bilgi, azaltDugme, adetYazi, artirDugme, cikarDugme);
    listeElemani.append(li);
  }

  const toplam = sepetToplami(sepet, menuListesi);
  ozetElemani.textContent = `Toplam: ${toplam.adet} adet · ${toplam.tutar} TL`;
}

export function sinirUyarisiGoster(uyariElemani) {
  uyariElemani.textContent = `Bir üründen en fazla ${MAKS_ADET} adet ekleyebilirsiniz.`;
}