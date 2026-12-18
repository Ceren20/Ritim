import{SQLiteProvider} from 'expo-sqlite';
import AppNavigator from './src/navigation/AppNavigator';
import { veritabaniHazirla } from './database/database';
 export default function App(){
  return (
     <SQLiteProvider databaseName="ritim.db" onInit={veritabaniHazirla}>{/*veritabanı acılınca sqlite bize fonksiyonu çağıracak */}
       <AppNavigator />
    </SQLiteProvider>
  );
 }