import { View, Text, TextInput, Pressable, StyleSheet, FlatList } from 'react-native';
import { dersEkle, dersleriGetir, calismaEkle } from '../../database/calisma';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
export default function StudyScreen() {
    const db = useSQLiteContext();
    const [dersAdi, setDersAdi] = useState('');
    const [hata, setHata] = useState('');
    const [dersler, setDersler] = useState([]);
    const [seciliDersId, setSeciliDersId] = useState(null);
    const [dakikaGirdi, setDakikaGirdi] = useState('');
    const [dakikaHata, setDakikaHata] = useState('');
    async function listeyiYukle() {
        const liste = await dersleriGetir(db);
        setDersler(liste);
    }
    useEffect(() => {
        listeyiYukle();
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

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Çalışma</Text>
            <TextInput style={styles.input} placeholder='Ders Adı' placeholderTextColor={"grey"} value={dersAdi} onChangeText={setDersAdi}></TextInput>
            {hata !== '' && <Text style={styles.hata}>{hata}</Text>}
            <Pressable style={styles.button} onPress={dersKaydet}><Text style={styles.buttonText}>Ders ekle</Text></Pressable>
            <FlatList
                data={dersler}
                extraData={[seciliDersId, dakikaGirdi, dakikaHata]}
                keyExtractor={(ders) => String(ders.id)}
                renderItem={({ item }) => (
                    <Pressable
                        style={[styles.dersKart, item.id === seciliDersId ? styles.seciliKart : null]}
                        onPress={() => setSeciliDersId(item.id)}
                    >
                        <Text style={styles.dersAd}>{item.ad}</Text>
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


});