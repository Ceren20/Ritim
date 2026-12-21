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
Sonra 6A bitti; **şu an 6B (kitap listesi) yapılıyor**, aşağıda "6B" başlığına bak.

### Çalışma şekli
- Kodu kullanıcı kendisi yazıyor: adımlar tarif ediliyor, sonra dosya okunup kontrol ediliyor.
- Şifre şimdilik salt'sız SHA-256 hash olarak saklanıyor (`sifre_hash`); salt ileride eklenecek.
- Son commit: `3f73957` (giriş, kayıt, oturum, 6A formu). `RegisterScreen.js`'teki gereksiz `setEmail('')` ileride temizlenecek.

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
**6 tamamen bitti** ve commit edildi. 👈 **KALDIĞIMIZ YER:** 7 (Çalışma sayfası).
- Plan: Karta dokununca kitap seçilir; seçili kartın içinde "kaç sayfa okudun" kutusu ve "Kaydet" butonu çıkar.
- **6C-1:** ✅ `seciliKitapId` state'i; kartı `Pressable` yap, dokununca seç;
  seçili karta kenarlık; `FlatList`'e `extraData={seciliKitapId}` (yoksa seçim değişince liste yenilenmez).
- **6C-2:** ✅ Seçili kartta `TextInput` + "Kaydet"; `sayfaKaydet`: doğrula, `okumaEkle`, `listeyiYukle`, temizle.

## Sıradakiler 📋
- **7:** Çalışma sayfası: günlük hedef (`hedefKaydet` / `bugunHedefGetir`), ders ekleme
  (`dersEkle` / `dersleriGetir`), çalışma kaydı (`calismaEkle`)
