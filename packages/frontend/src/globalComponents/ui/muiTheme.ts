// theme.ts
import { createTheme } from '@mui/material/styles';

// הרחבת palette להוספת extraColors
declare module '@mui/material/styles' {
  interface Palette {
    extraColors?: {
      primary800: string;
    };
  }
  interface PaletteOptions {
    extraColors?: {
      primary800?: string;
    };
  }
}

const theme = createTheme({
  typography: {
    fontFamily: "'Heebo', sans-serif",
  },
  palette: {
    primary: {
      main: '#ff4e8e',
    },
    text: {
      primary: '#18181b',
    },
    extraColors: {
      primary800: '#d0366d',
    },
  },
});

export default theme;
