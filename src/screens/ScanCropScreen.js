import React, { useRef, useState } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text, Dimensions, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import PerspectiveImageCropper from 'react-native-perspective-image-cropper';

const { width } = Dimensions.get('window');

export default function ScanCropScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { imageUri } = route.params || {};
  const cropperRef = useRef();
  const [processing, setProcessing] = useState(false);

  const handleConfirm = async () => {
    setProcessing(true);
    try {
      const cropped = await cropperRef.current.crop();
      navigation.navigate('ScanPreview', { imageUri: cropped.uri });
    } catch (e) {
      alert('Failed to crop image.');
    } finally {
      setProcessing(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const handleReset = () => {
    cropperRef.current.reset();
  };

  return (
    <View style={styles.container}>
      <View style={styles.cropperContainer}>
        <PerspectiveImageCropper
          ref={cropperRef}
          imageUri={imageUri}
          overlayColor="rgba(225,29,72,0.2)"
          handleColor="#e11d48"
          handleSize={32}
          borderColor="#e11d48"
          borderWidth={3}
          style={styles.cropper}
        />
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleCancel}>
          <Ionicons name="close" size={28} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleReset}>
          <Ionicons name="refresh" size={28} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleConfirm} disabled={processing}>
          {processing ? <ActivityIndicator color="#fff" /> : <Ionicons name="checkmark" size={28} color="#fff" />}
        </TouchableOpacity>
      </View>
      <Text style={styles.tip}>Adjust the corners to crop the animal precisely. Tap ✓ to confirm.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center' },
  cropperContainer: { width: width, height: width, marginTop: 32 },
  cropper: { width: width, height: width },
  actions: { flexDirection: 'row', marginTop: 32, gap: 32 },
  actionBtn: { backgroundColor: '#e11d48', padding: 16, borderRadius: 32, marginHorizontal: 16 },
  tip: { color: '#fff', marginTop: 32, fontSize: 16, opacity: 0.7, textAlign: 'center' },
});
