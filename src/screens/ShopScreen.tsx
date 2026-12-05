import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { auth } from '../services/firebaseConfig';
import { adjustBalance, claimDailyCoins, getOrCreateWallet } from '../services/walletService';
import { DAILY_FREE_COINS } from '../utils/gameEngine';

export default function ShopScreen() {
  const [claimedDaily, setClaimedDaily] = useState(false);
  const [coins, setCoins] = useState(1000);
  const [diamonds, setDiamonds] = useState(50);

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    getOrCreateWallet(uid)
      .then((wallet) => {
        const today = new Date().toISOString().slice(0, 10);
        setCoins(wallet.coins);
        setDiamonds(wallet.diamonds);
        setClaimedDaily(wallet.lastDailyClaimDate === today);
      })
      .catch(() => {});
  }, []);

  const handleDailyClaim = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    const result = await claimDailyCoins(uid);
    setCoins(result.wallet.coins);
    setClaimedDaily(true);
    Alert.alert(
      result.claimed ? 'Daily Bonus Claimed!' : 'Already Claimed',
      result.claimed
        ? `You received +${DAILY_FREE_COINS} Free Coins.`
        : 'Come back tomorrow for another +100 Free Coins.'
    );
  };

  const handleCoinPurchase = async (cost: number, itemLabel: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    if (coins < cost) {
      Alert.alert('Not Enough Coins', `You need ${cost} Coins for ${itemLabel}.`);
      return;
    }
    const updated = await adjustBalance(uid, -cost, 0);
    setCoins(updated.coins);
    Alert.alert('Equipped', `${itemLabel} unlocked!`);
  };

  const handleDiamondPurchase = async (cost: number, itemLabel: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    if (diamonds < cost) {
      Alert.alert('Not Enough Diamonds', `You need ${cost} Diamonds for ${itemLabel}.`);
      return;
    }
    const updated = await adjustBalance(uid, 0, -cost);
    setDiamonds(updated.diamonds);
    Alert.alert('Equipped', `${itemLabel} unlocked!`);
  };

  return (
    <LinearGradient colors={['#06142E', '#0B2859']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>STADIUM SHOP</Text>
        <Text style={styles.balanceText}>
          Wallet: {coins.toLocaleString()} Coins • {diamonds} Diamonds
        </Text>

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
            onPress={() => handleCoinPurchase(500, 'Golden Champion Willow')}
          >
            <Text style={styles.btnText}>500 Coins</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Stadium Themes</Text>
        <View style={styles.itemCard}>
          <Text style={styles.itemName}>Night Floodlight Arena</Text>
          <TouchableOpacity
            style={styles.diamondBtn}
            onPress={() => handleDiamondPurchase(25, 'Night Floodlight Arena')}
          >
            <Text style={styles.btnText}>25 Diamonds</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Diamond Top-Up</Text>
        <View style={styles.itemCard}>
          <Text style={styles.itemName}>100 Diamonds Bundle</Text>
          <TouchableOpacity
            style={styles.buyBtn}
            onPress={async () => {
              const uid = auth.currentUser?.uid;
              if (!uid) return;
              const updated = await adjustBalance(uid, 0, 100);
              setDiamonds(updated.diamonds);
              Alert.alert('Top-Up Complete', '+100 Diamonds added to your wallet.');
            }}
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
  header: { fontSize: 22, fontWeight: '900', color: '#FFD700', marginBottom: 4 },
  balanceText: { color: '#CBD5E1', fontSize: 13, fontWeight: '700', marginBottom: 16 },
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
