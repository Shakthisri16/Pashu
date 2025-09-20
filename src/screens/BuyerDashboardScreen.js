import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { SafeAreaView } from 'react-native-safe-area-context';

const animalsData = [
  {
    id: '1',
    breed: 'Gir',
    type: 'Cow',
    age: 3,
    gender: 'Female',
    price: 85000,
    location: 'Rajkot, Gujarat',
    litersPerDay: 18,
    owner: 'Ramesh Patel',
    phone: '+91 98765 43210',
    healthCertificate: true,
  },
  {
    id: '2',
    breed: 'Murrah',
    type: 'Buffalo',
    age: 4,
    gender: 'Female',
    price: 95000,
    location: 'Hisar, Haryana',
    litersPerDay: 22,
    owner: 'Suresh Kumar',
    phone: '+91 98765 43211',
    healthCertificate: true,
  },
  // ...more data
];

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
];

const BuyerDashboardScreen = () => {
  const navigation = useNavigation();
  const { t, i18n } = useTranslation();
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState(animalsData);
  const [profileVisible, setProfileVisible] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [selectedLang, setSelectedLang] = useState(i18n.language);
  const user = auth.currentUser;
  const [backendUser, setBackendUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!user) return;
      try {
        const res = await fetch(`http://192.168.18.136:5001/api/get-user?firebase_uid=${user.uid}&role=buyer`);
        if (res.ok) {
          const data = await res.json();
          setBackendUser(data.user);
        }
      } catch (e) {}
    };
    fetchUser();
  }, [user]);

  useEffect(() => {
    setSelectedLang(i18n.language);
  }, [i18n.language]);

  const changeLang = async (code) => {
    setSelectedLang(code);
    setLangDropdown(false);
    await i18n.changeLanguage(code);
    await AsyncStorage.setItem('app_lang', code);
  };

  const handleSearch = (text) => {
    setSearch(text);
    setFiltered(
      animalsData.filter((item) =>
        item.breed.toLowerCase().includes(text.toLowerCase())
      )
    );
  };

  const handleLogout = async () => {
    await signOut(auth);
    setProfileVisible(false);
    navigation.replace('Auth', { role: 'buyer' });
  };

  const renderAnimal = ({ item }) => {
    // Choose icon based on breed/type
    let icon = null;
    if (item.type?.toLowerCase() === 'buffalo' || item.breed.toLowerCase().includes('murrah')) {
      icon = <MaterialCommunityIcons name="cow" size={28} color="#7a5c2e" style={{ marginRight: 8 }} />;
    } else if (item.type?.toLowerCase() === 'cow' || item.breed.toLowerCase().includes('gir')) {
      icon = <MaterialCommunityIcons name="cow" size={28} color="#7a5c2e" style={{ marginRight: 8 }} />;
    }
    return (
      <View style={styles.card}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {icon}
          <Text style={styles.breed}>{item.breed} {t(item.type?.toLowerCase() === 'buffalo' ? 'buffalo' : 'cow')}</Text>
        </View>
        <Text style={styles.details}>{item.age} {t('years')} • {t(item.gender?.toLowerCase() || 'female')}</Text>
        <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
        <Text style={styles.details}>📍 {item.location}</Text>
        <Text style={styles.details}>🥛 {item.litersPerDay} {t('litersPerDay')}</Text>
        <Text style={styles.details}>👤 {item.owner}</Text>
        <Text style={styles.details}>📞 {item.phone}</Text>
        <View style={styles.certBox}>
          <Ionicons name="medal-outline" size={18} color="#2e7d32" />
          <Text style={styles.certText}>{t('healthCertificate')}</Text>
        </View>
        <TouchableOpacity style={styles.callBtn} onPress={() => {/* call logic */}}>
          <Ionicons name="call" size={20} color="#fff" />
          <Text style={{ color: '#fff', marginLeft: 8 }}>{t('call')}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fafaf7' }}>
      {/* Top Bar */}
      <View style={styles.header}>
        <Text style={styles.logo}>Pashu Sahayak</Text>
        <View style={styles.headerRightCompact}>
          {/* Language Dropdown */}
          <View style={{ marginRight: 6 }}>
            <TouchableOpacity style={styles.langBtnCompact} onPress={() => setLangDropdown((v) => !v)}>
              <Text style={styles.langText}>{LANGS.find(l => l.code === selectedLang)?.label || 'English'}</Text>
              <Ionicons name={langDropdown ? 'chevron-up' : 'chevron-down'} size={18} color="#0ea5e9" />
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
          <TouchableOpacity onPress={() => Alert.alert('Voice Navigation', 'Voice navigation coming soon!')} style={styles.iconBtnCompact}>
            <MaterialCommunityIcons name="microphone" size={22} color="#0ea5e9" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProfileVisible(true)} style={styles.iconBtnCompact}>
            <MaterialCommunityIcons name="account-circle" size={22} color="#0ea5e9" />
          </TouchableOpacity>
        </View>
      </View>
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#aaa" style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Search breeds..."
          value={search}
          onChangeText={handleSearch}
          style={{ flex: 1 }}
        />
      </View>
      {/* Animal List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderAnimal}
        contentContainerStyle={{ padding: 16 }}
      />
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  headerRightCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  langBtnCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  iconBtnCompact: {
    marginHorizontal: 2,
    padding: 2,
  },
  langText: {
    color: '#0ea5e9',
    fontWeight: 'bold',
    marginRight: 4,
  },
  langDropdown: {
    position: 'absolute',
    top: 36,
    left: 0,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    zIndex: 10,
    width: 120,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  langOption: {
    padding: 10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  breed: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7a5c2e',
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#217a5c',
    marginVertical: 4,
  },
  details: {
    color: '#555',
    marginVertical: 1,
  },
  certBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    borderRadius: 6,
    padding: 6,
    marginTop: 8,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  certText: {
    color: '#2e7d32',
    marginLeft: 6,
    fontWeight: 'bold',
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#217a5c',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 24,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: 300,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2e7d32',
  },
  profileLabel: {
    color: '#888',
    fontSize: 14,
    marginTop: 8,
  },
  profileValue: {
    color: '#222',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  btn: {
    backgroundColor: '#0ea5e9',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 6,
    width: 180,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default BuyerDashboardScreen;