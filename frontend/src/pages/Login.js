import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Tab, Tabs, ToggleButton, ToggleButtonGroup, InputAdornment,
  IconButton, CircularProgress, Avatar, Divider
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

export default function Login() {
  const [tab, setTab] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    nom: '', email: '', password: '', confirmPassword: ''
  });

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', loginForm);
      login({ nom: data.nom, email: data.email, role: data.role, userId: data.userId }, data.token);
      toast.success(`Bienvenue, ${data.nom}`);
      navigate(data.role === 'ROLE_ADMIN' ? '/dashboard' : '/pointage');
    } catch {
      toast.error('Email ou mot de passe incorrect');
    } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas'); return;
    }
    if (registerForm.password.length < 6) {
      toast.error('Minimum 6 caractères'); return;
    }
    setLoading(true);
    try {
      await api.post('/auth/register', {
        nom: registerForm.nom, email: registerForm.email,
        password: registerForm.password, role: 'ROLE_EMPLOYE'
      });
      toast.success('Compte créé ! Connectez-vous.');
      setTab(0);
      setLoginForm({ email: registerForm.email, password: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur inscription');
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #1d4ed8 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2
    }}>
      {/* Cercles décoratifs */}
      <Box sx={{
        position: 'fixed', top: -100, right: -100, width: 400, height: 400,
        borderRadius: '50%', bgcolor: 'rgba(37,99,235,0.15)', pointerEvents: 'none'
      }} />
      <Box sx={{
        position: 'fixed', bottom: -150, left: -100, width: 500, height: 500,
        borderRadius: '50%', bgcolor: 'rgba(30,58,95,0.3)', pointerEvents: 'none'
      }} />

      <Card sx={{
        width: '100%', maxWidth: 440, borderRadius: 4,
        boxShadow: '0 25px 50px rgba(0,0,0,0.4)', overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.1)', position: 'relative', zIndex: 1
      }}>
        {/* Header */}
        <Box sx={{
          background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)',
          p: 4, textAlign: 'center'
        }}>
          <Box sx={{
            width: 64, height: 64, borderRadius: 3, mx: 'auto', mb: 2,
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <AccessTimeIcon sx={{ fontSize: 32, color: 'white' }} />
          </Box>
          <Typography variant="h5" fontWeight={800} color="white" letterSpacing="-0.5px">
            PointageApp
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mt: 0.5 }}>
            Système de gestion du pointage numérique
          </Typography>
        </Box>

        {/* Tabs */}
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="fullWidth"
          sx={{
            bgcolor: '#f8fafc', borderBottom: '1px solid #e2e8f0',
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.875rem' },
            '& .Mui-selected': { color: '#1e3a5f' },
            '& .MuiTabs-indicator': { backgroundColor: '#1e3a5f', height: 3 }
          }}>
          <Tab icon={<LoginIcon fontSize="small" />} iconPosition="start" label="Connexion" />
          <Tab icon={<PersonAddIcon fontSize="small" />} iconPosition="start" label="Inscription" />
        </Tabs>

        <CardContent sx={{ p: 4 }}>
          {/* LOGIN */}
          {tab === 0 && (
            <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <TextField label="Adresse email" type="email" required fullWidth
                value={loginForm.email}
                onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                placeholder="votre@email.com" />
              <TextField label="Mot de passe" required fullWidth
                type={showPassword ? 'text' : 'password'}
                value={loginForm.password}
                onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  )
                }} />
              <Button type="submit" variant="contained" size="large" fullWidth
                disabled={loading} sx={{ py: 1.5, mt: 0.5, fontSize: '0.95rem' }}>
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Se connecter'}
              </Button>
              <Divider sx={{ my: 0.5 }}>
                <Typography variant="caption" color="text.secondary">ou</Typography>
              </Divider>
              <Typography variant="body2" textAlign="center" color="text.secondary">
                Pas encore de compte ?{' '}
                <Button variant="text" size="small" onClick={() => setTab(1)}
                  sx={{ textTransform: 'none', fontWeight: 600, color: '#2563eb', p: 0, minWidth: 0 }}>
                  Créer un compte
                </Button>
              </Typography>
            </Box>
          )}

          {/* REGISTER */}
          {tab === 1 && (
            <Box component="form" onSubmit={handleRegister} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Nom complet" required fullWidth
                value={registerForm.nom}
                onChange={e => setRegisterForm({ ...registerForm, nom: e.target.value })}
                placeholder="Jean Dupont" />
              <TextField label="Adresse email" type="email" required fullWidth
                value={registerForm.email}
                onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })} />

              <TextField label="Mot de passe" required fullWidth
                type={showPassword ? 'text' : 'password'}
                value={registerForm.password}
                onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })}
                helperText="Minimum 6 caractères"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  )
                }} />
              <TextField label="Confirmer le mot de passe" required fullWidth
                type={showPassword ? 'text' : 'password'}
                value={registerForm.confirmPassword}
                onChange={e => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                error={!!registerForm.confirmPassword && registerForm.password !== registerForm.confirmPassword}
                helperText={registerForm.confirmPassword && registerForm.password !== registerForm.confirmPassword
                  ? 'Les mots de passe ne correspondent pas' : ''} />

              <Button type="submit" variant="contained" size="large" fullWidth
                disabled={loading} sx={{ py: 1.5, mt: 0.5 }}>
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Créer mon compte'}
              </Button>
              <Typography variant="body2" textAlign="center" color="text.secondary">
                Déjà un compte ?{' '}
                <Button variant="text" size="small" onClick={() => setTab(0)}
                  sx={{ textTransform: 'none', fontWeight: 600, color: '#2563eb', p: 0, minWidth: 0 }}>
                  Se connecter
                </Button>
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
