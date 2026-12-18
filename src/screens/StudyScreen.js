import{View,Text,StyleSheet}from 'react-native';
export default function StudyScreen(){
    return(
        <View style ={styles.container}>
            <Text style={styles.title}>Çalışma</Text>
        </View>

    );
}
const styles=StyleSheet.create({
    container:{
        flex:1,
        padding:24,
        paddingTop:70,
    },
    title:{
        fontSize:28,
        fontWeight:'bold',
    },


});