// mobile/src/screens/OnboardingScreen.js
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';

const { width } = Dimensions.get('window');

const slides = [
    {
        key: '1',
        title: 'onboardingTitle1',
        description: 'onboardingDesc1',
        // Add an image path if you have one, e.g., image: require('../../assets/onboarding1.png')
    },
    {
        key: '2',
        title: 'onboardingTitle2',
        description: 'onboardingDesc2',
    },
    {
        key: '3',
        title: 'onboardingTitle3',
        description: 'onboardingDesc3',
    },
];

import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_DONE_KEY = 'onboarding_done';

const OnboardingScreen = ({ navigation }) => {
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);

    const handleNext = async () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
        } else {
            await AsyncStorage.setItem(ONBOARDING_DONE_KEY, 'true');
            navigation.replace('RoleSelection');
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            flatListRef.current.scrollToIndex({ index: currentIndex - 1 });
        }
    };

    const handleSkip = async () => {
        await AsyncStorage.setItem(ONBOARDING_DONE_KEY, 'true');
        navigation.replace('RoleSelection');
    };

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const renderItem = ({ item }) => (
        <View style={styles.slide}>
            <Text style={styles.title}>{t(item.title)}</Text>
            <Text style={styles.description}>{t(item.description)}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            {currentIndex === 0 && (
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={async () => {
                        await AsyncStorage.removeItem(ONBOARDING_DONE_KEY);
                        navigation.replace('Language');
                    }}
                >
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={styles.skipText}>{t('skip')}</Text>
            </TouchableOpacity>
            <FlatList
                ref={flatListRef}
                data={slides}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.key}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
            />
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.button, currentIndex === 0 && styles.disabledButton]}
                    onPress={handlePrev}
                    disabled={currentIndex === 0}
                >
                    <Text style={styles.buttonText}>{t('previous')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>
                        {currentIndex === slides.length - 1 ? t('getStarted') : t('next')}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

// Styles remain largely the same, but simplified for brevity
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    slide: { width, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 16 },
    description: { fontSize: 16, color: '#666', textAlign: 'center' },
    footer: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
    button: { backgroundColor: '#0ea5e9', padding: 15, borderRadius: 10, minWidth: 120, alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: 'bold' },
    disabledButton: { backgroundColor: '#a0aec0' },
    skipButton: { position: 'absolute', top: 50, right: 20, zIndex: 1 },
    skipText: { color: '#0ea5e9', fontSize: 16 },
    backButton: { position: 'absolute', top: 50, left: 20, zIndex: 2 },
    backButtonText: { fontSize: 24, color: '#0c4a6e' },
});


export default OnboardingScreen;