import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { bugunCalisilanDakika, bugunHedefGetir } from '../../database/calisma';
import { bugunOkunanSayfa, kitaplariGetir } from '../../database/okuma';
import { oturumKapat } from '../../database/kullanici';

export default function HomeScreen({ route, navigation }) {
    const db = useSQLiteContext();
    const [okunanSayfa, setOkunanSayfa] = useState(0);
    const [calisilanDakika, setCalisilanDakika] = useState(0);
    const [devamEden, setDevamEden] = useState(null);
    const [hedef, setHedef] = useState(null);
    useFocusEffect(
        useCallback(() => {
            async function verileriYukle() {
                const sayfa = await bugunOkunanSayfa(db);
                setOkunanSayfa(sayfa);
                const dakika = await bugunCalisilanDakika(db);
                setCalisilanDakika(dakika);
                const bugunHedef = await bugunHedefGetir(db);
                setHedef(bugunHedef);
                const kitaplar = await kitaplariGetir(db);
                const okunuyor = kitaplar.find(k => k.durum === 'okunuyor');
                setDevamEden(okunuyor ?? null);

            }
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



    return (
        <View style={styles.container}>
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
            <Text style={styles.sectionTitle}>DEVAM EDEN KİTAP</Text>
            {devamEden ? (
                <View style={styles.bookCard}>
                    <Text style={styles.bookTitle}>{devamEden.ad}</Text>
                    <View style={styles.barBackground}>
                        <View style={[styles.barFill, { width: `${(devamEden.okunan / devamEden.toplam_sayfa) * 100}%` }]}></View>
                    </View>

                    <Text style={styles.label}>{devamEden.okunan}/{devamEden.toplam_sayfa}</Text>
                </View>
            ) : (
                <View style={styles.bookCard}>
                    <Text style={styles.bookTitle}>Henüz okuduğun bir kitap yok</Text>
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
            <Pressable style={[styles.navCard, { backgroundColor: '#059669' }]} onPress={() => navigation.navigate('Study')}>

                <Text style={styles.navIcon}>🎯</Text>
                <View style={styles.navTextBox}>
                    <Text style={styles.navTitle}>Çalışma</Text>
                    <Text style={styles.navSubtitle}>Hedef belirle, ders ekle</Text>
                </View>
                <Text style={styles.navArrow}>→</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={cikisYap}>
                <Text style={styles.buttonText}>Çıkış Yap</Text>
            </Pressable>
        </View>












    )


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

});