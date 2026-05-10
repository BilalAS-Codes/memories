import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#8b0e0e', // wax-red
    },
    secondary: {
      main: '#c5a059', // vintage-gold
    },
    background: {
      default: 'transparent',
      paper: '#fdfbf7', // vintage-paper
    },
    text: {
      primary: '#2c1e16', // vintage-ink
      secondary: '#4a3320', // soft-glow
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
