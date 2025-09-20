import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
];

const appointments = [
  { id: '1', name: 'Ram Kumar', desc: 'Holstein Friesian Health Check', time: '2:00 PM Today' },
  { id: '2', name: 'Priya Sharma', desc: 'Buffalo Vaccination Query', time: '4:30 PM Today' },
];

const certRequests = [
  { id: '1', animal: 'Murrah Buffalo #MB001', owner: 'Rajesh Patel', location: 'Gujarat', status: 'Pending Review' },
  { id: '2', animal: 'Gir Cow #GC002', owner: 'Sunita Devi', location: 'Rajasthan', status: 'Approved' },
];

export default function DoctorDashboardScreen() {
  const navigation = useNavigation();
  const { t, i18n } = useTranslation();
  const [profileVisible, setProfileVisible] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [selectedLang, setSelectedLang] = useState(i18n.language);
  const user = auth.currentUser;
  const [backendUser, setBackendUser] = useState(null);

  useEffect(() => {
    setSelectedLang(i18n.language);
  }, [i18n.language]);

  useEffect(() => {
    const fetchUser = async () => {
      if (!user) return;
      try {
        const res = await fetch(`http://192.168.18.136:5001/api/get-user?firebase_uid=${user.uid}&role=doctor`);
        if (res.ok) {
          const data = await res.json();
          setBackendUser(data.user);
        }
      } catch (e) {}
    };
    fetchUser();
  }, [user]);

  const changeLang = async (code) => {
    setSelectedLang(code);
    setLangDropdown(false);
    await i18n.changeLanguage(code);
    await AsyncStorage.setItem('app_lang', code);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setProfileVisible(false);
    navigation.replace('Auth', { role: 'doctor' });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fafaf7' }}>
      {/* Top Bar */}
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.logo} numberOfLines={2} adjustsFontSizeToFit>
            Veterinary{"\n"}Professional Dashboard
          </Text>
        </View>
        <View style={styles.headerRightCompact}>
          <View style={{ marginRight: 4 }}>
            <TouchableOpacity style={styles.langBtnCompact} onPress={() => setLangDropdown((v) => !v)}>
              <Text style={styles.langText}>{LANGS.find(l => l.code === selectedLang)?.label || 'English'}</Text>
              <Ionicons name={langDropdown ? 'chevron-up' : 'chevron-down'} size={16} color="#0ea5e9" />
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
            <MaterialCommunityIcons name="microphone" size={18} color="#0ea5e9" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProfileVisible(true)} style={styles.iconBtnCompact}>
            <MaterialCommunityIcons name="account-circle" size={18} color="#0ea5e9" />
          </TouchableOpacity>
        </View>
      </View>
      {/* Main Content */}
      <View style={styles.row}>
        {/* Video Consultation */}
        <View style={styles.col}>
          <Text style={styles.sectionTitle}>{t('videoConsultation') || 'Video Consultation'}</Text>
          <TouchableOpacity style={styles.videoBtn}>
            <MaterialCommunityIcons name="video" size={22} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.videoBtnText}>{t('startVideoConference') || 'Start Video Conference'}</Text>
          </TouchableOpacity>
          <View style={styles.appointmentsBox}>
            <Text style={styles.subTitle}>{t('upcomingAppointments') || 'Upcoming Appointments'}</Text>
            {appointments.map(a => (
              <View key={a.id} style={styles.appointmentItem}>
                <Text style={styles.appointmentName}><Text style={{ fontWeight: 'bold' }}>{a.name}</Text> - {a.desc}</Text>
                <Text style={styles.appointmentTime}>{a.time}</Text>
              </View>
            ))}
          </View>
        </View>
        {/* Breed Certification */}
        <View style={styles.col}>
          <Text style={styles.sectionTitle}>{t('breedCertification') || 'Breed Certification'}</Text>
          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <TouchableOpacity style={styles.pendingBtn}>
              <MaterialCommunityIcons name="clipboard-list" size={18} color="#fff" style={{ marginRight: 6 }} />
              <Text style={styles.pendingBtnText}>{t('pendingBreedApprovals') || 'Pending Breed Approvals'}</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.issueBtn}>
              <MaterialCommunityIcons name="certificate" size={18} color="#fff" style={{ marginRight: 6 }} />
              <Text style={styles.issueBtnText}>{t('issueBreedCertificate') || 'Issue Breed Certificate'}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.reviewBtn}>
            <MaterialCommunityIcons name="file-document-outline" size={18} color="#0ea5e9" style={{ marginRight: 6 }} />
            <Text style={styles.reviewBtnText}>{t('reviewDocumentation') || 'Review Documentation'}</Text>
          </TouchableOpacity>
          <View style={styles.certBox}>
            <Text style={styles.subTitle}>{t('recentCertificationRequests') || 'Recent Certification Requests'}</Text>
            {certRequests.map(r => (
              <View key={r.id} style={styles.certItem}>
                <Text style={styles.certAnimal}><Text style={{ fontWeight: 'bold' }}>{r.animal}</Text></Text>
                <Text style={styles.certOwner}>Owner: {r.owner} | Location: {r.location}</Text>
                <View style={[styles.statusTag, r.status === 'Approved' ? styles.statusApproved : styles.statusPending]}>
                  <Text style={r.status === 'Approved' ? styles.statusApprovedText : styles.statusPendingText}>{t(r.status === 'Approved' ? 'approved' : 'pendingReview') || r.status}</Text>
                </View>
              </View>
            ))}
          </View>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  logo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
    lineHeight: 18,
  },
  headerRightCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 4,
  },
  langBtnCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  iconBtnCompact: {
    marginHorizontal: 1,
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
  row: {
    flex: 1,
    flexDirection: 'column',
    padding: 8,
    gap: 8,
  },
  col: {
    flex: 0,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1e293b',
  },
  videoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#168087',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignSelf: 'center',
    marginBottom: 10,
  },
  videoBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  appointmentsBox: {
    backgroundColor: '#e8f0fe',
    borderRadius: 8,
    padding: 8,
    marginTop: 6,
  },
  subTitle: {
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 6,
    fontSize: 13,
  },
  appointmentItem: {
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#d1d5db',
    paddingBottom: 4,
  },
  appointmentName: {
    color: '#222',
    fontSize: 13,
  },
  appointmentTime: {
    color: '#888',
    fontSize: 11,
    marginTop: 2,
  },
  pendingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#b91c1c',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginRight: 4,
  },
  pendingBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 11,
  },
  badge: {
    backgroundColor: '#991b1b',
    borderRadius: 10,
    marginLeft: 4,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 10,
  },
  issueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#168087',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  issueBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 11,
  },
  reviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  reviewBtnText: {
    color: '#168087',
    fontWeight: 'bold',
    fontSize: 11,
  },
  certBox: {
    backgroundColor: '#fdf6e3',
    borderRadius: 8,
    padding: 8,
    marginTop: 6,
  },
  certItem: {
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3e8d2',
    paddingBottom: 4,
  },
  certAnimal: {
    color: '#222',
    fontSize: 13,
  },
  certOwner: {
    color: '#888',
    fontSize: 11,
    marginTop: 2,
  },
  statusTag: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  statusPending: {
    backgroundColor: '#f3e8d2',
  },
  statusApproved: {
    backgroundColor: '#d1fae5',
  },
  statusPendingText: {
    color: '#b45309',
    fontWeight: 'bold',
    fontSize: 11,
  },
  statusApprovedText: {
    color: '#059669',
    fontWeight: 'bold',
    fontSize: 11,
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
    padding: 18,
    width: 260,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2e7d32',
  },
  profileLabel: {
    color: '#888',
    fontSize: 12,
    marginTop: 6,
  },
  profileValue: {
    color: '#222',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  btn: {
    backgroundColor: '#0ea5e9',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 4,
    width: 120,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
});
