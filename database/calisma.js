export async function dersEkle(db,ad){
    await db.runAsync( 
        `INSERT INTO dersler (ad) VALUES (?)`,ad
    );
}
export async function dersleriGetir(db){
    const dersler = await db.getAllAsync(
        `SELECT * FROM dersler ORDER BY ad`
    );
    return dersler;
}
export async function calismaEkle(db,dersId,dakika){
    await db.runAsync(
        `INSERT INTO calisma_kayitlari(ders_id,dakika) VALUES(?,?)`,dersId,dakika
    );
}
export async function bugunCalisilanDakika(db){
    const sonuc=await db.getFirstAsync( 
        `SELECT COALESCE(SUM(dakika),0) AS toplam from calisma_kayitlari
         WHERE tarih = date('now','localtime')`
    );
    return sonuc.toplam;
}
export async function bugunHedefGetir(db){
    const sonuc=await db.getFirstAsync(
    `SELECT * FROM gunluk_hedefler 
     WHERE tarih=date('now','localtime')`
    );
    return sonuc;
}
export async function hedefKaydet(db,hedefDakika,hedefSayfa){
    await db.runAsync(
        ` INSERT OR REPLACE INTO gunluk_hedefler(tarih,hedef_dakika,hedef_sayfa)
          VALUES (date('now','localtime'),?,?)`,hedefDakika,hedefSayfa
        

    );

}