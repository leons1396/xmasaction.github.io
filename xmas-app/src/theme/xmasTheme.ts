import { createTheme } from '@mui/material/styles';

export const xmasTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#d9b563',
      light: '#f5df9d',
      dark: '#a98537',
      contrastText: '#111d17',
    },
    secondary: {
      main: '#9e2334',
      light: '#c43e50',
      dark: '#6f1421',
      contrastText: '#faf5eb',
    },
    background: {
      default: '#06120e',
      paper: '#10271f',
    },
    text: {
      primary: '#faf5eb',
      secondary: 'rgba(250, 245, 235, 0.74)',
    },
    success: {
      main: '#59a97b',
    },
    warning: {
      main: '#e2b95b',
    },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h2: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    h3: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    h4: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    h5: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 12,
        },
      },
    },
  },
});
