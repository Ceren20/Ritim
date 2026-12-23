export async function dersEkle(db, ad) {
    await db.runAsync(
        `INSERT INTO dersler (kullanici_id,ad) VALUES ((SELECT kullanici_id FROM oturum),?)`, ad
    );
}
export async function dersleriGetir(db) {
    const dersler = await db.getAllAsync(
        `SELECT * FROM dersler WHERE kullanici_id=(SELECT kullanici_id FROM oturum) ORDER BY ad`
    );
    return dersler;
}
export async function calismaEkle(db, dersId, dakika) {
    await db.runAsync(
        `INSERT INTO calisma_kayitlari(ders_id,dakika,saat) VALUES(?,?,time('now','localtime'))`, dersId, dakika
    );
}
export async function bugunCalisilanDakika(db) {
    const sonuc = await db.getFirstAsync(
        `SELECT COALESCE(SUM(c.dakika),0) AS toplam from calisma_kayitlari c 
        JOIN dersler d ON d.id=c.ders_id
         WHERE c.tarih = date('now','localtime') AND d.kullanici_id=(SELECT kullanici_id FROM oturum)`
    );
    return sonuc.toplam;
}
export async function bugunHedefGetir(db) {
    const sonuc = await db.getFirstAsync(
        `SELECT * FROM gunluk_hedefler 
     WHERE tarih=date('now','localtime') AND kullanici_id=(SELECT kullanici_id FROM oturum)`
    );
    return sonuc;
}
export async function hedefKaydet(db, hedefDakika, hedefSayfa) {
    await db.runAsync(
        ` INSERT OR REPLACE INTO gunluk_hedefler(kullanici_id,tarih,hedef_dakika,hedef_sayfa)
           VALUES ((SELECT kullanici_id FROM oturum),date('now','localtime'),?,?)`, hedefDakika, hedefSayfa


    );

}
export async function dersSil(db,id){
    await db.runAsync(
        `DELETE FROM dersler WHERE id=?`, id
    );
}