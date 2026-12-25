# Ritim — İlerleme Notları

Bu dosya projede nerede kaldığımızı hatırlamak için tutuluyor.

## Yapılanlar ✅

### 1. Emülatör ayarı
- Pencere ekrandan taşıyordu. `emulator-user.ini` ayarı kalıcı olmadı; yerine arka plan betiği
  kuruldu (aşağıda "Emülatör notları").
- Emülatörü açma: `emulator -avd Medium_Phone_API_37.0`

### 2. Veritabanı (expo-sqlite)
- `database/database.js`: tablolar (aşağıdakiler + `kullanicilar`: id, ad, email, sifre_hash)
  - `kitaplar`: id, ad, yazar, toplam_sayfa, durum, eklenme_tarihi
  - `okuma_kayitlari`: id, kitap_id, sayfa, tarih
  - `dersler`: id, ad (benzersiz)
  - `calisma_kayitlari`: id, ders_id, dakika, tarih
  - `gunluk_hedefler`: tarih, hedef_dakika, hedef_sayfa
- `database/okuma.js`: `kitapEkle`, `okumaEkle`, `bugunOkunanSayfa`, `kitaplariGetir`
- `database/calisma.js`: `dersEkle`, `dersleriGetir`, `calismaEkle`, `bugunCalisilanDakika`,
  `bugunHedefGetir`, `hedefKaydet`
- `App.js`: uygulama `SQLiteProvider` ile sarıldı (`ritim.db`).

### 3. Ana sayfa (`src/screens/HomeScreen.js`)
- "BUGÜN" bölümü: bugün okunan sayfa ve çalışılan dakika kartları
- "DEVAM EDEN KİTAP" bölümü: ilerleme çubuğu (kitap yoksa boş kart)
- "NE YAPMAK İSTERSİN?" bölümü: 📖 Okuma ve 🎯 Çalışma sayfalarına giden kartlar
- Sayfaya her dönüldüğünde veriler `useFocusEffect` ile yenileniyor.

### 4. GitHub
- Repo: https://github.com/Ceren20/Ritim
- Dal: `veritabani-katmani`

## Şu an üzerinde çalışılan 🔨

