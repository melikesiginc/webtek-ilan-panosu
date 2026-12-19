# Staj ve İş İlanı Panosu

Web Teknolojileri dersi dönem ödevi. Bölüme gelen staj ve iş ilanlarını tek sayfada gösteren, ilanları alana göre süzmeyi, ilgilenilen ilanları bir listeye ayırmayı ve başvuru bırakmayı sağlayan bir site.

**Ad Soyad:** Melike Sığınç
**Site:** https://melikesiginc.github.io/webtek-ilan-panosu/

## Adımlar

**Adım 0 · Depo ve yayın:** GitHub'da webtek-ilan-panosu adında herkese açık bir depo açtım ve git clone ile bilgisayarıma indirdim. İçine yalnızca bir başlık taşıyan bir index.html koyup gönderdim, ardından Settings → Pages bölümünden main dalını ve kök dizini seçerek siteyi yayına aldım.

**Adım 1 · Anlamsal iskelet:** Sayfayı header, nav, main, section ve footer etiketleriyle böldüm. Menüdeki iki bağlantı, id'leri ilanlar-bolumu ve basvuru-bolumu olan bölümlere gidiyor. İlanlar bölümüne JavaScript'in dolduracağı #durum paragrafını ve #ilanlar listesini koydum.

**Adım 2 · Başvuru formu:** Ad soyad, e-posta, telefon, bağlantı, ilgi alanı ve onay kutusundan oluşan bir form yazdım. Her alanı label ile bağladım, hepsini required yaptım. E-posta ve bağlantı için type="email" ve type="url" kullandım, telefon için 05 ile başlayan 11 rakamı denetleyen bir pattern ve ne beklendiğini anlatan bir title ekledim. form.js'te submit olayında preventDefault ile sayfanın yenilenmesini engelledim, "Başvurunuz alındı." mesajını yazdırıp formu temizledim.

**Adım 3 · Tema:** stil.css'te renkleri CSS değişkenleriyle tanımladım. Öğrenci numaramın son üç hanesinden gelen tonu --ton değişkenine yazdım, ana rengi de hsl() ile bu tondan ürettim. Başlıklarda, bağlantılarda ve düğmelerde bu rengi kullandım. Kartların arka planı da aynı tonun açık hâli.

**Adım 4 · Duyarlı ızgara:** İlan listesini CSS Grid ile ızgaraya çevirdim. repeat(auto-fit, minmax(250px, 1fr)) sayesinde @media yazmadan telefonda tek sütun, geniş ekranda dört sütun oluyor.

**Adım 5 · Veriden ilanlar:** app.js'te yanıt başarılı değilse durum kodunu içeren bir hata fırlattım ve yanıtın gövdesini await ile JSON olarak okudum. ilanlar.json dosyasına 9 ve 10 numaralı iki hayali ilan ekledim.

**Adım 6 · Süzgeç ve arama:** İlanların üstüne #alan seçim kutusunu ve #arama kutusunu ekledim. suz() fonksiyonu filter ile hem seçili alana hem de pozisyon ya da firma adında geçen metne göre ilanları süzüyor. Büyük/küçük harf farkını toLocaleLowerCase("tr") ile kaldırdım. Hiç ilan kalmazsa durum "bos" oluyor.

**Adım 7 · Başvuracaklarım:** Her karta .basvur sınıflı bir düğme ekledim. Tıklanan ilanların id'lerini localStorage'da basvuracaklarim anahtarıyla bir dizi olarak saklıyorum, böylece liste sayfa yenilense de korunuyor. dataset'ten gelen id metin olduğu için Number() ile sayıya çevirdim. Düğmelere tek tek dinleyici takmak yerine #ilanlar üzerinde tek bir dinleyici kullandım (olay delegasyonu). Başlığın yanındaki #liste-sayisi listedeki ilan sayısını gösteriyor.

**Adım 8 · Modüller:** Veriyi getiren kodu veri.js dosyasına taşıdım ve ilanlariGetir fonksiyonunu export ile dışarı açtım. app.js bu fonksiyonu import ile alıyor. index.html'de app.js'i type="module" ile yükledim.

## Yapay Zekâ Kullanımı

Bu ödevde Claude'u (Anthropic) kullandım. Ders notlarındaki konuları anlamak, bir çalışma planı çıkarmak ve her adımın kodunu satır satır açıklamalarıyla birlikte yazmak için yardım aldım. Hataları (eksik kalan satırlar, kaydedilmemiş dosyalar) birlikte bulup düzelttik. Kodun her satırının ne yaptığını açıklamalarla birlikte takip ettim ve Deneyin kutularındaki denemeleri kendim yaptım.