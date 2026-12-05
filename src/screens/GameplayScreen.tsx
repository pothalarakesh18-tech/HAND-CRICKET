import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  evaluateBall,
  calculateTarget,
  NumberChoice,
  SHOT_CLOCK_SECONDS,
  MAX_MISSED_TURNS,
} from '../utils/gameEngine';

export default function GameplayScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const mode = route.params?.mode || '1v1_ALL';
  const [role, setRole] = useState<'BAT' | 'BOWL'>(route.params?.initialRole || 'BAT');
  const [innings, setInnings] = useState<1 | 2>(1);
  const [runs, setRuns] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const [timer, setTimer] = useState(SHOT_CLOCK_SECONDS);
  const [missedCount, setMissedCount] = useState(0);
  const [lastBallText, setLastBallText] = useState('Pick a number (1–6) before the 2s clock expires!');

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          handleTimeout();
          return SHOT_CLOCK_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [missedCount, innings, runs, role]);

  const handleTimeout = () => {
    const nextMissed = missedCount + 1;
    setMissedCount(nextMissed);
    if (nextMissed >= MAX_MISSED_TURNS) {
      setLastBallText('AUTO-OUT! 5 selections missed.');
      handleInningsEnd(runs);
    } else {
      setLastBallText(`Time expired! Missed ${nextMissed}/${MAX_MISSED_TURNS} turns.`);
    }
  };

  const handleInningsEnd = (finalRuns: number) => {
    if (innings === 1) {
      const nextTarget = calculateTarget(finalRuns);
      setTarget(nextTarget);
      setInnings(2);
      setRuns(0);
      setMissedCount(0);
      setRole((prev) => (prev === 'BAT' ? 'BOWL' : 'BAT'));
      Alert.alert('Innings Break', `1st Innings Score: ${finalRuns}. Target to win: ${nextTarget}`);
    } else {
      const won = target !== null && finalRuns >= target;
      Alert.alert('Match Finished', won ? 'Victory! Target chased!' : 'Defeat! Target defended!', [
        { text: 'Back to Lobby', onPress: () => navigation.navigate('MainTabs') },
      ]);
    }
  };

  const handleSelectNumber = (userPick: NumberChoice) => {
    setTimer(SHOT_CLOCK_SECONDS);
    const opponentPick = (Math.floor(Math.random() * 6) + 1) as NumberChoice;
    const batterPick = role === 'BAT' ? userPick : opponentPick;
    const bowlerPick = role === 'BOWL' ? userPick : opponentPick;

    const outcome = evaluateBall(batterPick, bowlerPick);
    if (outcome.isOut) {
      setLastBallText(`OUT! Batter: ${batterPick} | Bowler: ${bowlerPick}`);
      handleInningsEnd(runs);
    } else {
      const updatedRuns = runs + outcome.runsScored;
      setRuns(updatedRuns);
      setLastBallText(`${outcome.message} (You: ${userPick} | Opp: ${opponentPick})`);
      if (innings === 2 && target !== null && updatedRuns >= target) {
        Alert.alert('Match Won!', `Target of ${target} reached!`, [
          { text: 'Back to Lobby', onPress: () => navigation.navigate('MainTabs') },
        ]);
      }
    }
  };

  return (
    <LinearGradient colors={['#06142E', '#0B2859', '#0B4D26']} style={styles.container}>
      <View style={styles.scoreboard}>
        <Text style={styles.inningsTag}>INNINGS {innings} • {role === 'BAT' ? 'BATTING' : 'BOWLING'}</Text>
        <Text style={styles.scoreText}>{runs} RUNS</Text>
        {target !== null && <Text style={styles.targetText}>TARGET: {target}</Text>}
        <Text style={styles.timerText}>SHOT CLOCK: {timer}s | MISSED: {missedCount}/{MAX_MISSED_TURNS}</Text>
      </View>

      {mode === 'TEAM_6V6' && (
        <TouchableOpacity
          style={styles.captainBtn}
          onPress={() =>
            Alert.alert(
              'Captain Strategy',
              role === 'BOWL'
                ? 'Bowling Captain: Select a new bowler anytime.'
                : 'Batting Captain: Active batter stays in until OUT.'
            )
          }
        >
          <Text style={styles.captainBtnText}>CAPTAIN LINEUP CONTROL</Text>
        </TouchableOpacity>
      )}

      <View style={styles.commentaryBox}>
        <Text style={styles.commentaryText}>{lastBallText}</Text>
      </View>

      <View style={styles.padGrid}>
        {([1, 2, 3, 4, 5, 6] as NumberChoice[]).map((num) => (
          <TouchableOpacity key={num} style={styles.numBtn} onPress={() => handleSelectNumber(num)}>
            <Text style={styles.numText}>{num}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 50, justifyContent: 'space-between', paddingBottom: 30 },
  scoreboard: {
    backgroundColor: '#07152B',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#FFD700',
    alignItems: 'center',
    gap: 6,
  },
  inningsTag: { color: '#38BDF8', fontSize: 13, fontWeight: '800' },
  scoreText: { color: '#FFFFFF', fontSize: 40, fontWeight: '900' },
  targetText: { color: '#4ADE80', fontSize: 16, fontWeight: '800' },
  timerText: { color: '#FACC15', fontSize: 14, fontWeight: '800', marginTop: 4 },
  captainBtn: { backgroundColor: '#7E22CE', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  captainBtnText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  commentaryBox: { backgroundColor: '#0E244A', padding: 16, borderRadius: 12, alignItems: 'center' },
  commentaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', textAlign: 'center' },
  padGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  numBtn: {
    width: '30%',
    aspectRatio: 1.1,
    backgroundColor: '#0284C7',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#7DD3FC',
  },
  numText: { color: '#FFFFFF', fontSize: 32, fontWeight: '900' },
});
