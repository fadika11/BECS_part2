import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import {
  AppBar, Toolbar, Typography, Tabs, Tab, Box, Container, CssBaseline
} from '@mui/material';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import theme from './theme';
import IntakePage from './pages/IntakePage';
import IssuePage from './pages/IssuePage';
import EmergencyPage from './pages/EmergencyPage';
import ExportsPage from './pages/ExportsPage';

// ---- fixed content size (sync with scripts/launch-app.ps1) ----
const APP_WIDTH = 500;   // e.g., 360px wide
const APP_HEIGHT = 600;  // e.g., 640px tall (content area)

// Small wrapper that centers a fixed-size scrollable frame
function FixedShell({ children }: { children: React.ReactNode }) {
  const APPBAR = 56; // MUI AppBar height (approx)

  return (
    <Box sx={{ height: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
      {/* App bar */}
      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ minHeight: APPBAR }}>
          <BloodtypeIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>BECS</Typography>
          <Box sx={{ ml: 4, flex: 1 }}>
            <NavTabs />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Centered fixed frame */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          py: 2,
          px: 2,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            width: APP_WIDTH,
            height: APP_HEIGHT - APPBAR,  // inner content height; adjust if you tweak APPBAR
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            overflowY: 'auto'
          }}
        >
          <Container maxWidth={false} sx={{ py: 2 }}>
            {children}
          </Container>
        </Box>
      </Box>
    </Box>
  );
}

function NavTabs() {
  const loc = useLocation();

  // Pick the current tab by pathname
  const current =
    loc.pathname.startsWith('/issue')     ? '/issue' :
    loc.pathname.startsWith('/emergency') ? '/emergency' :
    loc.pathname.startsWith('/exports')   ? '/exports' :
    '/'; // default to Intake

  return (
    <Tabs value={current} textColor="inherit" indicatorColor="secondary" sx={{ ml: 4 }}>
      <Tab label="Intake"        value="/"          component={Link} to="/" />
      <Tab label="Routine Issue" value="/issue"     component={Link} to="/issue" />
      <Tab label="Emergency"     value="/emergency" component={Link} to="/emergency" />
      <Tab label="Exports"       value="/exports"   component={Link} to="/exports" />
    </Tabs>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <FixedShell>
          <Routes>
            <Route path="/" element={<IntakePage />} />
            <Route path="/issue" element={<IssuePage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/exports" element={<ExportsPage />} />
          </Routes>
        </FixedShell>
      </BrowserRouter>
    </ThemeProvider>
  );
}
