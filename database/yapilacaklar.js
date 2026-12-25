export async function yapilacakEkle(db, metin, ders = null) {
    await db.runAsync(
        `INSERT INTO yapilacaklar(kullanici_id,metin,ders_id) VALUES 
        ((SELECT kullanici_id FROM oturum),?,?)`, metin, ders

    );

}
export async function bugunYapilacaklar(db) {
    const sonuc = await db.getAllAsync(
        `SELECT y.*, d.ad AS ders_ad FROM yapilacaklar y
         LEFT JOIN dersler d ON d.id = y.ders_id
         WHERE y.tarih = date('now','localtime')
         AND y.kullanici_id = (SELECT kullanici_id FROM oturum)
         ORDER BY y.id`
    );
    return sonuc;
} export async function yapilacakSil(db, id) {
    await db.runAsync(
        `DELETE FROM yapilacaklar WHERE id=?`, id
    )
}
export async function yapilacakDegistir(db, id) {
    await db.runAsync(
        `UPDATE yapilacaklar
         SET yapildi =1-yapildi,
         yapilma_saati=CASE WHEN yapildi=0 THEN
          time('now','localtime') ELSE NULL END
         WHERE id=? `, id


    )
}
export async function yapilacaklariGetir(db, dersId) {
    const sonuc = await db.getAllAsync(
        `SELECT * FROM yapilacaklar
         WHERE tarih=date('now','localtime') AND  ders_id=? ORDER BY id
        
        `,dersId

    )
    return sonuc;


}