import { useState, useEffect, useCallback } from 'react';
import { View, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import { Text } from '../components/Yazi';
import { dersleriGetir, calismaEkle } from '../../database/calisma';

const sureler = [25, 45, 60, 0]; // 0 = Serbest

export default function FocusTimerScreen({ navigation }) {
    const db = useSQLiteContext();
    const [dersler, setDersler] = useState([]);
    const [seciliDers, setSeciliDers] = useState(null);
    const [seciliSure, setSeciliSure] = useState(25);
    const [gecenSaniye, setGecenSaniye] = useState(0);
    const [calisiyor, setCalisiyor] = useState(false);
    const [mesaj, setMesaj] = useState('');

    async function dersleriYukle() {
        const liste = await dersleriGetir(db);
        setDersler(liste);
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
    const kilitli = calisiyor || gecenSaniye > 0;
    return (
        <ScrollView contentContainerStyle={styles.container}>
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
        marginTop: 32
    },
    anaButon: {
        backgroundColor: '#059669',
        borderRadius: 28,
        paddingVertical: 16,
        paddingHorizontal: 24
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
});