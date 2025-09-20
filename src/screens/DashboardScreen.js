import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

export default function DashboardScreen({ navigation }) {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Dashboard (Placeholder)</Text>
			<TouchableOpacity style={styles.btn} onPress={async () => { await signOut(auth); navigation.replace('Auth'); }}>
				<Text style={styles.btnText}>Logout</Text>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
	btn: { padding: 14, backgroundColor: '#0ea5e9', borderRadius: 8, marginTop: 8, width: 160 },
	btnText: { color: '#fff', textAlign: 'center', fontSize: 16 },
});


