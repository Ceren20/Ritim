// Hazır ders listeleri (7D). Çalışma sayfasında, ders listesi boşken seçilir.
//
// Her grup:
//   id          benzersiz ad
//   tur         'okul' ya da 'sinav' (ilk seçim)
//   ad          ekranda görünen ad
//   dersler     işaretli gelen dersler (çalışılan, sınavı olan dersler)
//   digerDersler işaretsiz gelen dersler (sanat, spor, rehberlik, seçmeli); öğrenci isterse işaretler
//
// Kaynaklar (2026-12-21'de bakıldı):
// - Ortaokul: MEB TTKB İlköğretim Kurumları Haftalık Ders Çizelgesi, 09.05.2025 tarihli 4 sayılı karar,
//   2025-2026'dan itibaren. Resmî çizelge sayfası otomatik okunamadı; ders/sınıf dağılımı
//   basarisiralamalari.com 5-8. sınıf sayfalarından, ders adları MEB Spor Ortaokulu çizelgesinden
//   (tegm.meb.gov.tr, 19.09.2025) karşılaştırıldı. Rehberlik ve Yönlendirme 5-8'de: haber7.com, 13.05.2025.
// - Anadolu lisesi: TTKB 09.05.2025 tarihli 5 sayılı karar (resmî metin okunamadı;
//   basarisiralamalari.com 9-12. sınıf sayfaları). Yalnızca ortak dersler; seçmeliler okula göre değişir.
// - LGS: MEB, 2026 merkezi sınav (sözel oturum: Türkçe, İnkılap Tarihi, Din Kültürü, Yabancı Dil;
//   sayısal oturum: Matematik, Fen Bilimleri).
// - TYT / AYT / YDT: ÖSYM 2026-YKS (kılavuz PDF'i otomatik indirmeye kapalı); test ve ders dağılımı
//   cnnturk.com (21.06.2026) ve hurriyet.com.tr sınav değerlendirmesinden.
//
// Doğrulanamayanlar:
// - 12. sınıfın seçmeli dersleri hiçbir kaynakta yoktu, bu yüzden eklenmedi (öğrenci elle ekler).
// - "Felsefe Grubu" adı ve puan türlerinin hangi AYT testlerini kullandığı resmî kılavuzdan
//   değil, ikincil kaynaklardan (rehberpanda.com) alındı.

export const gruplar = [
    // ---------- Okul: ortaokul ----------
    {
        id: 'ortaokul-5',
        tur: 'okul',
        ad: '5. sınıf',
        dersler: ['Türkçe', 'Matematik', 'Fen Bilimleri', 'Sosyal Bilgiler', 'Yabancı Dil', 'Din Kültürü ve Ahlak Bilgisi'],
        digerDersler: ['Bilişim Teknolojileri ve Yazılım', 'Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },
    {
        id: 'ortaokul-6',
        tur: 'okul',
        ad: '6. sınıf',
        dersler: ['Türkçe', 'Matematik', 'Fen Bilimleri', 'Sosyal Bilgiler', 'Yabancı Dil', 'Din Kültürü ve Ahlak Bilgisi'],
        digerDersler: ['Bilişim Teknolojileri ve Yazılım', 'Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },
    {
        id: 'ortaokul-7',
        tur: 'okul',
        ad: '7. sınıf',
        dersler: ['Türkçe', 'Matematik', 'Fen Bilimleri', 'Sosyal Bilgiler', 'Yabancı Dil', 'Din Kültürü ve Ahlak Bilgisi'],
        digerDersler: ['Teknoloji ve Tasarım', 'Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },
    {
        id: 'ortaokul-8',
        tur: 'okul',
        ad: '8. sınıf',
        dersler: ['Türkçe', 'Matematik', 'Fen Bilimleri', 'T.C. İnkılap Tarihi ve Atatürkçülük', 'Yabancı Dil', 'Din Kültürü ve Ahlak Bilgisi'],
        digerDersler: ['Teknoloji ve Tasarım', 'Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },

    // ---------- Okul: Anadolu lisesi (ortak dersler) ----------
    {
        id: 'anadolu-9',
        tur: 'okul',
        ad: '9. sınıf (Anadolu lisesi)',
        dersler: ['Türk Dili ve Edebiyatı', 'Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Tarih', 'Coğrafya', 'Din Kültürü ve Ahlak Bilgisi', 'Birinci Yabancı Dil'],
        digerDersler: ['Sağlık Bilgisi ve Trafik Kültürü', 'Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },
    {
        id: 'anadolu-10',
        tur: 'okul',
        ad: '10. sınıf (Anadolu lisesi)',
        dersler: ['Türk Dili ve Edebiyatı', 'Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü ve Ahlak Bilgisi', 'Birinci Yabancı Dil'],
        digerDersler: ['Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },
    {
        id: 'anadolu-11',
        tur: 'okul',
        ad: '11. sınıf (Anadolu lisesi)',
        dersler: ['Türk Dili ve Edebiyatı', 'Tarih', 'Felsefe', 'Din Kültürü ve Ahlak Bilgisi', 'Birinci Yabancı Dil'],
        // 11. sınıfta Matematik, fen dersleri ve Coğrafya ortak değil, seçmeli.
        digerDersler: ['Seçmeli Matematik', 'Seçmeli Fizik', 'Seçmeli Kimya', 'Seçmeli Biyoloji', 'Seçmeli Coğrafya', 'Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },
    {
        id: 'anadolu-12',
        tur: 'okul',
        ad: '12. sınıf (Anadolu lisesi)',
        dersler: ['Türk Dili ve Edebiyatı', 'T.C. İnkılap Tarihi ve Atatürkçülük', 'Din Kültürü ve Ahlak Bilgisi', 'Birinci Yabancı Dil'],
        digerDersler: ['Görsel Sanatlar', 'Müzik', 'Beden Eğitimi ve Spor', 'Rehberlik ve Yönlendirme'],
    },

    // ---------- Sınav hazırlık ----------
    {
        id: 'lgs',
        tur: 'sinav',
        ad: 'LGS',
        dersler: ['Türkçe', 'Matematik', 'Fen Bilimleri', 'T.C. İnkılap Tarihi ve Atatürkçülük', 'Din Kültürü ve Ahlak Bilgisi', 'Yabancı Dil'],
        digerDersler: [],
    },
    {
        id: 'tyt',
        tur: 'sinav',
        ad: 'TYT',
        dersler: ['Türkçe', 'Temel Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü ve Ahlak Bilgisi'],
        digerDersler: [],
    },
    {
        id: 'ayt-sayisal',
        tur: 'sinav',
        ad: 'AYT Sayısal',
        dersler: ['Matematik', 'Fizik', 'Kimya', 'Biyoloji'],
        digerDersler: [],
    },
    {
        id: 'ayt-esit-agirlik',
        tur: 'sinav',
        ad: 'AYT Eşit Ağırlık',
        dersler: ['Matematik', 'Türk Dili ve Edebiyatı', 'Tarih', 'Coğrafya'],
        digerDersler: [],
    },
    {
        id: 'ayt-sozel',
        tur: 'sinav',
        ad: 'AYT Sözel',
        dersler: ['Türk Dili ve Edebiyatı', 'Tarih', 'Coğrafya', 'Felsefe Grubu', 'Din Kültürü ve Ahlak Bilgisi'],
        digerDersler: [],
    },
    {
        id: 'ydt',
        tur: 'sinav',
        ad: 'YDT (Dil)',
        dersler: ['Yabancı Dil'],
        digerDersler: [],
    },
];
