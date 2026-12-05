import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { auth } from '../services/firebaseConfig';
import { getOrCreateWallet } from '../services/walletService';

export default function HomeLobbyScreen() {
  const navigation = useNavigation<any>();
  const [coins, setCoins] = useState(1000);
  const [diamonds, setDiamonds] = useState(50);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const uid = auth.currentUser?.uid;
      if (!uid) return;

      getOrCreateWallet(uid)
        .then((wallet) => {
          if (active) {
            setCoins(wallet.coins);
            setDiamonds(wallet.diamonds);
          }
        })
        .catch(() => {});

      return () => {
        active = false;
      };
    }, [])
  );

  return (
    <LinearGradient colors={['#06142E', '#0B2859', '#0B4D26']} style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => Alert.alert('Settings', 'Sound, Music, and Account preferences')}
        >
          <Ionicons name="settings-sharp" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.currencyRow}>
          <View style={styles.currencyPill}>
            <Ionicons name="logo-usd" size={16} color="#FFD700" />
            <Text style={styles.currencyText}>{coins.toLocaleString()}</Text>
            <TouchableOpacity style={styles.plusBtn} onPress={() => navigation.navigate('Shop')}>
              <Ionicons name="add" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.currencyPill}>
            <Ionicons name="diamond" size={16} color="#38BDF8" />
            <Text style={styles.currencyText}>{diamonds}</Text>
            <TouchableOpacity style={styles.plusBtn} onPress={() => navigation.navigate('Shop')}>
              <Ionicons name="add" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.logoBanner}>
        <Ionicons name="trophy" size={38} color="#FFD700" />
        <Text style={styles.logoTop}>HAND</Text>
        <Text style={styles.logoBottom}>CRICKET</Text>
      </View>

      <View style={styles.modeButtons}>
        <TouchableOpacity
          style={[styles.modeCard, { backgroundColor: '#0284C7', borderColor: '#38BDF8' }]}
          onPress={() => navigation.navigate('Toss', { mode: '1v1_ALL' })}
        >
          <Ionicons name="globe-outline" size={34} color="#FFFFFF" />
          <Text style={styles.modeTitle}>PLAY WITH ALL</Text>
          <Ionicons name="chevron-forward-circle" size={28} color="#FFD700" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeCard, { backgroundColor: '#16A34A', borderColor: '#4ADE80' }]}
          onPress={() => navigation.navigate('Toss', { mode: '1v1_FRIENDS' })}
        >
          <Ionicons name="people" size={34} color="#FFFFFF" />
          <Text style={styles.modeTitle}>PLAY WITH FRIENDS</Text>
          <Ionicons name="chevron-forward-circle" size={28} color="#FFD700" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeCard, { backgroundColor: '#7E22CE', borderColor: '#C084FC' }]}
          onPress={() => navigation.navigate('TeamRoom')}
        >
          <Ionicons name="trophy" size={34} color="#FFD700" />
          <Text style={styles.modeTitle}>PLAY WITH CUSTOM</Text>
          <Ionicons name="chevron-forward-circle" size={28} color="#FFD700" />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 48, justifyContent: 'space-between', paddingBottom: 24 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  settingsBtn: {
    backgroundColor: '#1D4ED8',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#60A5FA',
  },
  currencyRow: { flexDirection: 'row', gap: 10 },
  currencyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#07152B',
    borderColor: '#2A4B80',
    borderWidth: 1.5,
    borderRadius: 20,
    paddingLeft: 10,
    paddingRight: 4,
    paddingVertical: 4,
    gap: 6,
  },
  currencyText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  plusBtn: { backgroundColor: '#22C55E', borderRadius: 12, padding: 3 },
  logoBanner: { alignItems: 'center', marginVertical: 10 },
  logoTop: { fontSize: 40, fontWeight: '900', color: '#FFFFFF', letterSpacing: 2 },
  logoBottom: { fontSize: 44, fontWeight: '900', color: '#FACC15', marginTop: -10, letterSpacing: 2 },
  modeButtons: { gap: 16 },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 18,
    borderWidth: 2,
  },
  modeTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', letterSpacing: 0.8 },
});
