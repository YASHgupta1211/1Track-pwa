import { create } from "zustand"

type PwaState = {
  needRefresh: boolean
  updateApp: (() => void) | null
  checkForUpdates: (() => void) | null
  setNeedRefresh: (needRefresh: boolean) => void
  setUpdateApp: (updateApp: (() => void) | null) => void
  setCheckForUpdates: (checkForUpdates: (() => void) | null) => void
}

export const usePwaStore = create<PwaState>((set) => ({
  needRefresh: false,
  updateApp: null,
  checkForUpdates: null,
  setNeedRefresh: (needRefresh) => set({ needRefresh }),
  setUpdateApp: (updateApp) => set({ updateApp }),
  setCheckForUpdates: (checkForUpdates) => set({ checkForUpdates }),
}))

