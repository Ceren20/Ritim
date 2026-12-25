import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import { View, StyleSheet, Pressable, Modal, ScrollView, Alert } from 'react-native';
import { Text, TextInput } from '../components/Yazi';
import { bugunCalisilanDakika, bugunHedefGetir,dersleriGetir } from '../../database/calisma';
import { bugunOkunanSayfa, kitaplariGetir, okumaEkle } from '../../database/okuma';
import { oturumKapat } from '../../database/kullanici';
import { bugunYapilacaklar, yapilacakDegistir, yapilacakEkle, yapilacakSil } from '../../database/yapilacaklar';


export default function HomeScreen({ route, navigation }) {
    const db = useSQLiteContext();
    const [okunanSayfa, setOkunanSayfa] = useState(0);
    const [calisilanDakika, setCalisilanDakika] = useState(0);
    const [devamEden, setDevamEden] = useState(null);
    const [hedef, setHedef] = useState(null);
    const [kartAcik, setKartAcik] = useState(false);
    const [okunanGirdi, setOkunanGirdi] = useState('');
    const [yapilacaklar, setYapilacaklar] = useState([]);
    const [sayfaHata, setSayfaHata] = useState('');
    const [hedefAcik, setHedefAcik] = useState(false);
    const [hedefGirdi, setHedefGirdi] = useState('');
    const [hedefHata, setHedefHata] = useState('');
    const [dersler, setDersler] = useState([]);
    const [hedefDers, setHedefDers] = useState(null);

    async function verileriYukle() {
        const sayfa = await bugunOkunanSayfa(db);
        setOkunanSayfa(sayfa);
        const dakika = await bugunCalisilanDakika(db);
        setCalisilanDakika(dakika);
        const bugunHedef = await bugunHedefGetir(db);
        setHedef(bugunHedef);
        const kitaplar = await kitaplariGetir(db);
        const okunuyor = kitaplar.find(k => k.durum === 'okunuyor' && k.okunan < k.toplam_sayfa);
        setDevamEden(okunuyor ?? null);
        const liste = await bugunYapilacaklar(db);
        setYapilacaklar(liste);
        const dersListe = await dersleriGetir(db);
        setDersler(dersListe);



    }
    useFocusEffect(
        useCallback(() => {

            verileriYukle();
        }, [db])
    );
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
        const kalan = devamEden.toplam_sayfa - devamEden.okunan;
        if (sayfa > kalan) {
            setSayfaHata(`En fazla ${kalan} sayfa girebilirsin.`);
            return;
        }
        try {
            await okumaEkle(db, devamEden.id, sayfa);
            await verileriYukle();
            setOkunanGirdi('');
            setSayfaHata('');
            setKartAcik(false);
        } catch (e) {
            setSayfaHata('Kaydedilemedi, tekrar dene.');
        }


    }
    function popupKapat() {
        setKartAcik(false);
        setOkunanGirdi('');
        setSayfaHata('');
    }
    async function yeniHedefKaydet() {
        if (hedefGirdi.trim() === '') {
            setHedefHata('Hedef boş bırakılamaz.');
            return;
        }
        try {
            await yapilacakEkle(db, hedefGirdi.trim(), hedefDers);
            await verileriYukle();
            setHedefGirdi('');
            setHedefHata('');
            setHedefAcik(false);
            setHedefDers(null);
        } catch (e) {
            setHedefHata('Kaydedilemedi,tekrar dene');
        }

    }
    async function hedefTikle(id) {
        await yapilacakDegistir(db, id);
        await verileriYukle();

    }

    const yapilanSayi = yapilacaklar.filter((y) => y.yapildi === 1).length;
    async function hedefEksilt(id) {
        await yapilacakSil(db, id);
        await verileriYukle();
    }
    function silmeyiSor(yapilacak) {
        Alert.alert('Hedef silinsin mi?', yapilacak.metin, [
            { text: 'Vazgeç', style: 'cancel' },
            { text: 'Sil', style: 'destructive', onPress: () => hedefEksilt(yapilacak.id) },
        ]);
    }






    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Merhaba, {route.params.ad}</Text>
            <Text style={styles.subtitle} >Bugünkü ritmin </Text>
            <Text style={styles.sectionTitle}>BUGÜN</Text>
            <View style={styles.row}>
                <View style={styles.card}>
                    <Text style={styles.number}>
                        {okunanSayfa}
                        {hedef && hedef.hedef_sayfa > 0 && (
                            <Text style={styles.hedefYazi}> / {hedef.hedef_sayfa}</Text>
                        )}
                    </Text>
                    <Text style={styles.label}>sayfa okundu</Text>
                    {hedef && hedef.hedef_sayfa > 0 && (
                        <View style={styles.barBackground}>
                            <View style={[styles.barFill, { width: `${Math.min((okunanSayfa / hedef.hedef_sayfa) * 100, 100)}%` }]} />
                        </View>
                    )}
                </View>
                <View style={styles.card}>
                    <Text style={styles.number}>
                        {calisilanDakika}
                        {hedef && hedef.hedef_dakika > 0 && (
                            <Text style={styles.hedefYazi}> / {hedef.hedef_dakika}</Text>
                        )}
                    </Text>
                    <Text style={styles.label}>dakika çalışıldı</Text>
                    {hedef && hedef.hedef_dakika > 0 && (
                        <View style={styles.barBackground}>
                            <View style={[styles.barFill, { width: `${Math.min((calisilanDakika / hedef.hedef_dakika) * 100, 100)}%` }]} />
                        </View>
                    )}
                </View>
            </View>
            <View style={styles.hedefUst}>
                <Text style={styles.sectionTitle}>BUGÜNKÜ HEDEFLERİM {yapilanSayi}/{yapilacaklar.length}</Text>
                <Pressable onPress={() => setHedefAcik(true)}>
                    <Text style={styles.arti}>+</Text>
                </Pressable></View>
            {yapilacaklar.length === 0 &&
                <Text style={styles.label}>Bugün için hedef eklemedin</Text>
            }
            {yapilacaklar.map(yapilacak => (
                <Pressable key={yapilacak.id} style={styles.yapilacakSatir} onPress={() => hedefTikle(yapilacak.id)}>
                    <Text style={styles.tik}>{yapilacak.yapildi === 1 ? '✓' : '○'}</Text>
                    <View style={styles.yaziKutu}>
                        <Text style={[styles.yapilacakYazi, yapilacak.yapildi === 1 ? styles.yapildiYazi : null]} numberOfLines={1}>
                            {yapilacak.ders_ad ? `${yapilacak.ders_ad}: ${yapilacak.metin}` : yapilacak.metin}
                        </Text>
                        {yapilacak.yapildi === 1 && <View style={styles.cizgi} />}
                    </View>
                    <Pressable style={styles.silDugme} onPress={() => silmeyiSor(yapilacak)} hitSlop={12}>
                        <Text style={styles.label}>✕</Text>
                    </Pressable>
                </Pressable>
            )

            )}
            {yapilacaklar.length > 0 && yapilanSayi === yapilacaklar.length && (
                <Text style={styles.tebrik}>Tebrikler! Bugünkü hedeflerini tamamladın.</Text>
            )}
            <Text style={styles.sectionTitle}>DEVAM EDEN KİTAP</Text>
            {devamEden ? (
                <Pressable style={styles.bookCard} onPress={() => setKartAcik(true)}>
                    <Text style={styles.bookTitle}>{devamEden.ad}</Text>
                    <View style={styles.barBackground}>
                        <View style={[styles.barFill, { width: `${Math.min((devamEden.okunan / devamEden.toplam_sayfa) * 100, 100)}%` }]}></View>
                    </View>
                    <Text style={styles.label}>{devamEden.okunan}/{devamEden.toplam_sayfa}</Text>
                </Pressable>
            ) : (
                <View style={styles.bookCard}>
                    <Text style={styles.bookTitle}>Şu an okuduğun kitap yok</Text>
                    <Text style={styles.label}>Okuma sayfasından ekleyebilirsin</Text>


                </View>

            )}
            <Text style={styles.sectionTitle}>NE YAPMAK İSTERSİN?</Text>
            <Pressable style={styles.navCard} onPress={() => navigation.navigate('Reading')}>
                <Text style={styles.navIcon}>📖</Text>
                <View style={styles.navTextBox}>
                    <Text style={styles.navTitle}>Okuma</Text>
                    <Text style={styles.navSubtitle}>Kitap ekle, sayfa kaydet</Text>
                </View>
                <Text style={styles.navArrow}>→</Text>
            </Pressable>
            <Pressable style={[styles.navCard, { backgroundColor: '#B45309' }]} onPress={() => navigation.navigate('Statistics')}>
                <Text style={styles.navIcon}>📊</Text>
                <View style={styles.navTextBox}>
                    <Text style={styles.navTitle}>İstatistik</Text>
                    <Text style={styles.navSubtitle}>Son 7 gününü gör</Text>
                </View>
                <Text style={styles.navArrow}>→</Text>
            </Pressable>
            <Pressable style={[styles.navCard, { backgroundColor: '#059669' }]} onPress={() => navigation.navigate('FocusTimer')}>

                <Text style={styles.navIcon}>🎯</Text>
                <View style={styles.navTextBox}>
                    <Text style={styles.navTitle}>Çalışma</Text>
                    <Text style={styles.navSubtitle}>Hedef belirle, ders ekle</Text>
                </View>
                <Text style={styles.navArrow}>→</Text>
            </Pressable>
            <Pressable style={[styles.button, { marginTop: 'auto' }]} onPress={cikisYap}>
                <Text style={styles.buttonText}>Çıkış Yap</Text>
            </Pressable>
            <Modal visible={kartAcik} transparent animationType="fade" onRequestClose={popupKapat}>
                <View style={styles.popupArka}>
                    <View style={styles.popup}>
                        <Text style={styles.bookTitle}>{devamEden?.ad}</Text>
                        <Text style={styles.label}>{devamEden?.okunan}/{devamEden?.toplam_sayfa} sayfa</Text>
                        <TextInput style={styles.input} placeholder="Kaç sayfa okudun?" placeholderTextColor="grey" value={okunanGirdi} onChangeText={setOkunanGirdi} keyboardType="number-pad" autoFocus />
                        {sayfaHata !== '' && <Text style={styles.hata}>{sayfaHata}</Text>}
                        <Pressable style={styles.button} onPress={sayfaKaydet}>
                            <Text style={styles.buttonText}>Kaydet</Text>
                        </Pressable>
                        <Pressable style={styles.vazgec} onPress={popupKapat}>
                            <Text style={styles.label}>Vazgeç</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
            <Modal visible={hedefAcik} transparent animationType="fade" onRequestClose={() => setHedefAcik(false)}>
                <View style={styles.popupArka}>
                    <View style={styles.popup}>
                        <Text style={styles.bookTitle}>Yeni hedef</Text>
                        <TextInput style={styles.input} placeholder="Örn.Matematik testi çöz" placeholderTextColor="grey"
                            value={hedefGirdi} onChangeText={setHedefGirdi} autoFocus maxLength={40}></TextInput>
                        <View style={styles.cipler}>
                            {dersler.map((ders) => (
                                <Pressable
                                    key={ders.id}
                                    style={[styles.cip, hedefDers === ders.id && styles.seciliCip]}
                                    onPress={() => setHedefDers(hedefDers === ders.id ? null : ders.id)}
                                >
                                    <Text style={hedefDers === ders.id && styles.seciliCipYazi}>{ders.ad}</Text>
                                </Pressable>
                            ))}
                        </View>
                        {hedefHata !== '' && <Text style={styles.hata}>{hedefHata}</Text>}
                        <Pressable style={styles.button} onPress={yeniHedefKaydet}>
                            <Text style={styles.buttonText}>Kaydet</Text>
                        </Pressable>
                        <Pressable style={styles.vazgec} onPress={() => setHedefAcik(false)}>
                            <Text style={styles.label}>Vazgeç</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal >

        </ScrollView >












    )


}
const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 70,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 16,
        color: 'grey',
        marginTop: 4,

    },
    row: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 0,

    },
    card: {
        flex: 1,
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,

    },
    number: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#4F46E5',
    },
    label: {
        color: 'grey',
        marginTop: 4,

    },
    bookCard: {
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,
        marginTop: 0,

    },
    bookTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 4,
    },
    barBackground: {
        height: 8,
        backgroundColor: 'lightgray',
        borderRadius: 4,
        marginTop: 12,
    },
    barFill: {
        height: 8,
        backgroundColor: '#4F46e5',
        borderRadius: 4,
    },
    button: {
        backgroundColor: '#4F46E5',
        padding: 14,
        borderRadius: 8,
        marginTop: 24,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',

    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: 'grey',
        letterSpacing: 1,
        marginTop: 28,
        marginBottom: 12,
    },
    navCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4F46E5',
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
    },
    navIcon: {
        fontSize: 32,
        marginRight: 16,
    },
    navTextBox: {
        flex: 1,
    },
    navTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
    },
    navSubtitle: {
        color: 'white',
        opacity: 0.8,
        marginTop: 2,
    },
    navArrow: {
        fontSize: 24,
        color: 'white',
    },
    hedefYazi: {
        fontSize: 16,
        color: 'grey',
        fontWeight: 'normal',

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
    popupArka: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 24,
        paddingTop: 160,
    },
    popup: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 24,
    },
    vazgec: {
        alignItems: 'center',
        padding: 12,
        marginTop: 8,
    },
    hedefUst: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    arti: {
        fontSize: 28,
        color: '#4F46E5',
        fontWeight: 'bold',
    },
    yapilacakSatir: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8
    },
    yapilacakYazi: {
        fontSize: 16,
        flexShrink: 1
    },
    yapildiYazi: {
        color: 'grey'
    },
    yaziKutu: {
        flexShrink: 1

    },
    cizgi: {
        position: 'absolute',
        left: 0,
        right: 0,
        marginTop: -5,
        top: '50%',
        height: 2,
        backgroundColor: '#4F46E5'

    },
    tik: {
        color: '#4F46E5',
        fontSize: 22,
        fontWeight: 'bold',
        width: 22

    },
    tebrik: {
        color: '#059669',
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 8
    },
    silDugme: {
        marginLeft: 'auto'
    },
    cipler: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center'
    },
    cip: {
        backgroundColor: '#E5E7EB',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 14
    },
    seciliCip: {
        backgroundColor: '#059669'
    },
    seciliCipYazi: {
        color: 'white'
    },



});