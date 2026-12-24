import { ortakBaslat } from "./ortak.js";
import { talepleriOku, talepleriYaz } from "./depolama.js";

ortakBaslat();

const MAKS_NOT = 200;
const MAKS_TALEP = 5;

const form = document.querySelector("#rezervasyonFormu");
const hataListesi = document.querySelector("#hataListesi");
const onayMesaji = document.querySelector("#onayMesaji");
const taleplerListe = document.querySelector("#taleplerListe");
const notAlani = document.querySelector("#notAlani");
const notSayac = document.querySelector("#notSayac");

const alanlar = {
  adSoyad: document.querySelector("#adSoyad"),
  eposta: document.querySelector("#eposta"),
  tarih: document.querySelector("#tarih"),
  kisiSayisi: document.querySelector("#kisiSayisi"),
  notAlani,
  onayKutusu: document.querySelector("#onayKutusu")
};

let talepler = talepleriOku();

function sayaciGuncelle() {
  const uzunluk = notAlani.value.length;
  notSayac.textContent = `${uzunluk} / ${MAKS_NOT}`;
  notSayac.classList.toggle("hatali", uzunluk > MAKS_NOT);
}

function bugununTarihi() {
  return new Date().toLocaleDateString("en-CA");
}

function hatalariTemizle() {
  hataListesi.textContent = "";
  for (const alan of Object.values(alanlar)) {
    alan.classList.remove("hatali");
  }
}

function talepleriCiz() {
  taleplerListe.textContent = "";
  const sinir = Math.min(MAKS_TALEP, talepler.length);

  for (let i = 0; i < sinir; i += 1) {
    const talep = talepler[i];
    const li = document.createElement("li");
    li.classList.add("talep-satir");

    const metin = document.createElement("span");
    const notKismi = talep.not ? ` · Not: ${talep.not}` : "";
    metin.textContent = `${talep.tarih} · ${talep.kisiSayisi} kişi · ${talep.adSoyad}${notKismi}`;

    const iptalDugme = document.createElement("button");
    iptalDugme.type = "button";
    iptalDugme.classList.add("menu-dugme");
    iptalDugme.textContent = "İptal et";
    iptalDugme.addEventListener("click", () => {
      talepler = talepler.filter((item) => item.id !== talep.id);
      talepleriYaz(talepler);
      talepleriCiz();
    });

    li.append(metin, iptalDugme);
    taleplerListe.append(li);
  }
}

notAlani.addEventListener("input", sayaciGuncelle);

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  hatalariTemizle();
  onayMesaji.textContent = "";

  const adSoyad = alanlar.adSoyad.value.trim();
  const eposta = alanlar.eposta.value.trim();
  const tarih = alanlar.tarih.value.trim();
  const kisiMetni = alanlar.kisiSayisi.value.trim();
  const kisiSayisi = Number(kisiMetni);
  const notDegeri = alanlar.notAlani.value.trim();
  const onayli = alanlar.onayKutusu.checked;

  const hatalar = [];

  const adParcalari = adSoyad.split(/\s+/).filter(Boolean);
  if (adSoyad.length < 5 || adParcalari.length < 2) {
    hatalar.push("Ad Soyad en az 5 karakter olmalı ve ad ile soyad içermelidir.");
    alanlar.adSoyad.classList.add("hatali");
  }

  if (!eposta.includes("@") || !eposta.includes(".")) {
    hatalar.push("Geçerli bir e-posta adresi girin.");
    alanlar.eposta.classList.add("hatali");
  }

  if (!tarih || tarih < bugununTarihi()) {
    hatalar.push("Tarih boş olamaz ve bugünden önce seçilemez.");
    alanlar.tarih.classList.add("hatali");
  }

  if (!Number.isInteger(kisiSayisi) || kisiSayisi < 1 || kisiSayisi > 12) {
    hatalar.push("Kişi sayısı 1 ile 12 arasında bir tam sayı olmalıdır.");
    alanlar.kisiSayisi.classList.add("hatali");
  }

  if (notDegeri.length > MAKS_NOT) {
    hatalar.push("Not alanı en fazla 200 karakter olabilir.");
    alanlar.notAlani.classList.add("hatali");
  }

  if (!onayli) {
    hatalar.push("Kişisel verilerimin rezervasyon için kullanılmasını kabul ediyorum kutusunu işaretleyin.");
    alanlar.onayKutusu.classList.add("hatali");
  }

  if (hatalar.length > 0) {
    for (const mesaj of hatalar) {
      const li = document.createElement("li");
      li.textContent = mesaj;
      hataListesi.append(li);
    }
    return;
  }

  const yeniTalep = {
    id: Date.now(),
    adSoyad,
    eposta,
    tarih,
    kisiSayisi,
    not: notDegeri
  };

  talepler = [yeniTalep, ...talepler];
  talepleriYaz(talepler);
  talepleriCiz();

  onayMesaji.textContent = `Sayın ${adSoyad}, ${tarih} tarihi için ${kisiSayisi} kişilik masa talebiniz alındı.`;

  form.reset();
  alanlar.onayKutusu.checked = false;
  sayaciGuncelle();
});

sayaciGuncelle();
talepleriCiz();