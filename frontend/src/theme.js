import { createTheme } from '@mui/material';

const theme = createTheme({
  palette: {
    primary:   { main: '#1e3a5f', light: '#2d5282', dark: '#152a45', contrastText: '#fff' },
    secondary: { main: '#2563eb', light: '#3b82f6', dark: '#1d4ed8', contrastText: '#fff' },
    success:   { main: '#059669', light: '#d1fae5', dark: '#047857' },
    warning:   { main: '#d97706', light: '#fef3c7', dark: '#b45309' },
    error:     { main: '#dc2626', light: '#fee2e2', dark: '#b91c1c' },
    info:      { main: '#0284c7', light: '#e0f2fe', dark: '#0369a1' },
    background:{ default: '#1e3a5f', paper: '#ffffff' },
    text:      { primary: '#1e293b', secondary: '#64748b', disabled: '#94a3b8' },
    divider:   '#e2e8f0',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif',
    h5: { fontWeight: 700, color: '#ffffff' },
    h6: { fontWeight: 600, color: '#1e293b' },
    subtitle1: { fontWeight: 600 },
    body2: { color: '#64748b' },
  },
  shape: { borderRadius: 10 },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
    '0 4px 6px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.04)',
    '0 10px 15px rgba(0,0,0,0.07), 0 4px 6px rgba(0,0,0,0.04)',
    '0 20px 25px rgba(0,0,0,0.08), 0 10px 10px rgba(0,0,0,0.03)',
    ...Array(20).fill('none'),
  ],
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
          border: '1px solid #e2e8f0',
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.875rem',
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #152a45 0%, #1d4ed8 100%)' }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '& fieldset': { borderColor: '#e2e8f0' },
            '&:hover fieldset': { borderColor: '#2563eb' },
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, fontSize: '0.75rem' }
      }
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            backgroundColor: '#f8fafc',
            color: '#475569',
            fontWeight: 700,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            borderBottom: '2px solid #e2e8f0',
          }
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': { backgroundColor: '#f8fafc' },
          '& .MuiTableCell-root': { borderColor: '#f1f5f9' }
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: 'linear-gradient(180deg, #1e3a5f 0%, #1a3354 100%)',
          borderRight: 'none',
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, #1e3a5f 0%, #2563eb 100%)',
          boxShadow: '0 2px 8px rgba(30,58,95,0.3)',
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 16 }
      }
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px !important',
          textTransform: 'none',
          fontWeight: 600,
          '&.Mui-selected': {
            backgroundColor: '#1e3a5f',
            color: '#fff',
            '&:hover': { backgroundColor: '#152a45' }
          }
        }
      }
    }
  }
});

export default theme;
