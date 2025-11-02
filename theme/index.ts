import { MD3LightTheme as DefaultTheme } from 'react-native-paper';
import { colors } from './colors';
import { typography } from './typography';
import { spacing, borderRadius } from './spacing';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary.main,
    secondary: colors.secondary.main,
    error: colors.error.main,
    background: colors.background.default,
    surface: colors.background.paper,
    onSurface: colors.text.primary,
    onBackground: colors.text.primary,
  },
};

export { colors, typography, spacing, borderRadius };
