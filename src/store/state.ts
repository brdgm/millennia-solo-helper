import { defineStore } from 'pinia'
import { name } from '@/../package.json'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import Player from '@/services/enum/Player'
import Tech from '@/services/enum/Tech'
import TechPlaceholder from '@/services/enum/TechPlaceholder'

export const useStateStore = defineStore(`${name}.state`, {
  state: () => {
    return {
      language: 'en',
      baseFontSize: 1,
      setup: {
        difficultyLevel: DifficultyLevel.NORMAL
      },
      rounds: [],
      finalScoringAmount: undefined,
      gameStatsSend: false
    } as State
  },
  actions: {
    resetGame() {
      this.rounds = []
      this.finalScoringAmount = undefined
      this.gameStatsSend = false
    },
    storeRound(round : Round) {
      this.rounds = this.rounds.filter(item => item.round < round.round)
      this.rounds.push(round)
    },
    storeTechDraftStep(techDraftStep : TechDraftStep) {
      const round = this.rounds.find(item => item.round == techDraftStep.round)
      if (round) {
        round.techDraftSteps = (round.techDraftSteps ?? []).filter(item => item.step < techDraftStep.step)
        round.techDraftSteps.push(techDraftStep)
      }
    }
  },
  persist: true
})

export interface State {
  language: string
  baseFontSize: number
  setup: Setup
  rounds: Round[]
  finalScoringAmount?: FinalScoringAmount
  gameStatsSend?: boolean
}
export interface Setup {
  difficultyLevel: DifficultyLevel
  startPlayer?: Player
  debugMode?: boolean
}

export interface Round {
  round: number
  startPlayer: Player
  architectPlayer: Player
  prosperityCards: ProsperityCardsPersistence
  botCards: BotCardsPersistence
  rowPlaceholders: RowPlaceholdersPersistence
  initialTechCardSelection?: TechCardSelectionPersistence
  techDraftSteps?: TechDraftStep[]
  // the following fields are deprecated, latest implementation uses the initialTechCardSelection and techDraftSteps fields instead
  nextStartPlayer?: Player
  nextArchitectPlayer?: Player
  botTechs?: Tech[]
  playerTechs?: Tech[]
  playerSpecialActions?: number
  techCardSelection?: TechCardSelectionPersistence
}

export interface TechDraftStep {
  round: number
  step: number
  techCardSelection: TechCardSelectionPersistence
  nextStartPlayer?: Player
  nextArchitectPlayer?: Player
  botTechs: Tech[]
  playerTechs: Tech[]
  playerSpecialActions: number
}

export interface BotCardsPersistence {
  draftingRow: CardDeckPersistence
  draftingPriority: CardDeckPersistence
  construction: CardDeckPersistence
  war: CardDeckPersistence
}
export interface CardDeckPersistence {
  pile: number[]
  discard: number[]
}
export interface ProsperityCardsPersistence {
  pile: Tech[]
  current: Tech[][]
  discard: Tech[]
}
export interface RowPlaceholdersPersistence {
  rows: number[]
}
export interface TechCardSelectionPersistence {
  techs: (Tech|TechPlaceholder)[][]
  removedTechs: (Tech|TechPlaceholder)[]
}

export interface FinalScoringAmount {
  scoringTrackVP: number[]
  prosperityVP: number[]
  populationVP: number[]
  cultureVP: number[]
  influenceSteps: number[]
  politicsSteps: number[]
  warSteps: number[]
  wonderVPs: number[]
  yellowBuildingVPs: number[]
  diplomacyCardCount: number[]
}
