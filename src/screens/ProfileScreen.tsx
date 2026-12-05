import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';

export default function ProfileScreen() {
  return (
    <LinearGradient colors={['#06142E', '#0B2859']} style={styles.container}>
      <Text style={styles.header}>PLAYER PROFILE</Text>

      <View style={styles.statCard}>
        <Text style={styles.playerName}>{auth.currentUser?.email || 'Rakesh_18'}</Text>
        <Text style={styles.statRow}>Matches Played: 24</Text>
        <Text style={styles.statRow}>Matches Won: 16</Text>
        <Text style={styles.statRow}>Highest Score: 68*</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={() => signOut(auth)}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 50, justifyContent: 'space-between', paddingBottom: 30 },
  header: { fontSize: 22, fontWeight: '900', color: '#FFD700' },
  statCard: { backgroundColor: '#0E244A', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#23457D', gap: 10 },
  playerName: { fontSize: 22, fontWeight: '900', color: '#FFFFFF', marginBottom: 6 },
  statRow: { fontSize: 16, color: '#CBD5E1', fontWeight: '600' },
  logoutBtn: { backgroundColor: '#DC2626', paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
});
