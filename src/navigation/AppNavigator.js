import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import StudyScreen from '../screens/StudyScreen';
import ReadingScreen from '../screens/ReadingScreen';
import StatisticsScreen from '../screens/StatisticsScreen';
import FocusTimerScreen from '../screens/FocusTimerScreen';

const Stack = createNativeStackNavigator();
export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Study" component={StudyScreen} />
                <Stack.Screen name="Reading" component={ReadingScreen} />
                <Stack.Screen name="Statistics" component={StatisticsScreen} />
                <Stack.Screen name="FocusTimer" component={FocusTimerScreen} />


            </Stack.Navigator>
        </NavigationContainer>
    )

}