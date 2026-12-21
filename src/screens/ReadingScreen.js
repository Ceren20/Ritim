import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { kitapEkle } from '../../database/okuma';
export default function ReadingScreen() {
    const db = useSQLiteContext();
    const [ad, setAd] = useState('');
    const [yazar, setYazar] = useState('');
    const [toplamSayfa, setToplamSayfa] = useState('');
    const [hata, setHata] = useState('');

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
            setAd('');
            setYazar('');
            setToplamSayfa('');
            setHata('');
        } catch (e) {
            setHata('Kitap kaydedilemedi,tekrar dene.');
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


});
