export async function veritabaniHazirla(db) {
  await db.execAsync(`
        PRAGMA journal_mode=WAL; --veri tabanini hizlandırmaya yariyormuş
        PRAGMA foreign_keys=ON; --Tablolar arası bağlantılar için
        CREATE TABLE IF NOT EXISTS kitaplar(
            id INTEGER PRIMARY KEY,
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
             ad TEXT NOT NULL UNIQUE
          
          ); 

         
           CREATE TABLE IF NOT EXISTS calisma_kayitlari(
             id INTEGER PRIMARY KEY,
             ders_id INTEGER NOT NULL REFERENCES dersler(id) ON DELETE CASCADE, --ÜST TABLOYU SİLDİĞİMDE BU TABLOYU SİLMEK İÇİN 
             dakika INTEGER NOT NULL,
             tarih TEXT NOT NULL DEFAULT (date('now','localtime'))

         );
         
           CREATE TABLE IF NOT EXISTS gunluk_hedefler(
             tarih TEXT PRIMARY KEY,
             hedef_dakika INTEGER,
             hedef_sayfa INTEGER
          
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
}