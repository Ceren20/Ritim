import { useState, useEffect } from 'react';
import { View, Pressable, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, TextInput } from '../components/Yazi';
import { useSQLiteContext } from 'expo-sqlite';
import { kitapEkle, kitaplariGetir, kitapSil, okumaEkle } from '../../database/okuma';
import { kitapAra } from '../veri/kitapArama';
import { oturumKapat } from '../../database/kullanici';
export default function ReadingScreen({ navigation }) {
    const db = useSQLiteContext();
    const [ad, setAd] = useState('');
    const [yazar, setYazar] = useState('');
    const [toplamSayfa, setToplamSayfa] = useState('');
    const [hata, setHata] = useState('');
    const [liste, setListe] = useState([]);
    const [seciliKitapId, setSeciliKitapId] = useState(null);
    const [okunanGirdi, setOkunanGirdi] = useState('');
    const [sayfaHata, setSayfaHata] = useState('');
    const [sonuclar, setSonuclar] = useState([]);
    const [aramaMesaj, setAramaMesaj] = useState('');
    const [seciliSonucId, setSeciliSonucId] = useState(null);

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
            setSonuclar([]);
            setAramaMesaj('');
            setSeciliSonucId(null);
        } catch (e) {
            setHata('Kitap kaydedilemedi,tekrar dene.');
        }

    }
    async function kitapAraBas() {
        if (ad.trim() === '') {
            setAramaMesaj('Önce kitap adını yaz.');
            return;
        } try {
            setAramaMesaj('Aranıyor...');
            const bulunanlar = await kitapAra(ad.trim());
            setSonuclar(bulunanlar);
            setSeciliSonucId(null);
            setAramaMesaj(bulunanlar.length + ' kitap bulundu');


        }
        catch (e) {
            setAramaMesaj('Arama yapılamadı,interneti kontrol et');

        }


    }
    function kitapSec(sonuc) {
        if (sonuc.id === seciliSonucId) {
            setSeciliSonucId(null);
            return;
        }
        setAd(sonuc.ad);
        setYazar(sonuc.yazar);
        setToplamSayfa(sonuc.sayfa > 0 ? String(sonuc.sayfa) : '');
        setSeciliSonucId(sonuc.id);


    }
    async function cikisYap() {
        await oturumKapat(db);
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],

        });
    }
    async function sayfaKaydet() {
        const sayfa = Number(okunanGirdi);
        if (!Number.isInteger(sayfa) || sayfa <= 0) {
            setSayfaHata('Geçerli bir sayfa sayısı gir.');
            return;
        }
        const okunuyor = liste.find(k => k.id === seciliKitapId);
        const kalan = okunuyor.toplam_sayfa - okunuyor.okunan;
        if (sayfa > kalan) {
            setSayfaHata(`En fazla ${kalan} sayfa girebilirsin.`);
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
    async function kitabiSil(id) {
        await kitapSil(db, id);
        await listeyiYukle();
    }
    async function kitapSilinsinMi(kitap) {
        Alert.alert('Kitap silinsin mi?', `${kitap.ad} ve okuma kayıtları silinecek.`, [
            { text: 'Vazgeç', style: 'cancel' },
            { text: 'Sil', style: 'destructive', onPress: () => kitabiSil(kitap.id) },
        ]);
    }


    return (
        <View style={styles.container}>


            <FlatList
                keyboardShouldPersistTaps="handled"
                ListHeaderComponent={
                    <View>
                        <Text style={styles.title}>Okuma</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Kitap adı"
                            placeholderTextColor="grey"
                            value={ad}
                            onChangeText={setAd}
                        />
                        {aramaMesaj !== '' && <Text style={styles.hata}>{aramaMesaj}</Text>}
                        <Pressable style={styles.button} onPress={kitapAraBas}>
                            <Text style={styles.buttonText}>Kitap Ara</Text>
                        </Pressable>
                        {
                            sonuclar.filter((s) => seciliSonucId === null || s.id === seciliSonucId).map((sonuc) => (
                                <Pressable style={styles.kitapKart} key={sonuc.id} onPress={() => kitapSec(sonuc)}>
                                    <View style={styles.kitapSatir}>
                                        <Text style={styles.kitapAd}>{sonuc.ad}</Text>

                                        {sonuc.id === seciliSonucId && (
                                            <Text style={styles.tik}>✓</Text>

                                        )}
                                    </View>
                                    {sonuc.yazar !== '' && <Text>{sonuc.yazar}</Text>}
                                    {sonuc.sayfa > 0 && <Text>{sonuc.sayfa} sayfa</Text>}
                                </Pressable>

                            ))
                        }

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
                    </View>
                }
                data={liste}
                extraData={[seciliKitapId, okunanGirdi, sayfaHata]}
                keyExtractor={(kitap) => String(kitap.id)}
                renderItem={({ item }) => (
                    <Pressable style={[styles.kitapKart, item.id === seciliKitapId ? styles.seciliKart : null]} onPress={() => setSeciliKitapId(item.id)}>
                        <View style={styles.kitapSatir}>
                            <Text style={styles.kitapAd}>{item.ad}</Text>
                            {item.id === seciliKitapId && (
                                <Text style={styles.tik}>✓</Text>

                            )}
                            <Pressable style={styles.silDugme} onPress={() => kitapSilinsinMi(item)} hitSlop={12}>
                                <Text style={styles.silYazi}>✕</Text>
                            </Pressable>
                        </View>
                        {item.yazar !== '' && <Text>{item.yazar}</Text>}

                        <Text>{item.okunan}/{item.toplam_sayfa} sayfa</Text>
                        {item.okunan >= item.toplam_sayfa &&
                            <Text style={styles.bitti}>Kitap bitti🎉 </Text>}
                        {item.id === seciliKitapId && item.toplam_sayfa > item.okunan && (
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
                ListFooterComponent={
                    <Pressable style={styles.button} onPress={cikisYap}>
                        <Text style={styles.buttonText}>Çıkış Yap</Text>
                    </Pressable>
                }
            />


        </View >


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
        flexShrink: 1,
    },
    seciliKart: {
        borderWidth: 2,
        borderColor: '#4F46E5',

    },
    kitapSatir: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    tik: {
        color: '#4F46E5',
        fontSize: 22,
        fontWeight: 'bold',
        marginLeft: 'auto'

    },
    bitti: {
        color: '#059669',
        fontWeight: 'bold',
        marginTop: 4

    },
    silDugme: {
        marginLeft: 12,

    },
    silYazi: {
        color: 'grey',
        fontSize: 18
    }


});
