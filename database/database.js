export async function veritabaniHazirla(db) {
  const surum = await db.getFirstAsync('PRAGMA user_version');
  if (surum.user_version < 2) {
    await db.execAsync(`
      DROP TABLE IF EXISTS okuma_kayitlari;
      DROP TABLE IF EXISTS calisma_kayitlari;
      DROP TABLE IF EXISTS kitaplar;
      DROP TABLE IF EXISTS dersler;
      DROP TABLE IF EXISTS gunluk_hedefler;
      PRAGMA user_version = 2;
    `);
  }
  await db.execAsync(`
        PRAGMA journal_mode=WAL; --veri tabanini hizlandırmaya yariyormuş
        PRAGMA foreign_keys=ON; --Tablolar arası bağlantılar için
        CREATE TABLE IF NOT EXISTS kitaplar(
            id INTEGER PRIMARY KEY,
            kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
            ad TEXT NOT NULL,
            yazar TEXT ,
            toplam_sayfa INTEGER NOT NULL,
            durum TEXT NOT NULL DEFAULT 'okunuyor',
            eklenme_tarihi TEXT NOT NULL DEFAULT (date('now','localtime'))
        );
          CREATE TABLE IF NOT EXISTS okuma_kayitlari(
             id INTEGER PRIMARY KEY,
             kitap_id INTEGER NOT NULL REFERENCES kitaplar(id) ON DELETE CASCADE, --ÜST TABLOYU SİLDİĞİMDE BU TABLOYU SİLMEK İÇİN 
             sayfa INTEGER NOT NULL,
             tarih TEXT NOT NULL DEFAULT (date('now','localtime'))

         ); 
           CREATE TABLE IF NOT EXISTS dersler(
             id INTEGER PRIMARY KEY,
             kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
             ad TEXT NOT NULL,
             UNIQUE(kullanici_id,ad)
          
          ); 

         
           CREATE TABLE IF NOT EXISTS calisma_kayitlari(
             id INTEGER PRIMARY KEY,
             ders_id INTEGER NOT NULL REFERENCES dersler(id) ON DELETE CASCADE, --ÜST TABLOYU SİLDİĞİMDE BU TABLOYU SİLMEK İÇİN 
             dakika INTEGER NOT NULL,
             tarih TEXT NOT NULL DEFAULT (date('now','localtime'))

         );
         
           CREATE TABLE IF NOT EXISTS gunluk_hedefler(
             kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
             tarih TEXT NOT NULL,
             hedef_dakika INTEGER,
             hedef_sayfa INTEGER,
             PRIMARY KEY (kullanici_id,tarih)
          
         );
    
          CREATE TABLE IF NOT EXISTS yapilacaklar(
           id INTEGER PRIMARY KEY,
           kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE,
           metin TEXT NOT NULL,
           yapildi INTEGER NOT NULL DEFAULT 0,
           yapilma_saati TEXT,
           tarih TEXT NOT NULL DEFAULT (date('now','localtime'))
          
          
          
          
          
          );
            CREATE TABLE IF NOT EXISTS kullanicilar(
             id INTEGER PRIMARY KEY,
             ad TEXT NOT NULL,
             email TEXT NOT NULL UNIQUE,
             sifre_hash TEXT NOT NULL
             
            
            );
            CREATE TABLE IF NOT EXISTS oturum(
             kullanici_id INTEGER NOT NULL REFERENCES kullanicilar(id) ON DELETE CASCADE
            
            );
    `);
  if (surum.user_version < 3) {
    await db.execAsync(`
    ALTER TABLE kitaplar ADD COLUMN saat TEXT;
    ALTER TABLE okuma_kayitlari ADD COLUMN saat TEXT;
    ALTER TABLE calisma_kayitlari ADD COLUMN saat TEXT;
    
    PRAGMA user_version = 3;
  `);
  }
  if (surum.user_version < 4) {
    await db.execAsync(`
      ALTER TABLE kullanicilar ADD COLUMN grup_id TEXT;
  
    PRAGMA user_version = 4;
  `);
  }
  if (surum.user_version < 5) {
    await db.execAsync(`
    ALTER TABLE yapilacaklar ADD COLUMN ders_id INTEGER REFERENCES dersler(id) ON DELETE CASCADE;

    PRAGMA user_version = 5;
  `);
  }
}