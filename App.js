import { SQLiteProvider } from 'expo-sqlite';
import { useFonts } from 'expo-font';
import AppNavigator from './src/navigation/AppNavigator';
import { veritabaniHazirla } from './database/database';

export default function App() {
  const [yuklendi, fontHatasi] = useFonts({
    'Farro-Light': require('./assets/fonts/Farro-Light.ttf'),
    'Farro-Regular': require('./assets/fonts/Farro-Regular.ttf'),
    'Farro-Medium': require('./assets/fonts/Farro-Medium.ttf'),
    'Farro-Bold': require('./assets/fonts/Farro-Bold.ttf'),
  });
  if (!yuklendi && !fontHatasi) {
    return null;
  }
  return (
    <SQLiteProvider databaseName="ritim.db" onInit={veritabaniHazirla}>{/*veritabanı acılınca sqlite bize fonksiyonu çağıracak */}
      <AppNavigator />
    </SQLiteProvider>
  );
}