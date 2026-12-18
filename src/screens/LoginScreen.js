import { useState } from 'react';
import {View,Text,TextInput,Pressable} from "react-native";
import { StyleSheet } from "react-native";
export default function LoginScreen({ navigation }) {
   const[email,setEmail]=useState('');
   const[password,setPassword]=useState('');
   const[hata,setHata]=useState('');
   function girisYap() {
    if(email===''){
        setHata('E-posta boş bırakılamaz');
        return;
    }
    if(password===''){
        setHata('Şifre alanı boş bırakılamaz');
        return;
    }
    setHata('');
    
   console.log('Giriş başarılı:',email);
   navigation.replace('Home',{ad:email.split('@')[0]});
}
   function kayitaGit(){
    navigation.navigate('Register');
   }


    return (
        <View style={styles.container}>
        <Text style={styles.title}>Ritim</Text>
        <Text style={styles.subtitle} >Hesabına giriş yap</Text>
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
        {hata !== '' && <Text style={styles.error}>{hata}</Text>}
        <Pressable style={styles.button} onPress={girisYap}>
        <Text style={styles.buttonText}>Giriş Yap</Text>
        </Pressable>
        <Pressable onPress={kayitaGit}>
            <Text style={styles.link}>Hesabın yok mu? Kayıt ol.</Text>
        </Pressable>
         

        </View>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title:{
    fontSize:32,
    fontWeight:'bold',
    textAlign:'center'
  },
  subtitle:{
    fontSize:16,
    color:'gray',
    textAlign:'center',
    marginTop:8

  },
   input:{
     borderWidth: 1,
     borderColor: 'lightgray',
     borderRadius: 8,
     padding: 12,
     marginTop: 16,
   },
   button:{
    backgroundColor:'#4F46E5',
    padding:14,
    borderRadius:8,
    marginTop:24,
    },
    buttonText:{
        color:'white',
        fontWeight:'bold',
        textAlign:'center',

    },
    error:{
        color:'red',
        marginTop:12,
    },
    link:{
        color:'#4F46E5',
        textAlign:'center',
        marginTop:16,


    }
});