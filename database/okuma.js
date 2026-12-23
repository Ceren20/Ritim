export async function kitapEkle(db, ad, yazar, toplamSayfa) {
    await db.runAsync( //veri eklerken silerken vs kullan 
        `INSERT INTO kitaplar (kullanici_id,ad,yazar,toplam_sayfa,saat) VALUES ((SELECT kullanici_id FROM oturum),?,?,?,time('now','localtime'))`, ad, yazar, toplamSayfa
    );
}
export async function okumaEkle(db, kitapId, sayfa) {
    await db.runAsync(
        `INSERT INTO okuma_kayitlari (kitap_id,sayfa,saat) VALUES (?,?,time('now','localtime'))`, kitapId, sayfa
    );
}
export async function bugunOkunanSayfa(db) {
    const sonuc = await db.getFirstAsync(
        "SELECT COALESCE(SUM(o.sayfa),0) AS toplam FROM okuma_kayitlari o JOIN kitaplar k ON k.id = o.kitap_id WHERE o.tarih=date('now','localtime') AND k.kullanici_id = (SELECT kullanici_id FROM oturum)"

    );
    return sonuc.toplam;

}
export async function kitaplariGetir(db) {
    const kitaplar = await db.getAllAsync(
        `SELECT k.*,COALESCE(SUM(o.sayfa),0) AS okunan 
        FROM kitaplar k
        LEFT JOIN okuma_kayitlari o On o.kitap_id=k.id
        WHERE k.kullanici_id = (SELECT kullanici_id FROM oturum)
        GROUP BY k.id
        ORDER BY MAX(o.id) DESC,k.id DESC
        `

    );
    return kitaplar;
}
export async function kitapSil(db,id){
    await db.runAsync(
        `DELETE FROM kitaplar WHERE id=?`, id
    )

}
