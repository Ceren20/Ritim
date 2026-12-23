export async function yapilacakEkle(db, metin) {
    await db.runAsync(
        `INSERT INTO yapilacaklar(kullanici_id,metin) VALUES 
        ((SELECT kullanici_id FROM oturum),?)`, metin

    );

}
export async function bugunYapilacaklar(db) {
    const sonuc = await db.getAllAsync(
        `SELECT * FROM yapilacaklar
         WHERE tarih=date('now','localtime') AND  kullanici_id=(SELECT kullanici_id FROM oturum)ORDER BY id
        
        `

    )
    return sonuc;
}
export async function yapilacakSil(db, id) {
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