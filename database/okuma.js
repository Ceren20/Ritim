export async function kitapEkle(db,ad,yazar,toplamSayfa){
    await db.runAsync( //veri eklerken silerken vs kullan 
        `INSERT INTO kitaplar (ad,yazar,toplam_sayfa) VALUES (?,?,?)`,ad,yazar,toplamSayfa
    );
}
export async function okumaEkle(db,kitapId,sayfa){
    await db.runAsync( 
        `INSERT INTO okuma_kayitlari (kitap_id,sayfa) VALUES (?,?)`,kitapId,sayfa
    );
}
export async function bugunOkunanSayfa(db){
    const sonuc = await db.getFirstAsync(
        "SELECT COALESCE(SUM(sayfa),0) AS toplam FROM okuma_kayitlari WHERE tarih=date('now','localtime')"
    );
    //coalesce soldan sağa konrtol eder ilk null olmayan değeri döner
    return sonuc.toplam;
    
}
export async function kitaplariGetir(db){
    const kitaplar= await db.getAllAsync(
        `SELECT k.*,COALESCE(SUM(o.sayfa),0) AS okunan 
        FROM kitaplar k
        LEFT JOIN okuma_kayitlari o On o.kitap_id=k.id
        GROUP BY k.id
        ORDER BY k.eklenme_tarihi DESC
        `

    );
    return kitaplar;
}
