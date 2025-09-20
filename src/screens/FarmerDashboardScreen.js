import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const features = [
  { key: 'scan', label: 'Scan Animal', desc: 'AI breed recognition', icon: 'camera' },
  { key: 'farm', label: 'My Farm Data', desc: 'Track performance', icon: 'chart-bar' },
  { key: 'digitalid', label: 'Digital Certificates', desc: 'Vet certificates & QR', icon: 'certificate' },
  { key: 'findvet', label: 'Find Veterinarian', desc: 'Verified doctors', icon: 'account-search' },
  { key: 'breed', label: 'Breed Guide', desc: 'Learn about breeds', icon: 'book-open-variant' },
  { key: 'market', label: 'Certified Marketplace', desc: 'Certified livestock', icon: 'cart' },
  { key: 'schemes', label: 'Government Schemes', desc: 'Financial support', icon: 'bank' },
  { key: 'history', label: 'History', desc: '', icon: 'history' },
];

export default function FarmerDashboardScreen({ navigation, route }) {
  const { t, i18n } = useTranslation();
  const [profileVisible, setProfileVisible] = useState(false);
  const [notifVisible, setNotifVisible] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [selectedLang, setSelectedLang] = useState(i18n.language);
  const [backendUser, setBackendUser] = useState(null);
  const user = auth.currentUser;

  // Fetch username from backend
  useEffect(() => {
    const fetchUser = async () => {
      if (!user) return;
      try {
        const res = await fetch(`http://192.168.18.136:5001/api/get-user?firebase_uid=${user.uid}&role=${route?.params?.role}`);
        if (res.ok) {
          const data = await res.json();
          setBackendUser(data.user);
        }
      } catch (e) {}
    };
    fetchUser();
  }, [user, route?.params?.role]);

  const LANGS = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
  ];

  const changeLang = async (code) => {
    setSelectedLang(code);
    setLangDropdown(false);
    await i18n.changeLanguage(code);
    await AsyncStorage.setItem('app_lang', code);
  };

  const handleFeaturePress = (key) => {
    if (key === 'scan') {
      navigation.navigate('ScanCamera');
    } else if (key === 'schemes') {
      navigation.navigate('Schemes');
    } else if (key === 'breed') {
      navigation.navigate('BreedGuide');
    } else {
      Alert.alert('Navigate', `Go to ${key}`);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setProfileVisible(false);
    navigation.replace('Auth', { role: route?.params?.role });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Pashu Sahayak</Text>
        <View style={styles.headerRight}>
          {/* Language Dropdown */}
          <View style={{ marginRight: 16 }}>
            <TouchableOpacity style={styles.langBtn} onPress={() => setLangDropdown((v) => !v)}>
              <Text style={styles.langText}>{LANGS.find(l => l.code === selectedLang)?.label || 'English'}</Text>
              <Icon name={langDropdown ? 'chevron-up' : 'chevron-down'} size={20} color="#0ea5e9" />
            </TouchableOpacity>
            {langDropdown && (
              <View style={styles.langDropdown}>
                {LANGS.map(l => (
                  <TouchableOpacity key={l.code} style={styles.langOption} onPress={() => changeLang(l.code)}>
                    <Text style={[styles.langText, selectedLang === l.code && { fontWeight: 'bold', color: '#0ea5e9' }]}>{l.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
          <TouchableOpacity onPress={() => setNotifVisible(true)} style={styles.iconBtn}>
            <Icon name="bell-outline" size={26} color="#0ea5e9" />
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Alert.alert('Voice Navigation', 'Voice navigation coming soon!')} style={styles.iconBtn}>
            <Icon name="microphone-outline" size={26} color="#0ea5e9" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProfileVisible(true)} style={styles.iconBtn}>
            <Icon name="account-circle-outline" size={26} color="#0ea5e9" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Modal */}
      <Modal visible={profileVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Profile</Text>
            <Text style={styles.profileLabel}>Username:</Text>
            <Text style={styles.profileValue}>{backendUser?.name || user?.displayName || user?.email?.split('@')[0]}</Text>
            <Text style={styles.profileLabel}>Email:</Text>
            <Text style={styles.profileValue}>{user?.email}</Text>
            <TouchableOpacity style={styles.btn} onPress={handleLogout}>
              <Text style={styles.btnText}>Logout</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, { backgroundColor: '#e2e8f0' }]} onPress={() => setProfileVisible(false)}>
              <Text style={[styles.btnText, { color: '#0ea5e9' }]}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Feature Grid */}
      <FlatList
        data={features}
        numColumns={2}
        keyExtractor={item => item.key}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handleFeaturePress(item.key)}>
            <Icon name={item.icon} size={36} color="#0ea5e9" style={{ marginBottom: 8 }} />
            <Text style={styles.cardTitle}>{t(item.label)}</Text>
            <Text style={styles.cardDesc}>{item.desc ? t(item.desc) : ''}</Text>
          </TouchableOpacity>
        )}
      />
  </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#fff' },
  logo: { fontSize: 22, fontWeight: 'bold', color: '#0ea5e9', marginRight: 16 },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { marginLeft: 4, position: 'relative' },
  notifDot: { position: 'absolute', top: 2, right: 2, width: 10, height: 10, borderRadius: 5, backgroundColor: '#ef4444' },
  langBtn: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: '#f1f5f9' },
  langText: { color: '#0ea5e9', fontWeight: '600', fontSize: 15, marginRight: 4 },
  langDropdown: { position: 'absolute', top: 38, left: 0, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', zIndex: 100, width: 120, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  langOption: { padding: 10 },
  grid: { padding: 16 },
  card: { flex: 1, backgroundColor: '#fff', borderRadius: 12, margin: 8, padding: 20, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2, minWidth: 150 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#0c4a6e', marginBottom: 4 },
  cardDesc: { fontSize: 13, color: '#475569', textAlign: 'center' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.15)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { backgroundColor: '#fff', borderRadius: 14, padding: 24, width: 320, alignItems: 'center', elevation: 4 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#0ea5e9', marginBottom: 12 },
  profileLabel: { fontSize: 14, color: '#64748b', marginTop: 8 },
  profileValue: { fontSize: 16, color: '#0c4a6e', fontWeight: '600', marginBottom: 4 },
  btn: { backgroundColor: '#0ea5e9', padding: 10, borderRadius: 8, alignItems: 'center', marginTop: 16, width: 120 },
  btnText: { color: '#fff', fontWeight: 'bold' },
});
