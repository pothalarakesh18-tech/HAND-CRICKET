import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DAILY_FREE_COINS } from '../utils/gameEngine';

export default function ShopScreen() {
  const [claimedDaily, setClaimedDaily] = useState(false);

  const handleDailyClaim = () => {
    setClaimedDaily(true);
    Alert.alert('Daily Bonus Claimed!', `You received +${DAILY_FREE_COINS} Free Coins.`);
  };

  return (
    <LinearGradient colors={['#06142E', '#0B2859']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>STADIUM SHOP</Text>

        <View style={styles.dailyBox}>
          <View>
            <Text style={styles.dailyTitle}>Daily Free Reward</Text>
            <Text style={styles.dailySub}>+{DAILY_FREE_COINS} Coins every day</Text>
          </View>
          <TouchableOpacity
            style={[styles.claimBtn, claimedDaily && { backgroundColor: '#475569' }]}
            disabled={claimedDaily}
            onPress={handleDailyClaim}
          >
            <Text style={styles.btnText}>{claimedDaily ? 'Claimed' : 'Claim Free'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Bat Skins</Text>
        <View style={styles.itemCard}>
          <Text style={styles.itemName}>Golden Champion Willow</Text>
          <TouchableOpacity
            style={styles.buyBtn}
            onPress={() => Alert.alert('Equipped', 'Golden Champion Willow unlocked!')}
          >
            <Text style={styles.btnText}>500 Coins</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Stadium Themes</Text>
        <View style={styles.itemCard}>
          <Text style={styles.itemName}>Night Floodlight Arena</Text>
          <TouchableOpacity
            style={styles.diamondBtn}
            onPress={() => Alert.alert('Equipped', 'Night Floodlight Arena unlocked!')}
          >
            <Text style={styles.btnText}>25 Diamonds</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Diamond Top-Up</Text>
        <View style={styles.itemCard}>
          <Text style={styles.itemName}>100 Diamonds Bundle</Text>
          <TouchableOpacity
            style={styles.buyBtn}
            onPress={() => Alert.alert('Top-Up', 'Diamond bundle ready for checkout.')}
          >
            <Text style={styles.btnText}>Top Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 50 },
  header: { fontSize: 22, fontWeight: '900', color: '#FFD700', marginBottom: 18 },
  dailyBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#143366',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#FFD700',
    marginBottom: 20,
  },
  dailyTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  dailySub: { color: '#FACC15', fontSize: 13, marginTop: 2 },
  claimBtn: { backgroundColor: '#16A34A', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  sectionTitle: { color: '#A9C1E8', fontSize: 15, fontWeight: '700', marginBottom: 10, marginTop: 8 },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0E244A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  itemName: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  buyBtn: { backgroundColor: '#D97706', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  diamondBtn: { backgroundColor: '#0284C7', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  btnText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
});
