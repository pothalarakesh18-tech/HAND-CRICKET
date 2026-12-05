import { ref, set, update, onValue, push, get } from 'firebase/database';
import { db } from './firebaseConfig';
import { NumberChoice } from '../utils/gameEngine';

export type MatchMode = '1v1_ALL' | '1v1_FRIENDS' | 'TEAM_6V6';

export interface RoomMember {
  uid: string;
  name: string;
  team: 'A' | 'B' | 'OBS';
  isCaptain?: boolean;
  missedTurns?: number;
}

export interface MatchRoomState {
  roomId: string;
  code: string;
  ownerId: string;
  mode: MatchMode;
  stakeCoins: number;
  status: 'LOBBY' | 'TOSS' | 'PLAYING' | 'FINISHED';
  innings: 1 | 2;
  battingTeam: 'A' | 'B';
  bowlingTeam: 'A' | 'B';
  activeBatterId?: string;
  activeBowlerId?: string;
  score: number;
  target: number | null;
  lastAction?: string;
}

export async function createMatchRoom(
  ownerId: string,
  ownerName: string,
  mode: MatchMode,
  stakeCoins = 100
): Promise<string> {
  const roomsRef = ref(db, 'rooms');
  const newRoomRef = push(roomsRef);
  const roomId = newRoomRef.key || `room_${Date.now()}`;
  const code = `HC${Math.floor(1000 + Math.random() * 9000)}`;

  const initialState: MatchRoomState = {
    roomId,
    code,
    ownerId,
    mode,
    stakeCoins,
    status: 'LOBBY',
    innings: 1,
    battingTeam: 'A',
    bowlingTeam: 'B',
    score: 0,
    target: null,
    lastAction: 'Room created',
  };

  await set(newRoomRef, {
    ...initialState,
    players: {
      [ownerId]: {
        uid: ownerId,
        name: ownerName,
        team: 'A',
        isCaptain: true,
        missedTurns: 0,
      },
    },
  });

  return roomId;
}

export async function joinMatchRoom(roomId: string, player: RoomMember): Promise<void> {
  const playerRef = ref(db, `rooms/${roomId}/players/${player.uid}`);
  await set(playerRef, {
    uid: player.uid,
    name: player.name,
    team: player.team,
    isCaptain: Boolean(player.isCaptain),
    missedTurns: player.missedTurns ?? 0,
  });
}

export function subscribeToRoom(
  roomId: string,
  onUpdate: (data: any) => void
): () => void {
  const roomRef = ref(db, `rooms/${roomId}`);
  const unsubscribe = onValue(roomRef, (snapshot) => {
    if (snapshot.exists()) {
      onUpdate(snapshot.val());
    }
  });
  return unsubscribe;
}

export async function updateRoomStatus(
  roomId: string,
  status: MatchRoomState['status'],
  extra: Partial<MatchRoomState> = {}
): Promise<void> {
  const roomRef = ref(db, `rooms/${roomId}`);
  await update(roomRef, {
    status,
    ...extra,
  });
}

export async function submitTurnNumber(
  roomId: string,
  playerId: string,
  choice: NumberChoice
): Promise<void> {
  const pickRef = ref(db, `rooms/${roomId}/currentTurn/picks/${playerId}`);
  await set(pickRef, {
    choice,
    submittedAt: Date.now(),
  });
}

export async function getRoomSnapshot(roomId: string): Promise<any> {
  const snapshot = await get(ref(db, `rooms/${roomId}`));
  return snapshot.exists() ? snapshot.val() : null;
}
