import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface RoomPlayer {
  id: string;
  name: string;
  team: 'A' | 'B' | 'OBS';
  isCaptain?: boolean;
}

const INITIAL_PLAYERS: RoomPlayer[] = [
  { id: '1', name: 'Rakesh_18 (You)', team: 'A', isCaptain: true },
  { id: '2', name: 'Nikhil_ECE', team: 'A' },
  { id: '3', name: 'Anil_Striker', team: 'B', isCaptain: true },
  { id: '4', name: 'Indra_King', team: 'B' },
  { id: '5', name: 'Khadir_07', team: 'OBS' },
];

export default function TeamRoomScreen() {
  const navigation = useNavigation<any>();
  const [players, setPlayers] = useState<RoomPlayer[]>(INITIAL_PLAYERS);
  const [stake, setStake] = useState(500);

  const openOwnerMenu = (player: RoomPlayer) => {
    Alert.alert(`Room Owner Controls: ${player.name}`, 'Choose an action:', [
      {
        text: 'Move to Team A',
        onPress: () =>
          setPlayers((prev) => prev.map((p) => (p.id === player.id ? { ...p, team: 'A' } : p))),
      },
      {
        text: 'Move to Team B',
        onPress: () =>
          setPlayers((prev) => prev.map((p) => (p.id === player.id ? { ...p, team: 'B' } : p))),
      },
      {
        text: 'Move to Observation',
        onPress: () =>
          setPlayers((prev) => prev.map((p) => (p.id === player.id ? { ...p, team: 'OBS', isCaptain: false } : p))),
      },
      {
        text: 'Assign Captain',
        onPress: () =>
          setPlayers((prev) =>
            prev.map((p) =>
              p.team === player.team ? { ...p, isCaptain: p.id === player.id } : p
            )
          ),
      },
      {
        text: 'Kick Player',
        style: 'destructive',
        onPress: () => setPlayers((prev) => prev.filter((p) => p.id !== player.id)),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const renderSlot = (player: RoomPlayer) => (
    <View key={player.id} style={styles.playerRow}>
      <View style={styles.rowLeft}>
        <Text style={styles.playerName}>{player.name}</Text>
        {player.isCaptain && <Text style={styles.captainBadge}>CAPTAIN</Text>}
      </View>
      <TouchableOpacity onPress={() => openOwnerMenu(player)} style={styles.dotsBtn}>
        <Ionicons name="ellipsis-vertical" size={18} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );

  return (
    <LinearGradient colors={['#06142E', '#0B2859']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>CUSTOM TEAM ROOM (UP TO 6v6)</Text>
        <Text style={styles.stakeText}>Match Stake: {stake} Coins | Room Code: #HC2026</Text>

        <Text style={styles.teamTitle}>TEAM A ({players.filter((p) => p.team === 'A').length}/6)</Text>
        {players.filter((p) => p.team === 'A').map(renderSlot)}

        <Text style={styles.teamTitle}>TEAM B ({players.filter((p) => p.team === 'B').length}/6)</Text>
        {players.filter((p) => p.team === 'B').map(renderSlot)}

        <Text style={styles.teamTitle}>OBSERVATION SLOTS ({players.filter((p) => p.team === 'OBS').length})</Text>
        {players.filter((p) => p.team === 'OBS').map(renderSlot)}
      </ScrollView>

      <TouchableOpacity
        style={styles.startBtn}
        onPress={() => navigation.navigate('Toss', { mode: 'TEAM_6V6', players })}
      >
        <Text style={styles.startBtnText}>START TEAM TOSS</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 48, paddingBottom: 24 },
  header: { fontSize: 20, fontWeight: '900', color: '#FFD700' },
  stakeText: { color: '#4ADE80', fontSize: 13, fontWeight: '700', marginTop: 4, marginBottom: 16 },
  teamTitle: { color: '#A9C1E8', fontSize: 14, fontWeight: '800', marginTop: 12, marginBottom: 8 },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0E244A',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#254882',
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  playerName: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  captainBadge: {
    backgroundColor: '#F59E0B',
    color: '#061226',
    fontSize: 10,
    fontWeight: '900',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  dotsBtn: { padding: 4 },
  startBtn: { backgroundColor: '#16A34A', paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  startBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
});
