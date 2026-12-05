import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { evaluateOddEvenToss, NumberChoice } from '../utils/gameEngine';

export default function TossScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const mode = route.params?.mode || '1v1_ALL';
  const isTeamMode = mode === 'TEAM_6V6';

  const [tossWon, setTossWon] = useState<boolean | null>(null);
  const [tossSummary, setTossSummary] = useState('');

  const handle1v1CoinFlip = (call: 'HEADS' | 'TAILS') => {
    const flip = Math.random() < 0.5 ? 'HEADS' : 'TAILS';
    const won = call === flip;
    setTossWon(won);
    setTossSummary(`Coin landed on ${flip}. ${won ? 'You won the toss!' : 'Opponent won the toss!'}`);
  };

  const handleTeamOddEven = (call: 'ODD' | 'EVEN') => {
    const sampleSelections: NumberChoice[] = [2, 5, 4, 1];
    const outcome = evaluateOddEvenToss(call, sampleSelections);
    setTossWon(outcome.callerWon);
    setTossSummary(
      `Team Sum = ${outcome.total} (${outcome.result}). ${
        outcome.callerWon ? 'Your Captain won the toss!' : 'Opponent Captain won the toss!'
      }`
    );
  };

  const startInnings = (role: 'BAT' | 'BOWL') => {
    navigation.replace('Gameplay', { mode, initialRole: role });
  };

  return (
    <LinearGradient colors={['#06142E', '#0B2859']} style={styles.container}>
      <Text style={styles.header}>{isTeamMode ? 'TEAM ODD / EVEN SUM TOSS' : '1v1 COIN TOSS'}</Text>

      {tossWon === null ? (
        <View style={styles.choiceRow}>
          {isTeamMode ? (
            <>
              <TouchableOpacity style={styles.choiceBtn} onPress={() => handleTeamOddEven('ODD')}>
                <Text style={styles.choiceText}>CALL ODD</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.choiceBtn} onPress={() => handleTeamOddEven('EVEN')}>
                <Text style={styles.choiceText}>CALL EVEN</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity style={styles.choiceBtn} onPress={() => handle1v1CoinFlip('HEADS')}>
                <Text style={styles.choiceText}>HEADS</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.choiceBtn} onPress={() => handle1v1CoinFlip('TAILS')}>
                <Text style={styles.choiceText}>TAILS</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      ) : (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>{tossSummary}</Text>
          {tossWon ? (
            <View style={styles.choiceRow}>
              <TouchableOpacity style={styles.batBtn} onPress={() => startInnings('BAT')}>
                <Text style={styles.choiceText}>BAT FIRST</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.bowlBtn} onPress={() => startInnings('BOWL')}>
                <Text style={styles.choiceText}>BOWL FIRST</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.batBtn} onPress={() => startInnings('BOWL')}>
              <Text style={styles.choiceText}>CONTINUE TO MATCH</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  header: { fontSize: 24, fontWeight: '900', color: '#FFD700', textAlign: 'center', marginBottom: 30 },
  choiceRow: { flexDirection: 'row', justifyContent: 'center', gap: 16 },
  choiceBtn: { backgroundColor: '#0284C7', paddingVertical: 18, paddingHorizontal: 28, borderRadius: 14 },
  batBtn: { backgroundColor: '#16A34A', paddingVertical: 16, paddingHorizontal: 24, borderRadius: 12 },
  bowlBtn: { backgroundColor: '#7E22CE', paddingVertical: 16, paddingHorizontal: 24, borderRadius: 12 },
  choiceText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  resultBox: { alignItems: 'center', gap: 20 },
  resultText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', textAlign: 'center' },
});
