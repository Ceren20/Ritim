import { Pressable, View, ScrollView, StyleSheet } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Text } from "../components/Yazi";
import { useSQLiteContext } from "expo-sqlite";
import { haftalikDakika, haftalikSayfa, bosGunleriDoldur, tamamlananHedefSayisi } from "../../database/istatistik";
import { oturumKapat } from "../../database/kullanici";
import { kitaplariGetir } from "../../database/okuma";
export default function StatisticsScreen({ navigation }) {
    const db = useSQLiteContext();
    const [sayfalar, setSayfalar] = useState([]);
    const [dakikalar, setDakikalar] = useState([]);
    const [bitenKitap, setBitenKitap] = useState(0);
    const [bitenHedef, setBitenHedef] = useState(0);
    async function istatistikleriYukle() {
        const sayfaListesi = await haftalikSayfa(db);
        setSayfalar(bosGunleriDoldur(sayfaListesi));
        const dakikaListesi = await haftalikDakika(db);
        setDakikalar(bosGunleriDoldur(dakikaListesi));
        const kitaplar = await kitaplariGetir(db);
        const bitenler = kitaplar.filter((k) => k.okunan >= k.toplam_sayfa);
        setBitenKitap(bitenler.length);
        const hedefSayisi = await tamamlananHedefSayisi(db);
        setBitenHedef(hedefSayisi);


    }
    async function cikisYap() {
        await oturumKapat(db);
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],

        });
    }

    useFocusEffect(
        useCallback(() => {

            istatistikleriYukle();
        }, [db])
    );
    const enCokSayfa = Math.max(1, ...sayfalar.map((gun) => gun.toplam));
    const enCokDakika = Math.max(1, ...dakikalar.map((gun) => gun.toplam));


    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>İSTATİSTİK</Text>
            <Text style={styles.sectionTitle}>Son 7 Gün</Text>
            <Text style={styles.grafikBaslik}>Okunan sayfa</Text>
            <View style={styles.grafik}>
                {sayfalar.map((gun) => (
                    <View key={gun.tarih} style={styles.sutun}>
                        <Text style={styles.sayi}>{gun.toplam}</Text>
                        <View style={[styles.cubuk, { height: (gun.toplam / enCokSayfa) * 140 }]} />
                        <Text style={styles.gunYazi}>{gun.tarih.slice(8)}</Text>
                    </View>
                ))}


            </View>
            <Text style={styles.grafikBaslik}>Çalışılan Dakika</Text>
            <View style={styles.grafik}>
                {dakikalar.map((gun) => (
                    <View key={gun.tarih} style={styles.sutun}>
                        <Text style={styles.sayi}>{gun.toplam}</Text>
                        <View style={[styles.cubuk, { height: (gun.toplam / enCokDakika) * 140, backgroundColor: '#059669' }]} />
                        <Text style={styles.gunYazi}>{gun.tarih.slice(8)}</Text>
                    </View>
                ))}


            </View>
            <Text style={styles.sectionTitle}>Toplam</Text>
            <View style={styles.row}>
                <View style={styles.card}>
                    <Text style={styles.number}>{bitenKitap}</Text>
                    <Text style={styles.label}>biten kitap</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.number}>{bitenHedef}</Text>
                    <Text style={styles.label}>tamamlanan hedef</Text>
                </View>

            </View>
            <Pressable style={[styles.button, { marginTop: 'auto' }]} onPress={cikisYap}>
                <Text style={styles.buttonText}>Çıkış Yap</Text>
            </Pressable>

        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 70,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: 'grey',
        letterSpacing: 1,
        marginTop: 28,
        marginBottom: 12,
    },
    grafikBaslik: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12
    },
    grafik: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginBottom: 32
    },
    sutun: {
        flex: 1,
        alignItems: 'center'
    },
    sayi: {
        fontSize: 12,
        color: 'grey',
        marginBottom: 4
    },
    cubuk: {
        width: 24,
        backgroundColor: '#4F46E5',
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4
    },
    gunYazi: {
        fontSize: 12,
        color: 'grey',
        marginTop: 6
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

});