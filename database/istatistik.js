export async function haftalikSayfa(db) {
    const gunler=await db.getAllAsync(
        `SELECT o.tarih,SUM(o.sayfa) AS toplam
         FROM okuma_kayitlari o
         JOIN kitaplar k ON k.id=o.kitap_id
         WHERE o.tarih >=date('now','localtime','-6 days')
         AND k.kullanici_id=(SELECT kullanici_id FROM oturum)
         GROUP BY tarih 
        `

   );
   return gunler;

}
export async function haftalikDakika(db){
    const dakika=await db.getAllAsync(
        `SELECT c.tarih,SUM(c.dakika) AS toplam
         FROM calisma_kayitlari c 
         JOIN dersler d ON d.id=c.ders_id
         WHERE c.tarih >= date('now','localtime','-6 days')
         AND d.kullanici_id=(SELECT kullanici_id FROM oturum)
         GROUP BY tarih 
        `

    );
    return dakika;
}
export function bosGunleriDoldur(kayitlar) {
    const liste=[];
    for(let i=6;i>=0;i--){
        const gun=new Date();
        gun.setDate(gun.getDate()-i);
        const ay =String(gun.getMonth()+1).padStart(2,'0');
        const gunNo=String(gun.getDate()).padStart(2,'0');
        const tarih=`${gun.getFullYear()}-${ay}-${gunNo}`;
        const kayit = kayitlar.find((k) => k.tarih ===tarih);
        liste.push({ tarih: tarih, toplam: kayit ? kayit.toplam :0});
    }
    return liste;

    }
export async function tamamlananHedefSayisi(db) {
    const sonuc = await db.getFirstAsync(
        `SELECT COUNT(*) AS adet
         FROM yapilacaklar
         WHERE yapildi = 1
         AND kullanici_id = (SELECT kullanici_id FROM oturum)`
    );
    return sonuc.adet;
}   

