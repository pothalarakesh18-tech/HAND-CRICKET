import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { signInAnonymously } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';

export default function AuthScreen() {
  const [phone, setPhone] = useState('');

  const handleGoogleSignIn = async () => {
    try {
      await signInAnonymously(auth);
    } catch (e: any) {
      Alert.alert('Sign-In Error', e.message);
    }
  };

  const handlePhoneOtp = async () => {
    if (!phone.trim()) {
      Alert.alert('Enter Phone', 'Please enter a valid mobile number with country code.');
      return;
    }
    try {
      await signInAnonymously(auth);
    } catch (e: any) {
      Alert.alert('OTP Error', e.message);
    }
  };

  return (
    <LinearGradient colors={['#061226', '#0D2752', '#061226']} style={styles.container}>
      <Text style={styles.title}>HAND CRICKET</Text>
      <Text style={styles.subtitle}>Global 1v1 & 6v6 Stadium Arena</Text>

      <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleSignIn}>
        <Text style={styles.googleBtnText}>Continue with Google</Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <Text style={styles.dividerText}>OR PHONE OTP</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="+91 98765 43210"
        placeholderTextColor="#7A94BD"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      <TouchableOpacity style={styles.otpBtn} onPress={handlePhoneOtp}>
        <Text style={styles.otpBtnText}>Send OTP & Sign In</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 38, fontWeight: '900', color: '#FFD700', textAlign: 'center', letterSpacing: 1.5 },
  subtitle: { fontSize: 15, color: '#A9C1E8', textAlign: 'center', marginBottom: 40, marginTop: 6 },
  googleBtn: { backgroundColor: '#FFFFFF', paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  googleBtnText: { color: '#0B1D3A', fontSize: 16, fontWeight: '800' },
  divider: { marginVertical: 22, alignItems: 'center' },
  dividerText: { color: '#7A94BD', fontSize: 12, fontWeight: '700' },
  input: {
    backgroundColor: '#0E2244',
    borderColor: '#274B87',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 14,
  },
  otpBtn: { backgroundColor: '#1E88E5', paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  otpBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
});
