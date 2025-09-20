// mobile/src/screens/LanguageScreen.js
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';

const LANGUAGE_KEY = 'preferred_language';
const ONBOARDING_DONE_KEY = 'onboarding_done';

export default function LanguageScreen({ navigation }) {
    const { t, i18n } = useTranslation();

    useEffect(() => {
        const checkLanguage = async () => {
            try {
                const savedLang = await AsyncStorage.getItem(LANGUAGE_KEY);
                const onboardingDone = await AsyncStorage.getItem(ONBOARDING_DONE_KEY);
                if (savedLang && onboardingDone === 'true') {
                    await i18n.changeLanguage(savedLang);
                    navigation.replace('Onboarding');
                }
            } catch (e) {
                // Optionally handle error
            }
        };
        checkLanguage();
    }, [navigation, i18n]);

    const chooseLanguage = async (lang) => {
        try {
            await i18n.changeLanguage(lang);
            await AsyncStorage.setItem(LANGUAGE_KEY, lang);
            await AsyncStorage.removeItem(ONBOARDING_DONE_KEY); // Always show onboarding after language selection
            navigation.replace('Onboarding');
        } catch (e) {
            // Optionally handle error
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>{t('selectLanguage')}</Text>
            <TouchableOpacity style={styles.btn} onPress={() => chooseLanguage('en')}>
                <Text style={styles.btnText}>English</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={() => chooseLanguage('hi')}>
                <Text style={styles.btnText}>हिन्दी</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}
// Styles are similar to your original, slightly refined
const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
    title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
    btn: { width: '80%', padding: 14, backgroundColor: '#0ea5e9', borderRadius: 8, marginVertical: 8 },
    btnText: { color: '#fff', textAlign: 'center', fontSize: 18 },
    // No back button on language screen
});

