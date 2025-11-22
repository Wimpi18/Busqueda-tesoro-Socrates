export interface Team {
  id: string;
  name: string;
}

export interface Stage {
  id: number;
  title: string;
  description: string;
  cipherText: string;
  cipherType: string;
  solutionNote?: string;
  imageHint?: string;
}

export interface FinalStageData {
  title: string;
  description: string;
  combinedCipher: {
    part1_morse: string;
    part2_eucalipto: string;
    part3_tictactoe: string;
  };
  imageHint?: string;
  correctAnswers: string[];
}

export interface GameData {
  teams: Team[];
  stages: Stage[];
  finalStage: FinalStageData;
}

export enum GameState {
  TEAM_SELECTION,
  PLAYING,
  FINAL_STAGE,
  FINISHED,
}
