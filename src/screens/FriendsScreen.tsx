import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const INITIAL_FRIENDS = [
  { id: '1', name: 'Nikhil_ECE', status: 'Online' },
  { id: '2', name: 'Anil_Striker', status: 'Online' },
  { id: '3', name: 'Indra_King', status: 'In Match' },
];

const INCOMING_REQUESTS = [
  { id: '4', name: 'Khadir_07' },
];

export default function FriendsScreen() {
  const [requests, setRequests] = useState(INCOMING_REQUESTS);

  const handleAccept = (id: string, name: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    Alert.alert('Friend Added', `${name} is now in your friends list!`);
  };

  return (
    <LinearGradient colors={['#06142E', '#0B2859']} style={styles.container}>
      <Text style={styles.header}>FRIENDS & ONLINE PLAYERS</Text>

      {requests.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Incoming Requests</Text>
          {requests.map((req) => (
            <View key={req.id} style={styles.card}>
              <Text style={styles.name}>{req.name}</Text>
              <View style={styles.row}>
                <TouchableOpacity style={styles.acceptBtn} onPress={() => handleAccept(req.id, req.name)}>
                  <Text style={styles.btnText}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.declineBtn}
                  onPress={() => setRequests((prev) => prev.filter((r) => r.id !== req.id))}
                >
                  <Text style={styles.btnText}>Decline</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.sectionTitle}>My Friends</Text>
      <FlatList
        data={INITIAL_FRIENDS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
            <TouchableOpacity
              style={styles.inviteBtn}
              onPress={() => Alert.alert('Invite Sent', `Match invite sent to ${item.name}`)}
            >
              <Text style={styles.btnText}>Invite</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 50 },
  header: { fontSize: 22, fontWeight: '900', color: '#FFD700', marginBottom: 18 },
  section: { marginBottom: 18 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#A9C1E8', marginBottom: 10 },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0E244A',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#23457D',
  },
  name: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  status: { color: '#4ADE80', fontSize: 12, marginTop: 2 },
  row: { flexDirection: 'row', gap: 8 },
  acceptBtn: { backgroundColor: '#16A34A', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  declineBtn: { backgroundColor: '#DC2626', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  inviteBtn: { backgroundColor: '#0284C7', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
