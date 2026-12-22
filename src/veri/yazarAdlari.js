export const yazarAdlari = {
    'Фёдор Михайлович Достоевский': 'Fyodor Dostoyevski',
    'Фёдор Достоевский': 'Fyodor Dostoyevski',
    'Лев Толстой': 'Lev Tolstoy',
    'Николай Васильевич Гоголь': 'Nikolay Gogol',
    'Антон Павлович Чехов': 'Anton Çehov',
    'Максим Горький': 'Maksim Gorki',
};

export function yazarAdi(ad) {
    return yazarAdlari[ad] || ad;
}