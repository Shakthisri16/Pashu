import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

const CATEGORY_LABELS = {
  policy: 'policy',
  disease: 'disease',
  market: 'market',
  weather: 'weather',
};

const PRIORITY_COLORS = {
  high: '#ef4444',
  medium: '#f59e42',
  low: '#22c55e',
};

export default function NewsHubScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [categoryDropdown, setCategoryDropdown] = useState(false);
  const [priorityDropdown, setPriorityDropdown] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    let url = 'http://192.168.18.136:5001/api/news'; // Use your computer's IP and backend port
    const params = [];
    if (category) params.push(`category=${category}`);
    if (priority) params.push(`priority=${priority}`);
    params.push(`lang=${i18n.language}`);
    if (params.length) url += '?' + params.join('&');
    try {
      const res = await fetch(url);
      const data = await res.json();
      setNews(data.news || []);
    } catch (e) {
      setNews([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, [category, priority, i18n.language]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNews();
    setRefreshing(false);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Icon name="newspaper-variant-outline" size={22} color="#0ea5e9" style={{ marginRight: 8 }} />
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <Text style={styles.desc}>{item.description}</Text>
      <View style={styles.metaRow}>
        <Text style={[styles.category, { backgroundColor: '#e0f2fe' }]}>{t(CATEGORY_LABELS[item.category] || item.category)}</Text>
        <Text style={[styles.priority, { backgroundColor: PRIORITY_COLORS[item.priority] || '#f1f5f9' }]}>{t(item.priority)}</Text>
        <Text style={styles.date}>{item.publishedAt?.slice(0, 16)}</Text>
      </View>
      {item.source && (
        <Text style={styles.source}>
          <Text style={{ color: '#64748b' }}>{t('source')}: </Text>
          <Text style={{ color: '#0ea5e9' }} onPress={() => item.source_link && navigation.navigate('WebViewScreen', { url: item.source_link })}>
            {item.source}
          </Text>
        </Text>
      )}
      <TouchableOpacity onPress={() => item.link && navigation.navigate('WebViewScreen', { url: item.link })}>
        <Text style={styles.link}>{t('readMore')}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-left" size={24} color="#0ea5e9" />
        </TouchableOpacity>
        <Text style={styles.header}>{t('newsHub')}</Text>
        <TouchableOpacity style={styles.bellBtn}>
          <Icon name="bell-outline" size={26} color="#ef4444" />
        </TouchableOpacity>
      </View>
      <View style={styles.filterRow}>
        <View style={{ flex: 1, marginRight: 8 }}>
          <TouchableOpacity style={styles.dropdownBtn} onPress={() => setCategoryDropdown(v => !v)}>
            <Text style={styles.dropdownText}>{category ? t(CATEGORY_LABELS[category]) : t('allCategories')}</Text>
            <Icon name={categoryDropdown ? 'chevron-up' : 'chevron-down'} size={18} color="#0ea5e9" />
          </TouchableOpacity>
          {categoryDropdown && (
            <View style={styles.dropdownMenu}>
              <TouchableOpacity style={styles.dropdownItem} onPress={() => { setCategory(''); setCategoryDropdown(false); }}>
                <Text style={styles.dropdownText}>{t('allCategories')}</Text>
              </TouchableOpacity>
              {Object.keys(CATEGORY_LABELS).map(item => (
                <TouchableOpacity key={item} style={styles.dropdownItem} onPress={() => { setCategory(item); setCategoryDropdown(false); }}>
                  <Text style={styles.dropdownText}>{t(CATEGORY_LABELS[item])}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
        <View style={{ flex: 1 }}>
          <TouchableOpacity style={styles.dropdownBtn} onPress={() => setPriorityDropdown(v => !v)}>
            <Text style={styles.dropdownText}>{priority ? t(priority) : t('allPriority')}</Text>
            <Icon name={priorityDropdown ? 'chevron-up' : 'chevron-down'} size={18} color="#0ea5e9" />
          </TouchableOpacity>
          {priorityDropdown && (
            <View style={styles.dropdownMenu}>
              <TouchableOpacity style={styles.dropdownItem} onPress={() => { setPriority(''); setPriorityDropdown(false); }}>
                <Text style={styles.dropdownText}>{t('allPriority')}</Text>
              </TouchableOpacity>
              {['high', 'medium', 'low'].map(item => (
                <TouchableOpacity key={item} style={styles.dropdownItem} onPress={() => { setPriority(item); setPriorityDropdown(false); }}>
                  <Text style={styles.dropdownText}>{t(item)}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#0ea5e9" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={news}
          renderItem={renderItem}
          keyExtractor={item => item._id}
          refreshing={refreshing}
          onRefresh={onRefresh}
          contentContainerStyle={{ paddingBottom: 40 }}
          ListEmptyComponent={<Text style={styles.empty}>{t('noNews')}</Text>}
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
  bellBtn: { marginLeft: 8 },
  filterRow: { flexDirection: 'row', marginHorizontal: 8, marginBottom: 8 },
  dropdownBtn: { backgroundColor: '#f1f5f9', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dropdownText: { color: '#64748b', fontWeight: '600', fontSize: 15 },
  dropdownMenu: { backgroundColor: '#fff', borderRadius: 8, marginTop: 4, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, elevation: 2 },
  dropdownItem: { paddingHorizontal: 12, paddingVertical: 10 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, margin: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0c4a6e', flex: 1 },
  desc: { color: '#334155', marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  category: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2, fontWeight: 'bold', fontSize: 13, marginRight: 8 },
  priority: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2, fontWeight: 'bold', fontSize: 13, marginRight: 8, color: '#fff' },
  date: { color: '#64748b', fontSize: 12 },
  source: { marginTop: 4, marginBottom: 8, fontSize: 14, color: '#334155' },
  link: { color: '#0ea5e9', fontWeight: 'bold', marginTop: 6 },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 40, fontSize: 16 },
});
