import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

const cattleBreeds = [
  {
    key: 'gir',
    name: 'Gir',
    type: 'Milch',
    location: 'Gujarat',
    characteristics: [
      'Grey color',
      'Long forehead',
      'Drooping ears',
      'Hump on back',
    ],
    milk: '15-20 liters/day',
    weight: '385-500 kg',
  },
  {
    key: 'redSindhi',
    name: 'Red Sindhi',
    type: 'Milch',
    location: 'Karachi and Hyderabad regions',
    characteristics: [
      'Red color',
      'Medium size',
      'Compact body',
      'Good heat tolerance',
    ],
    milk: '12-15 liters/day',
    weight: '350-400 kg',
  },
  {
    key: 'sahiwal',
    name: 'Sahiwal',
    type: 'Milch',
    location: 'Punjab',
    characteristics: [
      'Reddish dun color',
      'Loose skin',
      'Long body',
      'Excellent milk producer',
    ],
    milk: '20-25 liters/day',
    weight: '400-500 kg',
  },
];

const buffaloBreeds = [
  {
    key: 'murrah',
    name: 'Murrah',
    type: 'Dairy',
    location: 'Haryana',
    characteristics: [
      'Jet black color',
      'Curled horns',
      'Heavy body',
      'Highest milk yield',
    ],
    milk: '20-25 liters/day',
    weight: '500-800 kg',
  },
];

export default function BreedGuideScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState('cattle');
  const breeds = tab === 'cattle' ? cattleBreeds : buffaloBreeds;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>{'< ' + t('back')}</Text>
        </TouchableOpacity>
        <Icon name="book-open-variant" size={28} color="#38bdf8" style={{ marginRight: 8 }} />
        <Text style={styles.header}>{t('breedGuide')}</Text>
      </View>
      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, tab === 'cattle' && styles.tabActive]} onPress={() => setTab('cattle')}>
          <Icon name="cow" size={22} color={tab === 'cattle' ? '#0ea5e9' : '#64748b'} />
          <Text style={[styles.tabText, tab === 'cattle' && styles.tabTextActive]}>{t('cattle')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, tab === 'buffalo' && styles.tabActive]} onPress={() => setTab('buffalo')}>
          <Icon name="cow" size={22} color={tab === 'buffalo' ? '#0ea5e9' : '#64748b'} style={{ transform: [{ scaleX: -1 }] }} />
          <Text style={[styles.tabText, tab === 'buffalo' && styles.tabTextActive]}>{t('buffalo')}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.cardsRow}>
        {breeds.map(breed => (
          <View key={breed.key} style={styles.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Icon name="cow" size={22} color="#a21caf" style={{ marginRight: 4 }} />
              <Text style={styles.breedName}>{t(breed.name)}</Text>
            </View>
            <View style={styles.typeRow}>
              <Text style={styles.typeTag}>{t(breed.type)}</Text>
            </View>
            <View style={styles.locRow}>
              <Icon name="map-marker" size={16} color="#ef4444" style={{ marginRight: 2 }} />
              <Text style={styles.locText}>{t(breed.location)}</Text>
            </View>
            <Text style={styles.charLabel}>{t('characteristics')}:</Text>
            {breed.characteristics.map((c, i) => (
              <Text key={i} style={styles.charItem}>{t(c)}</Text>
            ))}
            <View style={styles.statsRow}>
              <View style={styles.statCol}>
                <Icon name="cup-water" size={18} color="#38bdf8" />
                <Text style={styles.statLabel}>{t('milkYield')}</Text>
                <Text style={styles.statValue}>{breed.milk}</Text>
              </View>
              <View style={styles.statCol}>
                <Icon name="weight-kilogram" size={18} color="#f59e42" />
                <Text style={styles.statLabel}>{t('weight')}</Text>
                <Text style={styles.statValue}>{breed.weight}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', paddingTop: 36, paddingBottom: 36 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 18, marginBottom: 12, marginLeft: 16 },
  backBtn: { marginRight: 8 },
  backText: { color: '#0ea5e9', fontSize: 16, fontWeight: '600' },
  header: { fontSize: 24, fontWeight: 'bold', color: '#0c4a6e', marginLeft: 4 },
  tabRow: { flexDirection: 'row', marginHorizontal: 8, marginBottom: 12 },
  tab: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 18, borderRadius: 8, backgroundColor: '#f1f5f9', marginRight: 8 },
  tabActive: { backgroundColor: '#e0f2fe', borderWidth: 1, borderColor: '#0ea5e9' },
  tabText: { marginLeft: 6, color: '#64748b', fontWeight: '600', fontSize: 15 },
  tabTextActive: { color: '#0ea5e9' },
  cardsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', marginHorizontal: 8, paddingBottom: 40 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, margin: 8, width: 320, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  breedName: { fontSize: 20, fontWeight: 'bold', color: '#0c4a6e' },
  typeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  typeTag: { backgroundColor: '#fee2e2', color: '#be123c', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2, fontWeight: 'bold', fontSize: 14, marginBottom: 2 },
  locRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  locText: { color: '#ef4444', fontSize: 15 },
  charLabel: { fontWeight: 'bold', color: '#0c4a6e', marginTop: 8, marginBottom: 2 },
  charItem: { backgroundColor: '#f1f5f9', borderRadius: 6, padding: 6, marginVertical: 2, color: '#334155' },
  statsRow: { flexDirection: 'row', marginTop: 10 },
  statCol: { flex: 1, alignItems: 'center' },
  statLabel: { color: '#64748b', fontSize: 13 },
  statValue: { fontWeight: 'bold', color: '#0c4a6e', fontSize: 16 },
});
