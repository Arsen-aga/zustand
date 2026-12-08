import { create } from 'zustand';
import { type SettingsSlice } from '../../types/types';
import { immer } from 'zustand/middleware/immer';
import { INITIAL_SETTINGS } from '../../mocks/settings';

const useSettingsStore = create<SettingsSlice>()(immer((set) => ({
  settings: INITIAL_SETTINGS,
  toggleTheme: () => set((state) => {
    state.settings.theme = state.settings.theme === 'light' ? 'dark' : 'light';
    console.log(state.settings.theme);
  }),
  toggleShowEmpty: () => set((state) => {
    state.settings.showEmpty = !state.settings.showEmpty;
  }),
})));

export const settingsStore = () => useSettingsStore.getState();
export default useSettingsStore;