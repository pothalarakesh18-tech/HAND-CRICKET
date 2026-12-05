import { ref, get, set, update } from 'firebase/database';
import { db } from './firebaseConfig';
import { DAILY_FREE_COINS } from '../utils/gameEngine';

export interface PlayerWallet {
  coins: number;
  diamonds: number;
  lastDailyClaimDate?: string;
  unlockedItems: string[];
  equippedBat: string;
  equippedStadium: string;
}

const DEFAULT_WALLET: PlayerWallet = {
  coins: 1000,
  diamonds: 50,
  unlockedItems: ['classic_bat', 'day_stadium'],
  equippedBat: 'classic_bat',
  equippedStadium: 'day_stadium',
};

export async function getOrCreateWallet(uid: string): Promise<PlayerWallet> {
  const walletRef = ref(db, `wallets/${uid}`);
  const snapshot = await get(walletRef);
  if (snapshot.exists()) {
    return { ...DEFAULT_WALLET, ...snapshot.val() };
  }
  await set(walletRef, DEFAULT_WALLET);
  return DEFAULT_WALLET;
}

export async function claimDailyCoins(uid: string): Promise<{ claimed: boolean; wallet: PlayerWallet }> {
  const wallet = await getOrCreateWallet(uid);
  const today = new Date().toISOString().slice(0, 10);

  if (wallet.lastDailyClaimDate === today) {
    return { claimed: false, wallet };
  }

  const updatedWallet: PlayerWallet = {
    ...wallet,
    coins: wallet.coins + DAILY_FREE_COINS,
    lastDailyClaimDate: today,
  };

  await update(ref(db, `wallets/${uid}`), {
    coins: updatedWallet.coins,
    lastDailyClaimDate: today,
  });

  return { claimed: true, wallet: updatedWallet };
}

export async function adjustBalance(
  uid: string,
  coinDelta: number,
  diamondDelta: number
): Promise<PlayerWallet> {
  const wallet = await getOrCreateWallet(uid);
  const nextCoins = Math.max(0, wallet.coins + coinDelta);
  const nextDiamonds = Math.max(0, wallet.diamonds + diamondDelta);

  await update(ref(db, `wallets/${uid}`), {
    coins: nextCoins,
    diamonds: nextDiamonds,
  });

  return {
    ...wallet,
    coins: nextCoins,
    diamonds: nextDiamonds,
  };
}
