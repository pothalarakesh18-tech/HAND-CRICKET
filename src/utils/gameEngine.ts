export type NumberChoice = 1 | 2 | 3 | 4 | 5 | 6;

export interface TurnOutcome {
  isOut: boolean;
  runsScored: number;
  message: string;
}

export function evaluateBall(batterNumber: NumberChoice, bowlerNumber: NumberChoice): TurnOutcome {
  if (batterNumber === bowlerNumber) {
    return {
      isOut: true,
      runsScored: 0,
      message: `OUT! Both picked ${batterNumber}!`,
    };
  }
  return {
    isOut: false,
    runsScored: batterNumber,
    message: `${batterNumber} run${batterNumber > 1 ? 's' : ''} scored!`,
  };
}

export function evaluateOddEvenToss(
  callerChoice: 'ODD' | 'EVEN',
  allSelections: NumberChoice[]
): { total: number; result: 'ODD' | 'EVEN'; callerWon: boolean } {
  const total = allSelections.reduce((sum, n) => sum + n, 0);
  const result: 'ODD' | 'EVEN' = total % 2 === 0 ? 'EVEN' : 'ODD';
  return {
    total,
    result,
    callerWon: callerChoice === result,
  };
}

export function calculateTarget(firstInningsRuns: number): number {
  return firstInningsRuns + 1;
}

export const SHOT_CLOCK_SECONDS = 2;
export const MAX_MISSED_TURNS = 5;
export const DAILY_FREE_COINS = 100;
