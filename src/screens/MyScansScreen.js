import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


export default function MyScansScreen({ route }) {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    fetchScans();
  }, [route?.params?.refresh]);

  const fetchScans = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual user id
      const response = await fetch('http://localhost:5000/api/scans/history?user_id=demo_user');
      const data = await response.json();
      if (response.ok) {
        setScans(data.scans || []);
      } else {
        setScans([]);
      }
    } catch (e) {
      setScans([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.scanItem}>
      <Image source={{ uri: item.image_url }} style={styles.scanImage} />
      <Text style={styles.scanDate}>{new Date(item.timestamp).toLocaleString()}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>My Scans</Text>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#e11d48" style={{ marginTop: 40 }} />
      ) : scans.length === 0 ? (
        <Text style={styles.empty}>No scans found.</Text>
      ) : (
        <FlatList
          data={scans}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 48, paddingBottom: 16, backgroundColor: '#e11d48' },
  backBtn: { marginLeft: 16, marginRight: 16 },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  scanItem: { backgroundColor: '#18181b', borderRadius: 12, marginBottom: 16, padding: 12, alignItems: 'center' },
  scanImage: { width: 220, height: 180, borderRadius: 10, borderWidth: 2, borderColor: '#e11d48' },
  scanDate: { color: '#fff', marginTop: 8, fontSize: 14, opacity: 0.7 },
  empty: { color: '#fff', textAlign: 'center', marginTop: 40, fontSize: 18, opacity: 0.7 },
});
