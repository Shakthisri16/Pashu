// mobile/App.js
import './src/i18n'; // Import this at the very top
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/firebase';

// Import all screens
import SplashScreen from './src/screens/SplashScreen';
import LanguageScreen from './src/screens/LanguageScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import AuthScreen from './src/screens/AuthScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import FarmerDashboardScreen from './src/screens/FarmerDashboardScreen';
import BreedGuideScreen from './src/screens/BreedGuideScreen';
// import NewsHubScreen from './src/screens/NewsHubScreen';
import ScanCameraScreen from './src/screens/ScanCameraScreen';
import ScanCropScreen from './src/screens/ScanCropScreen';
import ScanPreviewScreen from './src/screens/ScanPreviewScreen';
import MyScansScreen from './src/screens/MyScansScreen';
import SchemesScreen from './src/screens/SchemesScreen';
import BuyerDashboardScreen from './src/screens/BuyerDashboardScreen';
import DoctorDashboardScreen from './src/screens/DoctorDashboardScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    const [initializing, setInitializing] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser);
            if (initializing) setInitializing(false);
        });
        return unsubscribe;
    }, []);

    if (initializing) {
        return <SplashScreen />; // This now correctly waits
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Language" component={LanguageScreen} />
                <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
                <Stack.Screen name="Auth" component={AuthScreen} />
                <Stack.Screen name="FarmerDashboard" component={FarmerDashboardScreen} />
                <Stack.Screen name="Dashboard" component={DashboardScreen} />
                <Stack.Screen name="BreedGuide" component={BreedGuideScreen} />
                <Stack.Screen name="Schemes" component={SchemesScreen} />
                <Stack.Screen name="BuyerDashboard" component={BuyerDashboardScreen} />
                <Stack.Screen name="DoctorDashboard" component={DoctorDashboardScreen} />
                <Stack.Screen name="ScanCamera" component={ScanCameraScreen} />
                <Stack.Screen name="ScanCrop" component={ScanCropScreen} />
                <Stack.Screen name="ScanPreview" component={ScanPreviewScreen} />
                <Stack.Screen name="MyScans" component={MyScansScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}