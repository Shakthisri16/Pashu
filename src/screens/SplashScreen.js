// mobile/src/screens/SplashScreen.js
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import * as Animatable from 'react-native-animatable';

export default function SplashScreen({ navigation }) {
    const fadeAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const timer = setTimeout(() => {
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 1200,
                useNativeDriver: true,
            }).start(() => {
                navigation.replace('Language');
            });
        }, 4000); // 4 seconds for smoothness
        return () => clearTimeout(timer);
    }, [navigation, fadeAnim]);

    return (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}> 
            <Animatable.Image
                animation="pulse"
                easing="ease-out"
                iterationCount="infinite"
                style={styles.logo}
                source={require('../../assets/logo.png')} // MAKE SURE YOU HAVE THIS LOGO
            />
            <Animatable.Text animation="fadeInUp" delay={500} style={styles.title}>
                PashuSahayak
            </Animatable.Text>
            <Animatable.Text animation="fadeInUp" delay={1000} style={styles.subtitle}>
                Your Digital Assistant for Livestock!
            </Animatable.Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0c4a6e', // A darker, professional blue
    },
    logo: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    title: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#e0f2fe',
        fontSize: 16,
        marginTop: 8,
    },
});


