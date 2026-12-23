export async function kitapAra(aranan) {
    const adres = 'https://www.googleapis.com/books/v1/volumes?q=' + encodeURIComponent(aranan)
        + '&langRestrict=tr&printType=books&maxResults=5&key=' + process.env.EXPO_PUBLIC_GOOGLE_BOOKS_KEY;
    const cevap = await fetch(adres);
    if (!cevap.ok) {
        throw new Error('Kitaplar getirilemedi');
    }
    const veri = await cevap.json();
    const kitaplar = veri.items || [];
    return kitaplar.map((kitap) => ({
        id: kitap.id,
        ad: kitap.volumeInfo.title,
        yazar: kitap.volumeInfo.authors ? kitap.volumeInfo.authors[0].trim() : '',
        sayfa: kitap.volumeInfo.pageCount || 0,
    }));
}