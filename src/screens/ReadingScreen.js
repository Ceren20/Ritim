import { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, FlatList } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { kitapEkle, kitaplariGetir, okumaEkle } from '../../database/okuma';
export default function ReadingScreen() {
    const db = useSQLiteContext();
    const [ad, setAd] = useState('');
    const [yazar, setYazar] = useState('');
    const [toplamSayfa, setToplamSayfa] = useState('');
    const [hata, setHata] = useState('');
    const [liste, setListe] = useState([]);
    const [seciliKitapId, setSeciliKitapId] = useState(null);
    const [okunanGirdi, setOkunanGirdi] = useState('');
    const [sayfaHata, setSayfaHata] = useState('');

    async function listeyiYukle() {
        const kitaplar = await kitaplariGetir(db);
        setListe(kitaplar);
    }
    useEffect(() => {
        listeyiYukle();
    }, []);

    async function kitapKaydet() {
        if (ad.trim() === '') { /*trim baştaki sondaki boşlukları siler */
            setHata('Kitap adı boş bırakılamaz.');
            return;
        }
        const sayfa = Number(toplamSayfa);
        if (!Number.isInteger(sayfa) || sayfa <= 0) {
            setHata('Geçerli bir sayfa sayısı giriniz.');
            return;
        }
        try {
            await kitapEkle(db, ad.trim(), yazar.trim(), sayfa);
            await listeyiYukle();
            setAd('');
            setYazar('');
            setToplamSayfa('');
            setHata('');
        } catch (e) {
            setHata('Kitap kaydedilemedi,tekrar dene.');
        }

    }
    async function sayfaKaydet() {
        const sayfa = Number(okunanGirdi);
        if (!Number.isInteger(sayfa) || sayfa <= 0) {
            setSayfaHata('Geçerli bir sayfa sayısı gir.');
            return;
        }
        try {
            await okumaEkle(db, seciliKitapId, sayfa);
            await listeyiYukle();
            setOkunanGirdi('');
            setSayfaHata('');
            setSeciliKitapId(null);
        } catch (e) {
            setSayfaHata('Kaydedilemedi, tekrar dene.');
        }
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Okuma</Text>
            <TextInput
                style={styles.input}
                placeholder="Kitap adı"
                placeholderTextColor="grey"
                value={ad}
                onChangeText={setAd}
            />
            <TextInput
                style={styles.input}
                placeholder="Yazar (isteğe bağlı)"
                placeholderTextColor="grey"
                value={yazar}
                onChangeText={setYazar}
            />
            <TextInput
                style={styles.input}
                placeholder="Toplam sayfa"
                placeholderTextColor="grey"
                value={toplamSayfa}
                onChangeText={setToplamSayfa}
                keyboardType="number-pad"
            />
            {hata !== '' && <Text style={styles.hata}>{hata}</Text>}
            <Pressable style={styles.button} onPress={kitapKaydet}>
                <Text style={styles.buttonText}>Kitap ekle</Text>
            </Pressable>

            <FlatList
                data={liste}
                extraData={[seciliKitapId, okunanGirdi, sayfaHata]}
                keyExtractor={(kitap) => String(kitap.id)}
                renderItem={({ item }) => (
                    <Pressable style={[styles.kitapKart, item.id === seciliKitapId ? styles.seciliKart : null]} onPress={() => setSeciliKitapId(item.id)}>
                        <Text style={styles.kitapAd}>{item.ad}</Text>
                        {item.yazar !== '' && <Text>{item.yazar}</Text>}
                        <Text>{item.okunan}/{item.toplam_sayfa} sayfa</Text>
                        {item.id === seciliKitapId && (
                            <View>
                                <TextInput style={[styles.input, { backgroundColor: 'white' }]} placeholder="Kaç sayfa okudun?" placeholderTextColor="grey" value={okunanGirdi} onChangeText={setOkunanGirdi} keyboardType="number-pad" />
                                {sayfaHata !== '' && <Text style={styles.hata}>{sayfaHata}</Text>}
                                <Pressable style={styles.button} onPress={sayfaKaydet}>
                                    <Text style={styles.buttonText}>Kaydet</Text>
                                </Pressable>
                            </View>
                        )}
                    </Pressable>
                )}
                ListEmptyComponent={<Text>Henüz kitap eklemedin.</Text>}
            />

        </View>


    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingTop: 70,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    input: {
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
        fontSize: 16,
    },
    hata: {
        color: 'red',
        marginTop: 12,
    },
    button: {
        backgroundColor: '#4F46E5',
        borderRadius: 12,
        padding: 16,
        marginTop: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    kitapKart: {
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
    },
    kitapAd: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    seciliKart: {
        borderWidth: 2,
        borderColor: '#4F46E5',

    }


});
