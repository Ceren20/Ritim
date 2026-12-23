import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text, TextInput } from '../components/Yazi';
import { useSQLiteContext } from 'expo-sqlite';
import { emailKayitliMi, kullaniciEkle, oturumAc } from '../../database/kullanici';
export default function RegisterScreen({ navigation }) {

  const db = useSQLiteContext();
  const [ad, setAd] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordTekrar, setPasswordTekrar] = useState('');
  const [hata, setHata] = useState('');



  async function kayitOl() {
    if (ad === '') {
      setHata('Ad alanı boş bırakılamaz');
      return;
    }
    if (email === '') {
      setHata('E-posta boş bırakılamaz');
      return;
    }
    if (password === '') {
      setHata('Şifre alanı boş bırakılamaz');
      return;
    }
    if (passwordTekrar === '') {
      setHata('Şifre tekrarı boş bırakılamaz');
      return;
    }

    if (password !== passwordTekrar) {
      setHata('Şifreler uyuşmuyor');
      return;
    }
    const temizEmail = email.trim().toLowerCase();
    try {
      if (await emailKayitliMi(db, temizEmail) === true) {
        setHata('Kullanıcı zaten kayıtlı');
        return;
      }
      const yeniId = await kullaniciEkle(db, ad.trim(), temizEmail, password);
      await oturumAc(db, yeniId);
      setEmail('');

    } catch (e) {
      setHata('Kullanıcı kaydedilemedi');
      return;
    }
    setHata('');
    console.log('Kayıt başarılı');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home', params: { ad: ad } }],

    });
  }
  function giriseGit() {
    navigation.goBack();

  }




  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ritim</Text>
      <Text style={styles.subtitle}>Yeni hesap oluştur</Text>

      <TextInput
        style={styles.input}
        placeholder="Ad"
        value={ad}
        onChangeText={setAd}
      />
      <TextInput
        style={styles.input}
        placeholder="E-posta"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Şifre"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Şifre tekrar "
        value={passwordTekrar}
        onChangeText={setPasswordTekrar}
        secureTextEntry
        autoCapitalize="none"
      />
      {hata !== '' && <Text style={styles.error}>{hata}</Text>}
      <Pressable style={styles.button} onPress={kayitOl}>
        <Text style={styles.buttonText}>Kayıt Ol</Text>
      </Pressable>
      <Pressable onPress={giriseGit}>
        <Text style={styles.link}>Zaten hesabın var mı? Giriş yap</Text>
      </Pressable>

    </View>


  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    color: 'gray',
    textAlign: 'center',
    marginTop: 8

  },
  input: {
    borderWidth: 1,
    borderColor: 'lightgray',
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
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
  error: {
    color: 'red',
    marginTop: 12,
  },
  link: {
    color: '#4F46E5',
    textAlign: 'center',
    marginTop: 16,


  }

});