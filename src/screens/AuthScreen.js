// mobile/src/screens/AuthScreen.js
import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, confirmPasswordReset } from 'firebase/auth';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const BACKEND_BASE_URL = 'http://192.168.18.136:5001'; // Your actual LAN IP

export default function AuthScreen({ route, navigation }) {
    const { role } = route.params; // Get the role from navigation
    const { t } = useTranslation();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Hybrid: Sync user to backend after Firebase signup/login
    const syncUserToBackend = async (user) => {
        try {
            const res = await axios.post(`${BACKEND_BASE_URL}/api/sync-user`, {
                firebase_uid: user.uid,
                name: username || user.displayName || '',
                email: user.email || '',
                role: role,
            });
            Alert.alert('Backend', 'User synced to backend: ' + JSON.stringify(res.data));
        } catch (e) {
            Alert.alert('Backend error', e?.response?.data?.message || e.message);
        }
    };
    
    const loginEmail = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            // Navigate immediately for fast UX
            if (role === 'farmer' || role === 'flw' || role === 'FLW') {
                navigation.replace('FarmerDashboard', { role });
            } else if (role === 'buyer') {
                navigation.replace('BuyerDashboard', { role });
            } else if (role === 'doctor') {
                navigation.replace('DoctorDashboard', { role });
            } else {
                // Add navigation for other roles if needed
            }
            // Sync to backend in background
            syncUserToBackend(userCredential.user);
            Alert.alert(t('login'), t('login') + ' successful!');
        } catch (e) {
            Alert.alert(t('error'), e.message);
        }
    };

    const signupEmail = async () => {
        if (!username) {
            Alert.alert(t('error'), 'Please enter a username.');
            return;
        }
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // Navigate immediately for fast UX
            if (role === 'farmer' || role === 'flw' || role === 'FLW') {
                navigation.replace('FarmerDashboard', { role });
            } else if (role === 'buyer') {
                navigation.replace('BuyerDashboard', { role });
            } else if (role === 'doctor') {
                navigation.replace('DoctorDashboard', { role });
            } else {
                // Add navigation for other roles if needed
            }
            // Sync to backend in background
            syncUserToBackend(userCredential.user);
            Alert.alert(t('signup'), t('signup') + ' successful!');
        } catch (e) {
            Alert.alert(t('error'), e.message);
        }
    };

    const [showForgot, setShowForgot] = useState(false);
    const [resetEmail, setResetEmail] = useState('');
    const [resetCode, setResetCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showResetPassword, setShowResetPassword] = useState(false);

    // Show forgot password screen
    const forgotPassword = () => {
        setShowForgot(true);
        setResetEmail(email);
    };

    // Send reset email
    const handleSendReset = async () => {
        if (!resetEmail) {
            Alert.alert(t('enterEmailToReset'));
            return;
        }
        try {
            await sendPasswordResetEmail(auth, resetEmail);
            Alert.alert(t('resetEmailSent'));
            setShowResetPassword(true);
        } catch (e) {
            Alert.alert(t('error'), e.message);
        }
    };

    // Confirm new password (handled via Firebase email link, not in-app)
    // For security, Firebase requires the user to click the link in their email to reset password.
    // So we just show a message after sending the email.


    if (showForgot) {
        return (
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <TouchableOpacity onPress={() => { setShowForgot(false); setShowResetPassword(false); }} style={styles.backButton}>
                        <Text style={styles.backButtonText}>←</Text>
                    </TouchableOpacity>
                    <Text style={styles.title}>{t('forgotPassword')}</Text>
                    <View style={styles.card}>
                        <Text style={styles.label}>{t('email')}</Text>
                        <TextInput value={resetEmail} onChangeText={setResetEmail} style={styles.input} autoCapitalize="none" />
                        {!showResetPassword && (
                            <TouchableOpacity style={styles.btn} onPress={handleSendReset}>
                                <Text style={styles.btnText}>{t('sendResetEmail')}</Text>
                            </TouchableOpacity>
                        )}
                        {showResetPassword && (
                            <Text style={{ color: '#0ea5e9', marginTop: 20, textAlign: 'center' }}>{t('resetEmailSent')}</Text>
                        )}
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <TouchableOpacity onPress={() => navigation.replace('RoleSelection')} style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>{t('loginSignup')}</Text>
                <Text style={{ textAlign: 'center', color: '#0ea5e9', fontWeight: 'bold', marginBottom: 8 }}>{'Role: ' + (role || '')}</Text>
                <View style={styles.card}>
                    <Text style={styles.label}>{'Username'}</Text>
                    <TextInput value={username} onChangeText={setUsername} style={styles.input} autoCapitalize="none" />
                    <Text style={styles.label}>{t('email')}</Text>
                    <TextInput value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
                    <Text style={styles.label}>{t('password')}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            style={[styles.input, { flex: 1, marginBottom: 0 }]}
                            secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)} style={{ marginLeft: 8 }}>
                            <Text style={{ fontSize: 18 }}>
                                {showPassword ? '🙈' : '👁️'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={forgotPassword} style={{ alignSelf: 'flex-end', marginBottom: 10 }}>
                        <Text style={{ color: '#0ea5e9', fontSize: 14 }}>{t('forgotPasswordQ')}</Text>
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                        <TouchableOpacity style={[styles.btn, { flex: 1 }]} onPress={loginEmail}><Text style={styles.btnText}>{t('login')}</Text></TouchableOpacity>
                        <TouchableOpacity style={[styles.btn, { flex: 1 }]} onPress={signupEmail}><Text style={styles.btnText}>{t('signup')}</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

// Styles are similar, refined for the new layout
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    scrollContent: { padding: 16 },
    title: { fontSize: 24, fontWeight: '700', textAlign: 'center', marginVertical: 12, color: '#1e293b' },
    card: { backgroundColor: '#fff', borderRadius: 10, padding: 16, marginVertical: 10, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 1 },
    label: { fontSize: 14, marginBottom: 6, color: '#475569' },
    input: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8, padding: 12, marginBottom: 10 },
    btn: { backgroundColor: '#0ea5e9', padding: 12, borderRadius: 8, alignItems: 'center', marginVertical: 6 },
    btnText: { color: '#fff', fontWeight: '600' },
    // google: { backgroundColor: '#ef4444' },
    backButton: { position: 'absolute', top: 10, left: 10, zIndex: 10, padding: 10 },
    backButtonText: { fontSize: 24, color: '#1e293b' },
});

