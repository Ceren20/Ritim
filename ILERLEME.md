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

**8 tamamen bitti.** 👈 **KALDIĞIMIZ YER (2026-12-21):** sırada commit, sonra 6A'ya dönüş.

### Çalışma şekli
- Kodu kullanıcı kendisi yazıyor: adımlar tarif ediliyor, sonra dosya okunup kontrol ediliyor.
- Şifre şimdilik salt'sız SHA-256 hash olarak saklanıyor (`sifre_hash`); salt ileride eklenecek.
- Henüz commit yapılmadı (ReadingScreen, RegisterScreen, LoginScreen, database, kullanici.js, ILERLEME.md).

### Emülatör notları
- Expo'yu `npx expo start --localhost` ile başlat. Expo Go'nun yerel ağ izni kapalı, `--localhost`
  olmadan "Packager is not running" hatası çıkıyor.
- Hızlı açmak için: `& "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -avd Medium_Phone_API_37.0 -gpu host`
  (ekran kartıyla çizer, işlemci kullanımı %73'ten %17'ye düştü). Bunu kalıcı yapmak için
  `config.ini` içinde `hw.gpu.mode` ayarı değiştirilebilir, kullanıcı henüz karar vermedi.
- Pencere taşmasını arka planda `C:\Users\MCB\emulator-ac.ps1` düzeltiyor (oturum açılışında başlar;
  kaldırmak için `shell:startup` içindeki "Emulator Pencere" kısayolu silinir).
- RAM az (8 GB); emülatör donarsa diğer programları kapat.

## Ara verilen ⏸️

### 6A: Kitap ekleme formu (`src/screens/ReadingScreen.js`)
- Form, hata mesajları ve "Kitap ekle" butonu yazıldı.
- Dört denemenin sonucu henüz yazılmadı, dönünce önce bunlar denenecek.

## Sıradakiler 📋
- **6B:** Okuma sayfasında kitap listesi (`FlatList` + `kitaplariGetir`)
- **6C:** Kitaba okunan sayfa kaydetme (`okumaEkle`)
- **7:** Çalışma sayfası: günlük hedef (`hedefKaydet` / `bugunHedefGetir`), ders ekleme
  (`dersEkle` / `dersleriGetir`), çalışma kaydı (`calismaEkle`)
- Küçük düzeltme: HomeScreen'deki "belirle,ders" yazısını "belirle, ders" yap.
