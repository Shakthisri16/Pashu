import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export default function SchemesScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSchemes = async () => {
    setLoading(true);
    let url = 'http://192.168.18.136:5001/api/schemes'; // Use your backend IP/port
    try {
      const res = await fetch(url);
      const data = await res.json();
      setSchemes(data.schemes || []);
    } catch (e) {
      setSchemes([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSchemes();
  }, [i18n.language]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Icon name="file-document-outline" size={22} color="#0ea5e9" style={{ marginRight: 8 }} />
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <Text style={styles.desc}>{item.description}</Text>
      {item.benefits && item.benefits.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('benefits')}:</Text>
          {item.benefits.map((b, i) => (
            <Text key={i} style={styles.bullet}>{'• ' + b}</Text>
          ))}
        </View>
      )}
      {item.eligibility && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('eligibility')}:</Text>
          <Text style={styles.bullet}>{item.eligibility}</Text>
        </View>
      )}
      {item.subsidy && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('subsidy')}:</Text>
          <Text style={styles.bullet}>{item.subsidy}</Text>
        </View>
      )}
      <TouchableOpacity style={styles.applyBtn} onPress={() => Linking.openURL(item.apply_link)}>
        <Text style={styles.applyText}>{t('applyNow')}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-left" size={24} color="#0ea5e9" />
        </TouchableOpacity>
        <Text style={styles.header}>{t('govtSchemes')}</Text>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#0ea5e9" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={schemes}
          renderItem={renderItem}
          keyExtractor={item => item._id}
          contentContainerStyle={{ paddingBottom: 40 }}
          ListEmptyComponent={<Text style={styles.empty}>{t('noSchemes')}</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', paddingTop: 36 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 8, marginLeft: 8 },
  backBtn: { marginRight: 8 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#0c4a6e', flex: 1 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, margin: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0c4a6e', flex: 1 },
  desc: { color: '#334155', marginBottom: 8 },
  section: { marginBottom: 6 },
  sectionTitle: { fontWeight: 'bold', color: '#0c4a6e', marginBottom: 2 },
  bullet: { color: '#475569', marginLeft: 8, marginBottom: 2 },
  applyBtn: { backgroundColor: '#0ea5e9', borderRadius: 8, paddingVertical: 10, alignItems: 'center', marginTop: 10 },
  applyText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 40, fontSize: 16 },
});
