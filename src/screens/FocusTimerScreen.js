import { useState, useEffect, useCallback } from 'react';
import { View, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import { Text, TextInput } from '../components/Yazi';
import { dersleriGetir, calismaEkle } from '../../database/calisma';
import { yapilacakEkle, yapilacaklariGetir, yapilacakSil,yapilacakDegistir } from '../../database/yapilacaklar';

const sureler = [25, 45, 60, 0]; // 0 = Serbest

export default function FocusTimerScreen({ navigation }) {
    const db = useSQLiteContext();
    const [dersler, setDersler] = useState([]);
    const [seciliDers, setSeciliDers] = useState(null);
    const [seciliSure, setSeciliSure] = useState(25);
    const [gecenSaniye, setGecenSaniye] = useState(0);
    const [calisiyor, setCalisiyor] = useState(false);
    const [mesaj, setMesaj] = useState('');
    const [gorevler, setGorevler] = useState([]);
    const [gorevGirdi, setGorevGirdi] = useState('');

    async function dersleriYukle() {
        const liste = await dersleriGetir(db);
        setDersler(liste);
    }
    async function gorevleriYukle(dersId) {
        const gorevListe = await yapilacaklariGetir(db, dersId);
        setGorevler(gorevListe);
    }
    async function gorevEkle() {
        if (seciliDers === null) {
            setMesaj('Ders seçili değil');
            return;
        }
        if (gorevGirdi.trim() === '') return;
        await yapilacakEkle(db, gorevGirdi.trim(), seciliDers.id);
        gorevleriYukle(seciliDers.id);
        setGorevGirdi('');

    }
    async function gorevTikle(id) {
        await yapilacakDegistir(db, id);
        await gorevleriYukle(seciliDers.id);

    }
    async function gorevSil(id) {
        await yapilacakSil(db, id);
        await gorevleriYukle(seciliDers.id);

    }
    function sureyiYaz() {
        const saniye = seciliSure === 0 ? gecenSaniye : Math.max(0, seciliSure * 60 - gecenSaniye);
        const dk = String(Math.floor(saniye / 60)).padStart(2, '0');
        const sn = String(saniye % 60).padStart(2, '0');
        return `${dk}:${sn}`;
    }
    function baslatDurdur() {
        if (!seciliDers) {
            setMesaj('Önce bir ders seç');
            return;
        }
        setMesaj('');
        setCalisiyor(!calisiyor);
    }
    function sifirla() {
        setCalisiyor(false);
        setGecenSaniye(0);

    }
    async function bitir() {
        if (!seciliDers) {
            setMesaj('Önce bir ders seç');
            return;
        }
        const dakika = Math.floor(gecenSaniye / 60);
        if (dakika < 1) {
            setMesaj('En az bir dakika çalışmalısın');
            return;
        }
        await calismaEkle(db, seciliDers.id, dakika);
        sifirla();
        setMesaj(`${seciliDers.ad}: ${dakika} dakika kaydedildi`);
    }

    useFocusEffect(useCallback(() => { dersleriYukle(); }, [db]));

    useEffect(() => {
        if (!calisiyor) return;
        const baslangic = Date.now() - gecenSaniye * 1000;
        const sayac = setInterval(() => {
            const gecen = Math.floor((Date.now() - baslangic) / 1000);
            if (seciliSure > 0 && gecen >= seciliSure * 60) {
                setGecenSaniye(seciliSure * 60);
                setCalisiyor(false);
                setMesaj('Süre doldu! ✓ ile kaydet');
                return;
            }
            setGecenSaniye(gecen);
        }, 1000);
        return () => clearInterval(sayac);
    }, [calisiyor]);/*çalışıyor her değiştiğinde çalışır */
    useEffect(() => {
        if (!seciliDers) return;
        setMesaj('');
        gorevleriYukle(seciliDers.id);
    }, [seciliDers]);
    const kilitli = calisiyor || gecenSaniye > 0;
    return (
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <Text style={styles.baslik}>Seçili Ders</Text>
            <View style={styles.cipler}>
                {dersler.map((ders) => (
                    <Pressable
                        key={ders.id}
                        style={[styles.cip, seciliDers?.id === ders.id && styles.seciliCip]}
                        onPress={() => setSeciliDers(ders)} disabled={kilitli}
                    >
                        <Text style={seciliDers?.id === ders.id && styles.seciliCipYazi}>{ders.ad}</Text>
                    </Pressable>
                ))}
                <Pressable style={styles.cip} onPress={() => navigation.navigate('Study')}>
                    <Text>+ Ders</Text>
                </Pressable>

            </View>

            <View style={styles.daire}>
                <Text>Odak Oturumu</Text>
                <Text style={styles.sure}>{sureyiYaz()}</Text>
                <Text>{seciliDers ? seciliDers.ad : 'Ders seç'}</Text>
            </View>

            <View style={styles.cipler}>
                {sureler.map((sure) => (
                    <Pressable
                        key={sure}
                        style={[styles.cip, seciliSure === sure && styles.seciliCip]}
                        onPress={() => setSeciliSure(sure)} disabled={kilitli}
                    >
                        <Text style={seciliSure === sure && styles.seciliCipYazi}>
                            {sure === 0 ? 'Serbest' : `${sure} dk`}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <View style={styles.butonlar}>
                <Pressable style={styles.yuvarlakButon} onPress={sifirla}>
                    <Text style={{ fontSize: 26, fontWeight: 'bold' }}>↻</Text>
                </Pressable>
                <Pressable style={styles.anaButon} onPress={baslatDurdur}>
                    <Text style={styles.seciliCipYazi}>{calisiyor ? 'Durdur' : 'Oturum Başlat'}</Text>
                </Pressable>
                <Pressable style={styles.yuvarlakButon} onPress={bitir}>
                    <Text style={{ fontSize: 22 }}>✓</Text>
                </Pressable>
            </View>
            {mesaj !== '' && <Text style={styles.mesaj}>{mesaj}</Text>}
            <Text style={styles.baslik}>Görevler</Text>
            <TextInput style={styles.input} placeholder="Örn.Matematik testi çöz" placeholderTextColor="grey"
                value={gorevGirdi} onChangeText={setGorevGirdi} maxLength={40}></TextInput>
            <Pressable style={styles.anaButon} onPress={gorevEkle}>
                <Text style={styles.seciliCipYazi}>Görev Ekle</Text></Pressable>
            {gorevler.map((gorev) => (
                <Pressable key={gorev.id} style={styles.yapilacakSatir} onPress={() => gorevTikle(gorev.id)}>
                    <Text style={styles.tik}>{gorev.yapildi === 1 ? '✓' : '○'}</Text>
                    <View style={styles.yaziKutu}>
                        <Text style={[styles.yapilacakYazi, gorev.yapildi === 1 ? styles.yapildiYazi : null]} numberOfLines={1}>
                            {gorev.metin}
                        </Text>
                        {gorev.yapildi === 1 && <View style={styles.cizgi} />}
                    </View>
                    <Pressable style={styles.silDugme} onPress={() => gorevSil(gorev.id)} hitSlop={12}>
                        <Text style={styles.label}>✕</Text>
                    </Pressable>
                </Pressable>
            ))}
            {gorevler.length === 0 && <Text style={styles.mesaj}>Bu ders için görev yok</Text>}

        </ScrollView>
    );
}


const styles = StyleSheet.create({
    mesaj: {
        textAlign: 'center',
        color: 'grey',
        marginTop: 16
    },
    container: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 70
    },
    baslik: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 12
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
    daire: {
        width: 260,
        height: 260,
        borderRadius: 130,
        borderWidth: 14,
        borderColor: '#059669',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 32,
    },
    sure: {
        fontSize: 52,
        fontWeight: 'bold',
        marginVertical: 8
    },
    butonlar: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        marginTop: 32,
        marginBottom:24
    },
    anaButon: {
        backgroundColor: '#059669',
        borderRadius: 28,
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center'
    },
    yuvarlakButon:
    {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        backgroundColor: '#EEF2FF',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
        fontSize: 16,
        marginBottom:12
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
    label: {
        color: 'grey',
        marginTop: 4,

    },
    silDugme: {
        marginLeft: 'auto'
    }
});