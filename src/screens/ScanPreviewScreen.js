import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function ScanPreviewScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { imageUri } = route.params || {};
  const [uploading, setUploading] = React.useState(false);

  const handleUpload = async () => {
    setUploading(true);
    try {
      let formData = new FormData();
      formData.append('image', {
        uri: imageUri,
        name: 'scan.jpg',
        type: 'image/jpeg',
      });
      // TODO: Replace with actual user id
      formData.append('user_id', 'demo_user');
      const response = await fetch('http://localhost:5000/api/scan/process-image', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      const data = await response.json();
      if (response.ok) {
        Alert.alert('Scan Uploaded', 'Your scan has been processed.');
        // Ensure MyScans refreshes by navigating with a param
        navigation.navigate('MyScans', { refresh: Date.now() });
      } else {
        Alert.alert('Upload Failed', data.message || 'Please try again.');
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to upload scan.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUri }} style={styles.image} resizeMode="contain" />
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleUpload} disabled={uploading}>
          {uploading ? <ActivityIndicator color="#fff" /> : <Ionicons name="cloud-upload" size={28} color="#fff" />}
        </TouchableOpacity>
      </View>
      <Text style={styles.tip}>Tip: Make sure the animal is inside the red box for best results.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  image: { width: '90%', height: '60%', marginTop: 40, borderRadius: 16, borderWidth: 2, borderColor: '#e11d48' },
  actions: { flexDirection: 'row', marginTop: 32, gap: 32 },
  actionBtn: { backgroundColor: '#e11d48', padding: 16, borderRadius: 32, marginHorizontal: 16 },
  tip: { color: '#fff', marginTop: 32, fontSize: 16, opacity: 0.7, textAlign: 'center' },
});