### 8: Giriş ve kayıt (2026-12-20'de öne alındı)
Kayıt ve giriş artık veritabanını kullanıyor (`database/kullanici.js`).
- **8A:** ✅ `kullanicilar` tablosu, `expo-crypto` kurulumu ve `database/kullanici.js` (şifre salt'sız hash olarak saklanıyor, salt ileride eklenecek)
- **8B:** ✅ Kayıt ekranını veritabanına bağlama
- **8C:** ✅ Giriş ekranında e-posta ve şifreyi kontrol etme
- **8D:** ✅ Uygulama açılınca girişi hatırlama ve çıkış yapma (2026-12-21'de bitti, emülatörde dört deneme de çalıştı)
  - `oturum` tablosu (`kullanici_id`, `kullanicilar(id)`'ye bağlı) şu an kimin giriş yaptığını tutar.
  - `kullanici.js`: `oturumAc`, `oturumGetir`, `oturumKapat`; `kullaniciEkle` artık `lastInsertRowId` döndürüyor.
  - Giriş ve kayıt başarılı olunca `oturumAc`; `LoginScreen.js` açılışta `useEffect` + `oturumGetir` ile kontrol ediyor.
  - Ana sayfada "Çıkış Yap." butonu: `oturumKapat` + `navigation.reset` ile giriş ekranı.

**8 tamamen bitti.** Commit `3f73957` ile GitHub'a gönderildi (2026-12-21).
Sonra 6 ve 9 bitti; 7 de 2026-12-22'de bitti; aşağıda "DÖNÜNCE BURADAN BAŞLA" yazan yere bak.

### Çalışma şekli
- Kodu kullanıcı kendisi yazıyor: adımlar tarif ediliyor, sonra dosya okunup kontrol ediliyor.
- Şifre şimdilik salt'sız SHA-256 hash olarak saklanıyor (`sifre_hash`); salt ileride eklenecek.
- Son commit: `3f73957` (giriş, kayıt, oturum, 6A formu). `RegisterScreen.js`'teki gereksiz `setEmail('')` ileride temizlenecek.

### Emülatör notları
- Expo'yu `npx expo start --localhost` ile başlat. Expo Go'nun yerel ağ izni kapalı, `--localhost`
  olmadan "Packager is not running" hatası çıkıyor.
- Expo Go "Something went wrong" derse (2026-12-21'de oldu): emülatörün 8081 yönlendirmesi kaybolmuştur.
  `& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" reverse tcp:8081 tcp:8081` çalıştır, sonra Expo'da `a`.
- Hızlı açmak için: `& "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -avd Medium_Phone_API_37.0 -gpu host`
  (ekran kartıyla çizer, işlemci kullanımı %73'ten %17'ye düştü). Bunu kalıcı yapmak için
  `config.ini` içinde `hw.gpu.mode` ayarı değiştirilebilir, kullanıcı henüz karar vermedi.
- Pencere taşmasını arka planda `C:\Users\MCB\emulator-ac.ps1` düzeltiyor (oturum açılışında başlar;
  kaldırmak için `shell:startup` içindeki "Emulator Pencere" kısayolu silinir).
- RAM az (8 GB); emülatör donarsa diğer programları kapat.

## Ara verilen ⏸️

### 6A: Kitap ekleme formu (`src/screens/ReadingScreen.js`)
- Form, hata mesajları ve "Kitap ekle" butonu yazıldı.
- Deneme 4 (doğru doldurma) ✅ 2026-12-21: kitap eklendi, ana sayfada "DEVAM EDEN KİTAP"ta göründü.
- Deneme 1-3 (boş form, sadece ad, sayfa sayısına harf/0) emülatörde denenmedi; kullanıcı devam etmek istedi.
  Kod okunarak kontrol edildi: üçü de hata mesajı veriyor (`Number('')` = 0 olduğu için boş sayfa da yakalanıyor).
- **6A bitti sayıldı (2026-12-21).**

### 6B: Kitap listesi ✅ (2026-12-21, emülatörde çalıştı)
- **6B-1:** ✅ `ReadingScreen.js`'te `liste` state'i, `listeyiYukle` (`kitaplariGetir`), açılışta
  `useEffect` ile ve kitap eklenince tekrar çağırma.
- **6B-2:** ✅ Butonun altına `FlatList` (ad, yazar, okunan/toplam_sayfa), boşsa `ListEmptyComponent`.
  FlatList kodu kullanıcının isteğiyle hazır verildi ve açıklandı.

### 6C: Kitaba okunan sayfa kaydetme ✅ (2026-12-21; emülatörde 55 sayfa kaydedildi, ana sayfada 55 ve 55/350 göründü)
**6 tamamen bitti** ve commit edildi (`73ffaa0`).
- Plan: Karta dokununca kitap seçilir; seçili kartın içinde "kaç sayfa okudun" kutusu ve "Kaydet" butonu çıkar.
- **6C-1:** ✅ `seciliKitapId` state'i; kartı `Pressable` yap, dokununca seç;
  seçili karta kenarlık; `FlatList`'e `extraData={seciliKitapId}` (yoksa seçim değişince liste yenilenmez).
- **6C-2:** ✅ Seçili kartta `TextInput` + "Kaydet"; `sayfaKaydet`: doğrula, `okumaEkle`, `listeyiYukle`, temizle.

### 9: Tabloları kullanıcıya bağlamak ✅ (2026-12-21, emülatörde dört deneme de tuttu)
Sorun: `kitaplar`, `dersler`, `gunluk_hedefler` hangi kullanıcıya ait belli değil; aynı telefondaki iki hesap
birbirinin verisini görüyor, `dersler.ad` UNIQUE olduğu için iki kişi aynı dersi ekleyemiyor.
Karar: sorgular giriş yapanı `(SELECT kullanici_id FROM oturum)` ile buluyor; ekranlar değişmiyor.
- **9A:** ✅ (node:sqlite ile denendi) `database.js`: `PRAGMA user_version` ile göç (sürüm < 2 ise; ilk hali hatalı çalışmış olabileceği için 2'ye çıkarıldı; kitap/ders/hedef/kayıt tablolarını
  sil; hesaplar ve oturum kalıyor), sonra `kitaplar`, `dersler` (`UNIQUE(kullanici_id, ad)`),
  `gunluk_hedefler` (`PRIMARY KEY(kullanici_id, tarih)`) tablolarına `kullanici_id`.
  9A ile 9B arasında kitap eklemek hata verir, bu beklenen durum.
- **9B:** ✅ (node:sqlite ile iki kullanıcıyla denendi) `okuma.js` sorguları: ekleme `kullanici_id` ile, okuma ve toplamlar giriş yapana göre filtreli.
- **9C:** ✅ (node:sqlite ile iki kullanıcıyla denendi) `calisma.js` sorguları aynı şekilde.
- **Deneme** ✅ (2026-12-21): göç eski kitapları sildi, kitap ve sayfa kaydı çalıştı, ikinci hesap
  ilk hesabın kitabını görmedi, ilk hesaba dönünce kitap geri geldi.

### 7: Çalışma sayfası (`src/screens/StudyScreen.js`) ✅
Önce sayfa elle kullanılabilir hale gelecek, hazır ders listesi en sona kaldı.
- **7A:** ✅ (2026-12-21, emülatörde dört deneme de tuttu) Ders ekleme formu + ders listesi
  (`dersEkle` / `dersleriGetir`); aynı ders tekrar eklenince "Bu ders zaten var."
  `useEffect` ve `FlatList` kullanıcının isteğiyle hazır verildi.
- **7B:** ✅ (2026-12-21, emülatörde kaydetti; FlatList kısmı kullanıcının isteğiyle hazır verildi) Derse dokununca seç, "kaç dakika çalıştın" + Kaydet (`calismaEkle`), 6C gibi.
  State'ler `seciliDersId`, `dakikaGirdi`, `dakikaHata`; dakika 1-1440 arası tam sayı olmalı.
  Deneme: ana sayfadaki "BUGÜN" dakika kartı kaydedilen dakika kadar artmalı.
- **7C:** ✅ (2026-12-21) Günlük hedef (dakika ve sayfa): `bugunHedefGetir` / `hedefKaydet`; ana sayfada hedefe göre gösterim.
  - **7C-1:** ✅ (2026-12-21, emülatörde denendi; düzeltilmiş `hedefiKaydet`, mesaj/buton ve stiller kullanıcının
    isteğiyle hazır verildi) Çalışma sayfasının üstünde "BUGÜNKÜ HEDEFİN" formu: dakika ve sayfa, ikisi de dolu,
    0 = hedef yok. Açılışta `hedefiYukle` kayıtlı hedefi kutulara doldurur.
  - **7C-2:** ✅ (kod kullanıcının isteğiyle hazır verildi) `HomeScreen.js`: `hedef` state'i, `verileriYukle` içinde `bugunHedefGetir`; hedef > 0 ise
    kartta "45 / 60" ve küçük ilerleme çubuğu (`Math.min(..., 100)`).
- **7D:** ✅ Öğrenci türü seçimi ve hazır ders listesi (aşağıda "Sıradakiler"deki plan).
  Kararlar (2026-12-21): seçim Çalışma sayfasında, ders listesi boşken çıkar; tür veritabanına
  **kaydedilmez**, sadece dersleri doldurur, yani göç (sürüm 3) gerekmiyor. İlk kapsam dar: ortaokul 5-8,
  Anadolu lisesi 9-12, LGS, TYT, AYT (Sayısal, Eşit Ağırlık, Sözel, Dil); diğer lise türleri sonra.
  - **7D-1:** ✅ `src/veri/dersListesi.js` Claude tarafından hazırlandı (2026-12-21), kullanıcı okudu ve onayladı.
    `gruplar` dizisi: `id`, `tur` ('okul'/'sinav'), `ad`, `dersler` (işaretli gelir), `digerDersler` (işaretsiz).
    Kaynaklar ve doğrulanamayanlar dosyanın başındaki notta. Resmî MEB/ÖSYM sayfaları otomatik okunamadı.
  - **7D-2:** ✅ (2026-12-22) Grup seçimi: Okul/Sınav, sonra grup çipleri; `dersler.length === 0` iken görünür.
    Emülatörde Okul tarafı görüldü; Sınav tarafının denendiği yazılmadı.
  - **7D-3:** ✅ (2026-12-22, emülatörde görüldü) `isaretliler` dizisi, `grupSec` (ana dersler işaretli gelir),
    `isaretDegistir` (dokununca işaret değişir).
  - **Kaydırma:** ✅ (2026-12-22) Sayfanın üst kısmı `FlatList`'in `ListHeaderComponent`'ine alındı.
  - **7D-4:** ✅ (2026-12-22, emülatörde dersler eklendi) `secilenleriEkle`: işaretli dersleri tek transaction içinde
    `dersEkle` ile ekler (ya hepsi ya hiçbiri), sonra `listeyiYukle` ve `turSec(null)`.
- **7 tamamen bitti (2026-12-22).** Sonra 10 başladı (aşağıda).
- Commit durumu: 7C'ye kadar `ccc49cf`. 7D-1 veri dosyası ve bu notlar ayrı commit edildi; `StudyScreen.js`'teki
  7D-2, 7D-3 ve 7D-4 2026-12-22'de bitti.

### 10: Open Library ile kitap arama ✅ (2026-12-22)
Kitap adı yazılıp aranınca sonuçlar çıkar; sonuca dokununca form dolar, öğrenci düzeltebilir.
Bilinen eksikler: bazı sonuçlarda sayfa sayısı yok, yabancı yazar adı kendi alfabesiyle gelebiliyor.
- **10A:** ✅ (2026-12-22, node ile denendi) `src/veri/kitapArama.js`: `kitapAra(aranan)` en fazla 5 kitap döndürür,
  sonuç yoksa boş dizi, sunucu hata verirse `throw`.
- **10B:** ✅ (emülatörde görüldü) `ReadingScreen.js`: "Kitap Ara" butonu (`kitapAraBas`) ve `sonuclar.map` ile kart listesi.
- **10C:** ✅ (kullanıcı emülatörde çalıştığını söyledi) `kitapSec`: karta dokununca ad, yazar ve sayfa dolar, liste kapanır.

### 11: Kayıtlara saat ekleme ve devam eden kitap ✅ (2026-12-22)
Saat, süpervizörün isteğiyle eklendi. "Bugün" sorguları bozulmasın diye `tarih` değişmedi, ayrı `saat` sütunu açıldı.
- **11A:** ✅ `database.js`: göç sürüm 3, `kitaplar`, `okuma_kayitlari`, `calisma_kayitlari` tablolarına `ALTER TABLE` ile
  `saat TEXT`. Veriler silinmedi; eski kayıtların saati boş. (Sürüm 4'ü 15A kullandı.)
- **11B:** ✅ (node:sqlite ile denendi) `kitapEkle`, `okumaEkle`, `calismaEkle` saati `time('now','localtime')` ile yazıyor.
- **11C:** ✅ (emülatörde görüldü) `kitaplariGetir` sıralaması `MAX(o.id) DESC, k.id DESC`: devam eden kitap artık en son
  sayfa kaydedilen kitap. Hiç okunmamış kitaplar listede altta kalır.

### 12: Okuma sayfası düzeltmeleri ✅
- **12A:** ✅ (2026-12-22, emülatörde görüldü) Form, `FlatList`'in `ListHeaderComponent`'ine alındı, sayfa kayıyor.
- **12B:** ✅ (2026-12-22, node ile gerçek aramalarda denendi; kod kullanıcının isteğiyle hazır verildi) `src/veri/yazarAdlari.js`:
  Open Library bazı yazarları Kiril gönderiyor, API'de dil ayarı işe yaramadı. `yazarAdi(ad)` sözlükten Türkçe adı bulur,
  yoksa gelen adı döndürür. Yeni yazar çıkarsa sözlüğe satır eklenir. Önceden eklenen kitaplarda eski ad kalır.
- **12C:** İptal. Arama Google Books'a geçti (`kitapArama.js`, anahtar `.env.local` içinde `EXPO_PUBLIC_GOOGLE_BOOKS_KEY`).
  12B'deki `yazarAdlari.js` silindi.
- **12D:** ✅ Ana sayfada devam eden kitaba popup (`Modal`) ile sayfa ekleme.
- **12E:** ✅ Okuma ve Çalışma sayfalarına "Çıkış Yap"; ana sayfadaki en alta indi.
- **12F:** Farro fontu (`src/components/Yazi.js`, `App.js`). ✅ Kayıt sayfası dahil.
- **12G:** Kitabın kalanından fazla sayfa girilemiyor (ana sayfa ve Okuma). Kod okundu; emülatörde `9999` denemesi kaldı.
- **12H:** Seçilen kitapta ve arama sonucunda ✓. Kod okundu, emülatörde denenmedi.
- **12I:** ✅ Ana sayfadaki taşan kitap çubuğu düzeltildi, `yazarAdlari.js` silindi.

### 13: Günlük hedef checklist'i ✅ (2026-12-23'te kararlaştırıldı)
Sayfa ve dakika kartları kalıyor, checklist ana sayfada onların altına, "DEVAM EDEN KİTAP"ın üstüne geliyor.
- **13A:** ✅ `yapilacaklar` tablosu (metin, tarih, yapildi, yapilma_saati, kullanıcı). `gunluk_hedefler` adı sayfa/dakika hedeflerinde kullanılıyor.
  Yeni tablo olduğu için `CREATE TABLE IF NOT EXISTS` yeter, göç gerekmez.
- **13B:** ✅ (node:sqlite ile denendi) `database/yapilacaklar.js`. Fonksiyonlar: ekle, bugünküleri getir, tik değiştir, sil.
- **13C:** ✅ Ana sayfada liste ve "2/3" sayacı.
- **13D:** ✅ Başlığın yanındaki **+** ile açılan popup'tan hedef ekleme.
- **13E:** ✅ Dokununca ✓ ve üstü çizili yazı, tekrar dokununca geri alma.
- **13F:** ✅ Hepsi bitince tebrik yazısı (2026-12-23, emülatörde 3/3 ile görüldü).
- **13G:** ✅ Ana sayfayı `ScrollView` ile kaydırılabilir yapmak.
- **13H:** ✅ Hedef silme (✕, `Alert` ile soruyor). Tiksiz hedef silinince kalanlar tikliyse tebrik çıkması bilerek böyle.
- Her gün boş liste ile başlar, eski günler silinmez (ileride seri ve istatistik için).

### 14: Biten kitaplar ve silme ✅ (2026-12-23)
- **14A:** Bitme ayrıca saklanmıyor, hesaplanıyor: `okunan >= toplam_sayfa`. Okuma sayfasında "Kitap bitti" yazıyor, form açılmıyor;
  ana sayfa bitmemiş ilk kitabı gösteriyor. `durum` sütunu değişmiyor.
- **14B:** Sınır uyarısı kalan sayfayı söylüyor ("En fazla 60 sayfa girebilirsin.").
- **14C:** Kitap (`kitapSil`) ve ders (`dersSil`) silme, `Alert` ile soruyor. Kayıtlar `ON DELETE CASCADE` ile siliniyor
  (node:sqlite ile denendi), yani bugünkü toplamlar da azalır.

### 15: Öğrenci türünü kayıtta almak 🔨 (2026-12-23'te kararlaştırıldı)
Kullanıcı kaydolurken sınıfını ya da sınavını seçiyor (isteğe bağlı), Çalışma sayfası o grubun derslerini hazır getiriyor.
- **15A:** ✅ (node:sqlite ile eski veri ve yeni kurulumda denendi) Göç **sürüm 4**: `kullanicilar.grup_id TEXT` (ör. `ortaokul-6`,
  `dersListesi.js`'teki `id`). `kullanici.js`: `grupGetir(db)`, `grupKaydet(db, grupId)`. Sonraki göç sürüm 5 olmalı.
- **15B:** `RegisterScreen.js`: isteğe bağlı Okul/Sınav ve sınıf seçimi, `kayitOl` içinde `grupKaydet`. Kod tamam, emülatörde denenecek.
- **15C:** `StudyScreen.js`: `grubumuYukle` kayıtlı grubu seçili ve işaretli getiriyor; grup belliyse düğmeler gizli, "Değiştir" ile açılıyor.
  Dersler eklenince `grupKaydet` yeni seçimi saklıyor. Kod tamam, emülatörde denenecek (6. sınıf deneme hesabı).
- **15D:** `ReadingScreen.js`: aramada kitap seçilince diğer sonuçlar gizleniyor, tekrar dokununca geri geliyor;
  "Çıkış Yap" listenin sonunda (`ListFooterComponent`). Çalışma sayfasında "Çıkış Yap" hâlâ altta sabit.

### 16: İstatistik sayfası ✅ (2026-12-24)

- **16A:** `StatisticsScreen.js`, `AppNavigator` içinde `Statistics` yolu, ana sayfada turuncu kart, sayfada Çıkış Yap.
- **16B:** `database/istatistik.js`: `haftalikSayfa`, `haftalikDakika` (`GROUP BY tarih`, son 7 gün), `bosGunleriDoldur` (kayıtsız günlere 0). node:sqlite ile denendi.
- **16C:** `View` ile çubuk grafikler: sayfa mor, dakika yeşil. Emülatörde görüldü.
- **16D:** Biten kitap ve tamamlanan hedef kartları. Biten kitap emülatörde görüldü; hedef sayısının sorgusu denendi, ekranda son kez bakılacak.

### 17: Yeni Çalışma sayfası: odak sayacı 🔨 (2026-12-24)
Ana sayfadaki Çalışma kartı artık `FocusTimerScreen.js`'e (`FocusTimer`) gidiyor. Eski `StudyScreen.js` duruyor; "+ Ders" ile açılıyor
(ders ekleme, hazır liste, hedef). Tasarım: ders düğmeleri, daire içinde süre, 25/45/60/Serbest, ↻ Başlat/Durdur ✓.
- **17A:** ✅ Ders düğmeleri, daire, süre seçimi. Emülatörde görüldü.
- **17B:** ✅ Başlat/Durdur, saniyelerin akması (`Date.now()` farkı ile), ↻ sıfırla. Akış ve durdurma emülatörde görüldü.
- **17C:** ✅ ✓ ile derse kaydetme (`calismaEkle`), butonların altında `mesaj` yazısı. Kayıt ana sayfadaki dakikada görüldü (2026-12-25).
- **17D:** ✅ Süre başlayınca ders ve süre düğmeleri kilitli (`kilitli`). Kod okundu, ekranda ayrıca görülmedi.
- **17E:** ✅ Süre 00:00 olunca sayaç duruyor, "Süre doldu! ✓ ile kaydet" yazıyor. Kod okundu, ekranda ayrıca görülmedi.
- **17F:** ❌ İptal: "Bu hafta" toplamı eklenmeyecek, son 7 gün zaten İstatistik sayfasında (kullanıcı kararı, 2026-12-25).
- **17G:** ✅ Derse görev ekleme, tikleme, silme (`yapilacaklar.ders_id`, göç **sürüm 5**). Tikli görev emülatörde görüldü (2026-12-25); silme ve ana sayfada görünmesi ekranda ayrıca görülmedi. Ana sayfada hedefin yanında ders adı (`Fizik: TEST ÇÖZ`) emülatörde görüldü ✅. Ana sayfadaki + popup'ında ders seçimi (`hedefDers`) yazıldı, kod okundu; dersiz hedef ekranda ayrıca denenmedi.
- **17H:** Bugün çalışılacak dersleri seçme; düğmelerde yalnızca onlar görünsün.
- **17I:** ✅ Eski sayfadaki hedef kutularına başlık: "Çalışma (dakika)", "Okuma (sayfa)".
- Ayrıca: Çalışma sayfasında (Study) "Çıkış Yap" listenin sonuna alındı ✅.

### 18: Node.js sunucusu 🔨 (2026-12-25)
Uygulama → `fetch` → Express sunucusu (`server/`) → sunucudaki SQLite (kullanıcı kararı). Çalıştırma: `server` klasöründe `npm start`, port 3000.
- **18A:** ✅ `server/index.js`: `GET /` "Ritim sunucusu çalışıyor" cevabı veriyor (istekle denendi).
- **18B:** Sunucuda veritabanı ve `kullanicilar` tablosu.
- **18C:** `POST /kayit` ve `POST /giris` (bcrypt, JWT).
- **18D:** Login ve Register sayfalarını sunucuya bağlama.
- **18E:** Dersler, görevler, kitaplar, istatistik; tek tek.

## Sıradakiler 📋
- **7D planı:**
  - Öğrenci türü seçimi: okul öğrencisi (sınıf 5-12, lisede okul türü) veya sınav hazırlık (LGS, YKS: TYT/AYT).
    Tür kaydedilmiyordu (2026-12-21 kararı); 2026-12-23'te değişti, bkz. 15.
  - Seçime göre ders listesi uygulamanın içindeki `src/veri/dersListesi.js` dosyasından gelir (API yok).
    Dersler işaretli gelir, öğrenci kaldırıp kendi dersini ekleyebilir. Liste MEB haftalık ders çizelgelerine ve
    ÖSYM/MEB sınav konularına bakılarak doldurulacak, uydurulmayacak.
- 👈 **DÖNÜNCE BURADAN BAŞLA:** 18B: sunucuda veritabanı ve `kullanicilar` tablosu. 17H (bugünün derslerini seçme) sonraya kaldı. Telefonda sıradaki göç **sürüm 6**.
- **Emülatörde denenmemiş (15):** 6. sınıfla kayıt → hazır dersler → ekle, "Değiştir", kitap sonucu gizleme.
- Sonrası için öneriler: hatırlatma bildirimi, seri (2026-12-24: kullanıcı şimdilik istemedi).
