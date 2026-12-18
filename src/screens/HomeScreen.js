import { useState } from 'react';
import {View,Text,StyleSheet,Pressable} from 'react-native'
export default function HomeScreen({route}){
    const [okunan,setOkunan]=useState(92);
    const toplam=184;
    const yüzde=(okunan/toplam)*100;
    function okumaEkle(){
        if (okunan + 10 > toplam) {
         setOkunan(toplam);
        return;
}
setOkunan(okunan + 10);
        
    }
    return(
        <View style={styles.container}>
        <Text style={styles.title}>Merhaba, {route.params.ad}</Text>
        <Text style={styles.subtitle} >Bugünkü ritmin </Text>
        <View style={styles.row}>
            <View style={styles.card}>
                <Text style={styles.number}>24</Text>
                <Text style={styles.label}>sayfa okundu</Text>
            </View>
        <View style={styles.card}>
                <Text style={styles.number}>45</Text>
                <Text style={styles.label}>dakika çalışıldı</Text>
        </View>
        </View>
             <View style ={styles.bookCard}>
                <Text style={styles.label}>Devam eden kitap</Text>
                <Text style={styles.bookTitle}>Simyacı</Text>
                <View style={styles.barBackground}>
                    <View style={[styles.barFill,{width:`${yüzde}%`}]}></View>
                </View>
                <Text style={styles.label}>{okunan}/{toplam}</Text>
             </View>
             <Pressable style={styles.button} onPress={okumaEkle}>
                <Text style={styles.buttonText}>Okuma ekle</Text>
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
  
  title:{
    fontSize:28,
    fontWeight:'bold',
  },
   subtitle:{
    fontSize:16,
    color:'grey',
    marginTop:4,

   },
   row:{
    flexDirection:'row',
    gap:12,
    marginTop:24,

   },
   card:{
    flex:1,
    backgroundColor:'#EEF2FF',
    borderRadius:12,
    padding:16,

   },
   number:{
    fontSize:28,
    fontWeight:'bold',
    color:'#4F46E5',
   },
   label:{
    color:'grey',
    marginTop:4,

   },
   bookCard:{
    backgroundColor:'#EEF2FF',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    
   },
   bookTitle:{
    fontSize:20,
    fontWeight:'bold',
    marginTop:4,
   },
   barBackground:{
    height:8,
    backgroundColor:'lightgray',
    borderRadius:4,
    marginTop:12,
   },
   barFill:{
    height:8,
    backgroundColor:'#4F46e5',
    borderRadius:4,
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

});