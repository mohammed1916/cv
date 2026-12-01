import { createContext, useContext } from 'react'
import { DEFAULT_SETTINGS } from './model.js'
export const VisualSettingsContext = createContext({ settings: DEFAULT_SETTINGS });
export const useVisualSettings = () => useContext(VisualSettingsContext);
