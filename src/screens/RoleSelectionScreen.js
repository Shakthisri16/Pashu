// mobile/src/screens/RoleSelectionScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import * as Animatable from 'react-native-animatable';

const RoleSelectionScreen = ({ navigation }) => {
    const { t } = useTranslation();

    const roles = [
        { key: 'farmer', label: t('farmer') },
        { key: 'doctor', label: t('doctor') },
        { key: 'buyer', label: t('buyer') },
    ];

    const selectRole = (role) => {
        navigation.replace('Auth', { role });
    };
    
    const goBack = () => {
        navigation.replace('Onboarding');
    };

    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity onPress={goBack} style={styles.backButton}>
                <Text style={styles.backButtonText}>←</Text>
            </TouchableOpacity>
            <Animatable.Text animation="fadeInDown" style={styles.title}>{t('selectRole')}</Animatable.Text>
            <View>
                {roles.map((role, index) => (
                    <Animatable.View key={role.key} animation="fadeInUp" delay={index * 100}>
                        <TouchableOpacity style={styles.roleButton} onPress={() => selectRole(role.key)}>
                            <Text style={styles.roleText}>{role.label}</Text>
                        </TouchableOpacity>
                    </Animatable.View>
                ))}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f9ff' },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 40, color: '#0c4a6e' },
    roleButton: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginVertical: 10, width: 300, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    roleText: { fontSize: 18, fontWeight: '600', color: '#0369a1' },
    backButton: { position: 'absolute', top: 60, left: 20, zIndex: 10 },
    backButtonText: { fontSize: 24, color: '#0c4a6e' },
});

export default RoleSelectionScreen;