import * as Crypto from 'expo-crypto';
async function hashAl(sifre) {
    return await Crypto.digestStringAsync( /*metni hashe dönüstürüyoruz */
        Crypto.CryptoDigestAlgorithm.SHA256,
        sifre /*hash isleminin gerceklesecegi metin*/
    );

}
export async function emailKayitliMi(db, eMail) {
    const sonuc = await db.getFirstAsync(
        'SELECT id FROM kullanicilar WHERE email=?', eMail/*sql injection vsye koruma icin dogrudan parametre gecmiyoruz ? ile alıyoruz*/
    );
    return sonuc !== null;
}

export async function kullaniciEkle(db, ad, email, sifre) {
    const sifreHash = await hashAl(sifre);
    const sonuc = await db.runAsync(
        'INSERT INTO kullanicilar(ad,email,sifre_hash) VALUES (?,?,?)',
        ad, email, sifreHash
    );
    return sonuc.lastInsertRowId;
}
/*sqlite üzerinde runasync ekleme,güncelleme ve silme icin*/
export async function girisKontrol(db, email, sifre) {
    const sifreHash = await hashAl(sifre);
    return await db.getFirstAsync(
        'SELECT id,ad,email FROM kullanicilar WHERE email=? AND sifre_hash=?',
        email, sifreHash
    );

}
export async function oturumAc(db, kullaniciId) {
    await db.runAsync(
        'DELETE FROM oturum '

    );
    await db.runAsync(
        'INSERT INTO oturum(kullanici_id) VALUES (?)', kullaniciId
    );

}
export async function oturumGetir(db) {
    return await db.getFirstAsync(
        `SELECT k.id,k.ad,k.email from kullanicilar k
         JOIN oturum ON k.id=oturum.kullanici_id

        
        
        `
    );

}
export async function oturumKapat(db) {
    await db.runAsync(
        'DELETE FROM oturum'
    );

}
export async function grupGetir(db){
    const sonuc=await db.getFirstAsync(
        `SELECT grup_id FROM kullanicilar WHERE id=(SELECT kullanici_id FROM oturum)`
    );
    return sonuc.grup_id;
}
export async function grupKaydet(db,grupId){
    await db.runAsync(
        `UPDATE kullanicilar SET grup_id=? WHERE id=(SELECT kullanici_id FROM oturum)`,grupId
    )
}