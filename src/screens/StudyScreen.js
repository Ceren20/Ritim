import { View, Pressable, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, TextInput } from '../components/Yazi';
import { dersEkle, dersleriGetir, calismaEkle, bugunHedefGetir, hedefKaydet, dersSil } from '../../database/calisma';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { gruplar } from '../veri/dersListesi';
import { grupKaydet, oturumKapat, grupGetir } from '../../database/kullanici';
export default function StudyScreen({ navigation }) {
    const db = useSQLiteContext();
    const [dersAdi, setDersAdi] = useState('');
    const [hata, setHata] = useState('');
    const [dersler, setDersler] = useState([]);
    const [seciliDersId, setSeciliDersId] = useState(null);
    const [dakikaGirdi, setDakikaGirdi] = useState('');
    const [dakikaHata, setDakikaHata] = useState('');
    const [hedefDakika, setHedefDakika] = useState('');
    const [hedefSayfa, setHedefSayfa] = useState('');
    const [hedefMesaj, setHedefMesaj] = useState('');
    const [hazirTur, setHazirTur] = useState(null);
    const [seciliGrup, setSeciliGrup] = useState(null);
    const [isaretliler, setIsaretliler] = useState([]);
    const [hazirAcik, setHazirAcik] = useState(false);
    async function listeyiYukle() {
        const liste = await dersleriGetir(db);
        setDersler(liste);
    }
    useEffect(() => { /* belirli koşullarda yan etkileri çalıştırır,ekran acılınca dbden veri cekmek gibi*/
        listeyiYukle();
        hedefiYukle();
        grubumuYukle();
    }, []); /* [] sayfa ilk açıldığğında bir kez çalış */
    async function dersKaydet() {
        if (dersAdi.trim() === '') {/*trim her zaman metin döndürür null olmuyor burada */
            setHata('Ders adı boş bırakılamaz.');
            return;
        }
        try {
            await dersEkle(db, dersAdi.trim());
            await listeyiYukle();
            setDersAdi('');
            setHata('');
        } catch (e) {
            setHata('Bu ders zaten var.');
        }
    }
    async function hedefiYukle() {
        const hedef = await bugunHedefGetir(db);
        if ((hedef)) {
            setHedefDakika(String(hedef.hedef_dakika));
            setHedefSayfa(String(hedef.hedef_sayfa));//dbden sayı geliyor fakat text input metin istiyor
        }
    }
    async function hedefiKaydet() {
        const dakika = Number(hedefDakika);
        const sayfa = Number(hedefSayfa);
        if (hedefDakika.trim() === '' || hedefSayfa.trim() === '') {
            setHedefMesaj('Kutular boş bırakılamaz, bugün hedefin yoksa 0 yaz.');
            return;
        }
        if (!Number.isInteger(dakika) || dakika < 0 || dakika > 1440 || !Number.isInteger(sayfa) || sayfa < 0) {
            setHedefMesaj('Geçerli sayılar gir.');
            return;
        }
        try {
            await hedefKaydet(db, dakika, sayfa);
            setHedefMesaj('Hedef kaydedildi.');
        } catch (e) {
            setHedefMesaj('Kaydedilemedi, tekrar dene.');
        }
    }
    async function dakikaKaydet() {
        const dakika = Number(dakikaGirdi);
        if (!Number.isInteger(dakika) || dakika <= 0 || dakika > 1440) {
            setDakikaHata('1 ile 1440 arasında bir dakika gir.');
            return;
        }
        try {
            await calismaEkle(db, seciliDersId, dakika);
            setDakikaHata('');
            setSeciliDersId(null);
            setDakikaGirdi('');
        } catch (e) {
            setDakikaHata('Kaydedilemedi, tekrar dene.');
        }

    }
    function turSec(tur) {
        setHazirTur(tur);
        setSeciliGrup(null);
        setIsaretliler([]);

    }
    function grupSec(grup) {
        setSeciliGrup(grup);
        setIsaretliler(grup.dersler);
    }
    function isaretDegistir(ad) {
        if (isaretliler.includes(ad)) {
            setIsaretliler(isaretliler.filter((isaretli) => isaretli !== ad));
        } else {
            setIsaretliler([...isaretliler, ad]);/*mevcut dizinin bütün elemanlarını al ...,sonuna ad ekliyor */
        }
    }
    async function cikisYap() {
        await oturumKapat(db);
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],

        });
    }
    async function secilenleriEkle() {
        try {
            await db.withTransactionAsync(async () => {
                for (const ad of isaretliler) {
                    if (!dersler.some((ders) => ders.ad === ad)) {
                        await dersEkle(db, ad);

                    }
                }

            });
            await listeyiYukle();
            await grupKaydet(db, seciliGrup.id);
            setHazirAcik(false);
            setHata('');
        } catch (e) {
            setHata('Dersler eklenemedi,tekrar dene');
        }
    }
    async function dersiSil(id) {
        await dersSil(db, id);
        await listeyiYukle();

    }
    async function dersSilinsinMi(ders) {
        Alert.alert('Ders silinsin mi?', `${ders.ad} ve ders kayıtları silinecek.`, [
            { text: 'Vazgeç', style: 'cancel' },
            { text: 'Sil', style: 'destructive', onPress: () => dersiSil(ders.id) },
        ]);
    }
    async function grubumuYukle() {
        const grupId = await grupGetir(db);
        const grup = gruplar.find((g) => g.id === grupId);
        if (grup) {
            setHazirTur(grup.tur);
            grupSec(grup);
        }
    }


    return (
        <View style={styles.container}>
            <FlatList
                keyboardShouldPersistTaps="handled"
                ListHeaderComponent={
                    <View>
                        <Text style={styles.title}>Çalışma</Text>
                        <Text style={styles.sectionTitle}>BUGÜNKÜ HEDEFİN</Text>
                        <View style={styles.row}>
                            <View style={{ flex: 1 }}>
                    
                                <Text style={styles.label}>Çalışma (dakika)</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Örn. 60"
                                    placeholderTextColor="grey"
                                    value={hedefDakika}
                                    onChangeText={setHedefDakika}
                                    keyboardType="number-pad"
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.label}>Okuma (sayfa)</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Örn. 20"
                                    placeholderTextColor="grey"
                                    value={hedefSayfa}
                                    onChangeText={setHedefSayfa}
                                    keyboardType="number-pad"
                                />
                            </View>
                        
                        </View>
                        {hedefMesaj !== '' && <Text style={styles.mesaj}>{hedefMesaj}</Text>}
                        <Pressable style={styles.button} onPress={hedefiKaydet}>
                            <Text style={styles.buttonText}>Hedefi kaydet</Text>
                        </Pressable>
                        <Text style={styles.sectionTitle}>DERSLERİN</Text>
                        <TextInput style={styles.input} placeholder='Ders Adı' placeholderTextColor={"grey"} value={dersAdi} onChangeText={setDersAdi}></TextInput>
                        {hata !== '' && <Text style={styles.hata}>{hata}</Text>}
                        <Pressable style={styles.button} onPress={dersKaydet}><Text style={styles.buttonText}>Ders ekle</Text></Pressable>
                        {dersler.length > 0 && (
                            <Pressable style={[styles.cip, { marginTop: 12, alignSelf: 'flex-start' }]} onPress={() => setHazirAcik(!hazirAcik)}>
                                <Text>{hazirAcik ? 'Hazır listeyi kapat' : 'Hazır listeden ekle'}</Text>
                            </Pressable>

                        )}

                        {
                            (dersler.length === 0 || hazirAcik) && (
                                <View>
                                    <Text style={styles.sectionTitle}>HAZIR DERS LİSTESİ</Text>
                                    {!seciliGrup && (
                                        <View style={styles.row}>
                                            <Pressable style={[styles.cip, hazirTur === 'okul' ? styles.seciliCip : null]} onPress={() => turSec('okul')}><Text>Okul</Text></Pressable>
                                            <Pressable style={[styles.cip, hazirTur === 'sinav' ? styles.seciliCip : null]} onPress={() => turSec('sinav')}><Text>Sınav</Text></Pressable>
                                        </View>
                                    )}
                                    {hazirTur && !seciliGrup && (
                                        <View style={styles.cipler}>
                                            {gruplar.filter((grup) => grup.tur === hazirTur).map((grup) => (
                                                <Pressable
                                                    key={grup.id}
                                                    style={[styles.cip, seciliGrup && seciliGrup.id === grup.id ? styles.seciliCip : null]}
                                                    onPress={() => grupSec(grup)}
                                                >
                                                    <Text>{grup.ad}</Text>
                                                </Pressable>
                                            ))}
                                        </View>
                                    )}
                                    {seciliGrup && (
                                        <View style={styles.dersSatir}>
                                            <Text style={styles.mesaj}>Seçilen: {seciliGrup.ad}</Text>
                                            <Pressable onPress={() => turSec(null)} hitSlop={12}>
                                                <Text style={styles.mesaj}>Değiştir</Text>
                                            </Pressable>
                                        </View>
                                    )}
                                    {seciliGrup && (
                                        <View style={styles.cipler}>
                                            {[...seciliGrup.dersler, ...seciliGrup.digerDersler].map((ad) => (
                                                <Pressable key={ad} style={[styles.cip, isaretliler.includes(ad) ? styles.seciliCip : null]}
                                                    onPress={() => isaretDegistir(ad)}>
                                                    <Text>{isaretliler.includes(ad) ? '✓ ' : ''}{ad}</Text>
                                                </Pressable>
                                            ))}
                                        </View>
                                    )}
                                    {
                                        isaretliler.length > 0 && (
                                            <Pressable style={styles.button} onPress={secilenleriEkle}>
                                                <Text style={styles.buttonText}>Seçili dersleri ekle({isaretliler.length})</Text>
                                            </Pressable>

                                        )
                                    }

                                </View>
                            )
                        }
                    </View>
                }
                data={dersler}
                extraData={[seciliDersId, dakikaGirdi, dakikaHata]}
                keyExtractor={(ders) => String(ders.id)}
                renderItem={({ item }) => (
                    <Pressable
                        style={[styles.dersKart, item.id === seciliDersId ? styles.seciliKart : null]}
                        onPress={() => setSeciliDersId(item.id)}
                    >
                        <View style={styles.dersSatir}>
                            <Text style={styles.dersAd}>{item.ad}</Text>
                            <Pressable style={styles.silDugme} onPress={() => dersSilinsinMi(item)} hitSlop={12}>
                                <Text style={styles.silYazi}>✕</Text>
                            </Pressable>

                        </View>
                        {item.id === seciliDersId && (
                            <View>
                                <TextInput
                                    style={[styles.input, { backgroundColor: 'white' }]}
                                    placeholder="Kaç dakika çalıştın?"
                                    placeholderTextColor="grey"
                                    value={dakikaGirdi}
                                    onChangeText={setDakikaGirdi}
                                    keyboardType="number-pad"
                                />
                                {dakikaHata !== '' && <Text style={styles.hata}>{dakikaHata}</Text>}
                                <Pressable style={styles.button} onPress={dakikaKaydet}>
                                    <Text style={styles.buttonText}>Kaydet</Text>
                                </Pressable>
                            </View>
                        )}
                    </Pressable>
                )}
                ListEmptyComponent={<Text>Henüz ders eklemedin.</Text>}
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
    dersKart: {
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
    },
    dersAd: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    seciliKart: {
        borderWidth: 2,
        borderColor: '#4F46E5',
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: 'grey',
        letterSpacing: 1,
        marginTop: 28,
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    mesaj: {
        marginTop: 12,
        color: '#4F46E5',
    },
    label: {
        color: 'grey',
        marginTop: 4,
    },
    cip: {
        backgroundColor: '#EEF2FF',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 14,

    },
    seciliCip: {
        backgroundColor: '#C7D2FE',
        borderWidth: 2,
        borderColor: '#4F46E5',


    },
    cipler: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 12,

    },
    dersSatir: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    silDugme: {
        marginLeft: 12,
    },
    silYazi: {
        color: 'grey',
        fontSize: 18,
    },




});