import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Box, Drawer, AppBar, Toolbar, Typography, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, IconButton, Avatar,
  Chip, Divider, useMediaQuery, useTheme, Tooltip
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import AssessmentIcon from '@mui/icons-material/Assessment';

const DRAWER_WIDTH = 260;

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const navItems = [
    { path: '/pointage',  label: 'Pointage',   icon: <AccessTimeIcon /> },
    { path: '/conges',    label: 'Congés',      icon: <BeachAccessIcon /> },
    ...(user?.role === 'ROLE_ADMIN' ? [
      { path: '/dashboard', label: 'Dashboard',  icon: <DashboardIcon /> },
      { path: '/rapport',   label: 'Rapport',    icon: <AssessmentIcon /> }
    ] : [])
  ];

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
          <Box sx={{
            width: 38, height: 38, borderRadius: 2,
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <AccessTimeIcon sx={{ color: 'white', fontSize: 20 }} />
          </Box>
          <Typography variant="h6" fontWeight={700} sx={{ color: 'white', letterSpacing: '-0.3px' }}>
            PointageApp
          </Typography>
        </Box>

        {/* User info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5,
          p: 1.5, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.08)' }}>
          <Avatar sx={{
            width: 36, height: 36, fontSize: '0.9rem', fontWeight: 700,
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)'
          }}>
            {user?.nom?.charAt(0)}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" fontWeight={600} sx={{ color: 'white', lineHeight: 1.2 }} noWrap>
              {user?.nom}
            </Typography>
            <Chip
              label={user?.role === 'ROLE_ADMIN' ? 'Admin' : 'Employé'}
              size="small"
              sx={{
                height: 18, fontSize: '0.65rem', fontWeight: 700, mt: 0.3,
                bgcolor: user?.role === 'ROLE_ADMIN' ? 'rgba(37,99,235,0.4)' : 'rgba(5,150,105,0.4)',
                color: 'white', border: 'none'
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* Nav */}
      <List sx={{ flex: 1, p: 1.5, pt: 2 }}>
        <Typography sx={{
          color: '#ffffff', px: 1.5, mb: 1, display: 'block',
          fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase'
        }}>
          Navigation
        </Typography>
        {navItems.map(({ path, label, icon }) => {
          const isActive = location.pathname === path;
          return (
            <ListItem key={path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => { navigate(path); setMobileOpen(false); }}
                sx={{
                  borderRadius: 2, py: 1.2, px: 1.5,
                  bgcolor: isActive ? 'rgba(37,99,235,0.9)' : 'transparent',
                  '&:hover': { bgcolor: isActive ? 'rgba(37,99,235,0.9)' : 'rgba(255,255,255,0.15)' },
                  transition: 'all 0.15s ease'
                }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <span style={{ color: '#ffffff', display: 'flex' }}>{icon}</span>
                </ListItemIcon>
                <ListItemText
                  primary={<span style={{ color: '#ffffff', fontWeight: isActive ? 700 : 500, fontSize: '0.9rem' }}>{label}</span>}
                />
                {isActive && (
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'white' }} />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* Logout */}
      <List sx={{ p: 1.5 }}>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout} sx={{
            borderRadius: 2, py: 1.2,
            '&:hover': { bgcolor: 'rgba(220,38,38,0.2)' }
          }}>
            <ListItemIcon sx={{ minWidth: 36 }}>
              <LogoutIcon sx={{ fontSize: 20, color: '#fca5a5' }} />
            </ListItemIcon>
            <ListItemText primary={<span style={{ color: '#fca5a5', fontWeight: 600, fontSize: '0.9rem' }}>Déconnexion</span>} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f0f4f8' }}>
      {isMobile && (
        <AppBar position="fixed" elevation={0} sx={{ zIndex: theme.zIndex.drawer + 1 }}>
          <Toolbar sx={{ minHeight: 56 }}>
            <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AccessTimeIcon sx={{ fontSize: 20 }} />
              <Typography variant="h6" fontWeight={700}>PointageApp</Typography>
            </Box>
          </Toolbar>
        </AppBar>
      )}

      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? mobileOpen : true}
        onClose={() => setMobileOpen(false)}
        sx={{
          width: DRAWER_WIDTH, flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH, boxSizing: 'border-box',
            background: 'linear-gradient(180deg, #1e3a5f 0%, #1a3354 100%)',
            border: 'none',
          }
        }}>
        {drawerContent}
      </Drawer>

      <Box component="main" sx={{
        flexGrow: 1, p: { xs: 2, md: 3 },
        mt: isMobile ? 7 : 0,
        minHeight: '100vh',
        bgcolor: '#1e3a5f'
      }}>
        <Outlet />
      </Box>
    </Box>
  );
}
