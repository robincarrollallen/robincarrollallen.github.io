import { create } from 'zustand'
import { STORE_NAME, type BaseStore } from '../types'
import { createPersistStore } from '../middleware/persist'

/** Game Store State Interface */
interface GameState extends BaseStore {
  rawHomeList: Recordable[]
  homeList: Recordable[]
  gameList: Recordable[]
  hotList: Recordable[]
  noHot: boolean
  setGameList: (gameList: Recordable[]) => void
  setHomeList: (list: Recordable[]) => void
  setHotList: (list: Recordable[]) => void
  setNoHot: (noHot: boolean) => void
}

/** 首页分类顺序 */
const CATEGORY_ORDER = ['ACTION', 'JUMPING', 'SHOOTING', 'STRATEGY', 'ADVENTURE', 'THREE_D']

/** Game Store Initial State */
const initialState = {
  rawHomeList: [],
  homeList: [],
  gameList: [],
  hotList: [],
  noHot: true,
  _hasHydrated: false,
}

/** Game Store State Hook */
export const useGameStore = create<GameState>()(
  createPersistStore(
    (set, get) => ({
      ...initialState,

      // TODO: get home list from API
      setHomeList: (list: Recordable[]) => {
        set({ rawHomeList: list })

        const { noHot, gameList } = get()

        const hotTab = {
          id: 'POPULAR',
          code: "POPULAR",
          name: 'POPULAR',
          platformList: [{
            id: 'POPULAR',
            code: "POPULAR",
            gameList: [],
          }]
        }

        const newList = CATEGORY_ORDER.map(type => list.find(item => item.gameType === type)).filter((item): item is Recordable => !!item).map((item) => {
          const { gameType } = item
          return {
            ...item,
            id: gameType,
            code: gameType,
            name: `${gameType}`,
            platformList: item.platformList.map((platform: Recordable) => {
              return {
                ...platform,
                gameList: gameList.flatMap((game: Recordable) => game.gameList.filter((game: Recordable) => game.gameType === gameType && game.platformCode === platform.code))
              }
            })
          }
        })
        if (noHot) {
          set({ homeList: newList })
        }
        else {
          set({ homeList: [hotTab, ...newList] })
        }
      },

      setHotList: (list: Recordable[]) => {
        set({ hotList: list })
      },

      setNoHot: (noHot: boolean) => {
        const state = get()

        set({ noHot })
        if (state.rawHomeList.length > 0) {
          state.setHomeList(state.rawHomeList)
        }
      },

      setGameList: (gameList: Recordable[]) => {
        const state = get()

        set({ gameList })
        state.setNoHot(state.noHot)
      },
      
      setHasHydrated: (hasHydrated: boolean) => set({ _hasHydrated: hasHydrated }),
      
      reset: () => set(initialState),
    }),
    {
      name: STORE_NAME.GAME,
      onRehydrateStorage: (state) => {
        return (state, error) => {
          if (!error && state) {
            state.setHasHydrated(true)
          }
        }
      },
    }
  )
)