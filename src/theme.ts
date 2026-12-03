import { createTheme } from '@mui/material/styles';

const border = 'rgba(255,255,255,0.12)';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#FF174F', dark: '#E5093E', light: '#ff5c84' },
    secondary: { main: '#9698A5' },
    background: { default: '#08090D', paper: '#101116' },
    text: { primary: '#F5F5F7', secondary: '#9698A5' },
    divider: border,
    error: { main: '#FF174F' },
    success: { main: '#3ddc97' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h5: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(16,17,22,0.82)',
          backdropFilter: 'blur(18px)',
          border: `1px solid ${border}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, fontFamily: '"JetBrains Mono", monospace', fontSize: 13 },
        containedPrimary: {
          background: 'linear-gradient(135deg,#FF174F,#B00D35)',
          boxShadow: '0 0 22px rgba(255,23,79,0.35)',
          '&:hover': { boxShadow: '0 0 34px rgba(255,23,79,0.55)' },
        },
        outlined: {
          borderColor: border,
          color: '#F5F5F7',
          '&:hover': { borderColor: '#FF174F', boxShadow: '0 0 18px rgba(255,23,79,0.25)' },
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', fullWidth: true },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(8,9,13,0.6)',
          backdropFilter: 'blur(8px)',
          fontFamily: 'Inter, sans-serif',
          '& fieldset': { borderColor: border, transition: 'border-color .25s, box-shadow .25s' },
          '&:hover fieldset': { borderColor: 'rgba(255,23,79,0.5)' },
          '&.Mui-focused fieldset': { borderColor: '#FF174F', boxShadow: '0 0 16px rgba(255,23,79,0.2)' },
        },
        input: { '&::placeholder': { color: '#5c5e6b', opacity: 1 } },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { color: '#9698A5', '&.Mui-focused': { color: '#FF174F' } } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: 'rgba(12,13,18,0.95)',
          border: '1px solid rgba(255,23,79,0.35)',
          backdropFilter: 'blur(10px)',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 11.5,
          padding: '8px 12px',
          boxShadow: '0 0 24px rgba(255,23,79,0.15)',
        },
        arrow: { color: 'rgba(12,13,18,0.95)' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: 'rgba(13,14,19,0.92)',
          border: '1px solid rgba(255,23,79,0.3)',
          boxShadow: '0 0 80px rgba(255,23,79,0.18), 0 40px 90px rgba(0,0,0,0.7)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: 'rgba(10,11,15,0.94)',
          backdropFilter: 'blur(22px)',
          borderLeft: `1px solid ${border}`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 11,
          backgroundColor: 'rgba(255,255,255,0.04)',
          border: `1px solid ${border}`,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { border: `1px solid ${border}`, backgroundColor: 'rgba(16,17,22,0.85)' },
      },
    },
    MuiCircularProgress: { styleOverrides: { root: { color: '#FF174F' } } },
  },
});
