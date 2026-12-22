export async function kitapAra(aranan) {
    const adres = 'https://openlibrary.org/search.json?q=' + encodeURIComponent(aranan) + '&limit=5&fields=key,title,author_name,number_of_pages_median'
    const cevap = await fetch(adres);
    if (!cevap.ok) {
        throw new Error('Kitaplar getirilemedi');
    } else {
        const veri = await cevap.json();
        return veri.docs;
    }

}