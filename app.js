// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
// Başvuracaklarım listesi: ilan id'lerinden oluşan bir dizi, ör. [2, 7]
const ANAHTAR = "basvuracaklarim";

function listeyiOku() {
  try {
    return JSON.parse(localStorage.getItem(ANAHTAR) ?? "[]");
  } catch {
    return [];
  }
}

function listeyiYaz() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

let liste = listeyiOku();

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;
    const dugme = document.createElement("button");
  dugme.className = "basvur";
  dugme.textContent = liste.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama,dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}
// Seçili alana ve arama metnine göre ilanları süzer, sonucu çizer.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) =>
    (secilenAlan === "" || ilan.alan === secilenAlan) &&
    (ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
     ilan.firma.toLocaleLowerCase("tr").includes(aranan))
  );

  ciz(sonuc);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
        const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) {
      throw new Error("Sunucu " + yanit.status + " döndü");
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.
    suz();
    sayaciGuncelle();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }}
  $("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);
$("#ilanlar").addEventListener("click", (e) => {
  const dugme = e.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest("li").dataset.id);

  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id);
  } else {
    liste.push(id);
  }

  listeyiYaz();
  sayaciGuncelle();
  suz();
});
baslat(); 
