import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import {
  Box, Card, CardContent, Typography, Button, Grid, Chip,
  CircularProgress, Divider, List, ListItem, ListItemText,
  ListItemSecondaryAction, Avatar, Paper, Dialog, DialogTitle,
  DialogContent, IconButton
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import QrCodeIcon from '@mui/icons-material/QrCode';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CloseIcon from '@mui/icons-material/Close';
import { QRCodeSVG } from 'qrcode.react';
import QrScanner from '../components/QrScanner';

const generateQRCode = () => `QR_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;

export default function PointagePage() {
  const [pointageAujourdhui, setPointageAujourdhui] = useState(null);
  const [historique, setHistorique] = useState([]);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(null);
  const [qrCode, setQrCode] = useState(generateQRCode());
  const [scanSimule, setScanSimule] = useState(false);
  const [scanDialogOpen, setScanDialogOpen] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const { data } = await api.get('/pointage/mes-pointages');
      const today = new Date().toISOString().split('T')[0];
      setPointageAujourdhui(data.find(p => p.date === today) || null);
      setHistorique(data.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8));
    } catch { }
  }, []);

  useEffect(() => {
    fetchData();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setLocation({ lat: 33.5731, lng: -7.5898 })
      );
    } else {
      setLocation({ lat: 33.5731, lng: -7.5898 });
    }
    const interval = setInterval(() => { setQrCode(generateQRCode()); setScanSimule(false); }, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleScanSuccess = (scannedText) => {
    setScanDialogOpen(false);
    if (scannedText && scannedText.startsWith('QR_')) {
      setScanSimule(true);
      toast.success('QR Code scanné avec succès !');
    } else {
      toast.error('QR Code invalide — utilisez le code affiché sur cette page');
    }
  };

  const handlePointer = async (type) => {    if (!scanSimule) { toast.error('Veuillez scanner le QR Code d\'abord'); return; }
    setLoading(true);
    try {
      await api.post('/pointage', { type, qrCode, latitude: location?.lat, longitude: location?.lng });
      toast.success(type === 'ENTREE' ? '✓ Entrée enregistrée' : '✓ Sortie enregistrée');
      setScanSimule(false);
      setQrCode(generateQRCode());
      await fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors du pointage');
    } finally {
      setLoading(false);
    }
  };

  const now = new Date();
  const isRetard = now.getHours() >= 9;

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" fontWeight="bold" mb={0.5}>Mon Pointage</Typography>
      <Typography variant="body2" color="rgba(255,255,255,0.7)" mb={3}>
        {now.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </Typography>

      {/* Statut du jour */}
      <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle1" fontWeight={600}>Statut aujourd'hui</Typography>
            {isRetard && !pointageAujourdhui?.heureEntree && (
              <Chip icon={<WarningAmberIcon />} label="Retard potentiel" color="warning" size="small" />
            )}
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e8f5e9', borderRadius: 2 }}>
                <LoginIcon sx={{ color: 'success.main', mb: 0.5 }} />
                <Typography variant="caption" display="block" color="text.secondary">Entrée</Typography>
                <Typography variant="h6" fontWeight="bold" color="success.main">
                  {pointageAujourdhui?.heureEntree || '--:--'}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={6}>
              <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#fff3e0', borderRadius: 2 }}>
                <LogoutIcon sx={{ color: 'warning.main', mb: 0.5 }} />
                <Typography variant="caption" display="block" color="text.secondary">Sortie</Typography>
                <Typography variant="h6" fontWeight="bold" color="warning.main">
                  {pointageAujourdhui?.heureSortie || '--:--'}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
          {pointageAujourdhui?.heuresTravaillees > 0 && (
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
              <AccessTimeIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {pointageAujourdhui.heuresTravaillees.toFixed(1)}h travaillées
              </Typography>
              {pointageAujourdhui.heuresInsuffisantes && (
                <Chip label="< 8h" color="error" size="small" />
              )}
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Géolocalisation */}
      <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 2 }}>
        <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            width: 44, height: 44, borderRadius: 2, bgcolor: '#e8f0fe',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <LocationOnIcon sx={{ color: '#1e3a5f', fontSize: 22 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" fontWeight={600}>Localisation GPS</Typography>
            <Typography variant="caption" color="text.secondary">
              {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : 'Récupération...'}
            </Typography>
          </Box>
          {location && <CheckCircleIcon sx={{ color: '#059669' }} />}
        </CardContent>
      </Card>

      {/* QR Code */}
      <Card sx={{ mb: 2, borderRadius: 3, boxShadow: 2 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box sx={{
              width: 44, height: 44, borderRadius: 2, bgcolor: '#f3e8ff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <QrCodeIcon sx={{ color: '#7c3aed', fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="subtitle2" fontWeight={600}>QR Code Dynamique</Typography>
              <Typography variant="caption" color="text.secondary">Se renouvelle toutes les 30 secondes</Typography>
            </Box>
          </Box>

          {/* Vrai QR Code généré dynamiquement */}
          <Box sx={{
            bgcolor: 'white', borderRadius: 2, p: 2, textAlign: 'center', mb: 2,
            border: '1px solid #e0e0e0', position: 'relative'
          }}>
            {/* Countdown bar */}
            <Box sx={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 3,
              bgcolor: '#e0e0e0', borderRadius: '8px 8px 0 0', overflow: 'hidden'
            }}>
              <Box sx={{
                height: '100%', bgcolor: 'primary.main',
                animation: 'shrink 30s linear infinite',
                '@keyframes shrink': { from: { width: '100%' }, to: { width: '0%' } }
              }} />
            </Box>

            <QRCodeSVG
              value={qrCode}
              size={180}
              bgColor="#ffffff"
              fgColor="#1a1a2e"
              level="H"
              marginSize={2}
              style={{ display: 'block', margin: '0 auto' }}
            />
            <Typography variant="caption" color="text.secondary"
              sx={{ fontFamily: 'monospace', display: 'block', mt: 1, fontSize: '0.65rem' }}>
              Token: {qrCode.substring(0, 24)}...
            </Typography>
            <Typography variant="caption" color="warning.main" sx={{ display: 'block', fontSize: '0.7rem' }}>
              ⏱ Se renouvelle toutes les 30 secondes
            </Typography>
          </Box>

          {scanSimule ? (
            <Button fullWidth variant="outlined" color="success"
              startIcon={<CheckCircleIcon />}
              sx={{ borderRadius: 2, py: 1.2 }}>
              QR Code scanné ✓
            </Button>
          ) : (
            <Grid container spacing={1}>
              <Grid item xs={7}>
                <Button fullWidth variant="contained" color="secondary"
                  startIcon={<QrCodeIcon />}
                  onClick={() => setScanDialogOpen(true)}
                  sx={{ borderRadius: 2, py: 1.2 }}>
                  Scanner avec caméra
                </Button>
              </Grid>
              <Grid item xs={5}>
                <Button fullWidth variant="outlined" color="secondary"
                  onClick={() => { setScanSimule(true); toast.success('Scan simulé'); }}
                  sx={{ borderRadius: 2, py: 1.2, fontSize: '0.75rem' }}>
                  Simuler
                </Button>
              </Grid>
            </Grid>
          )}
        </CardContent>
      </Card>

      {/* Boutons pointage */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6}>
          <Button
            fullWidth variant="contained" color="success" size="large"
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <LoginIcon />}
            disabled={loading || !!pointageAujourdhui?.heureEntree}
            onClick={() => handlePointer('ENTREE')}
            sx={{ py: 2.5, borderRadius: 3, fontSize: '1rem', fontWeight: 'bold', boxShadow: 3 }}>
            Entrée
          </Button>
        </Grid>
        <Grid item xs={6}>
          <Button
            fullWidth variant="contained" color="warning" size="large"
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <LogoutIcon />}
            disabled={loading || !pointageAujourdhui?.heureEntree || !!pointageAujourdhui?.heureSortie}
            onClick={() => handlePointer('SORTIE')}
            sx={{ py: 2.5, borderRadius: 3, fontSize: '1rem', fontWeight: 'bold', boxShadow: 3 }}>
            Sortie
          </Button>
        </Grid>
      </Grid>

      {/* Historique */}
      {historique.length > 0 && (
        <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={600} mb={1}>Historique récent</Typography>
            <List dense disablePadding>
              {historique.map((p, i) => (
                <React.Fragment key={p.id}>
                  {i > 0 && <Divider />}
                  <ListItem disablePadding sx={{ py: 1 }}>
                    <ListItemText
                      primary={p.date}
                      secondary={`${p.heureEntree || '--'} → ${p.heureSortie || '--'}`}
                    />
                    <ListItemSecondaryAction>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        {p.estEnRetard && <Chip label="Retard" color="error" size="small" />}
                        {p.heuresTravaillees > 0 && (
                          <Chip
                            label={`${p.heuresTravaillees.toFixed(1)}h`}
                            color={p.heuresInsuffisantes ? 'warning' : 'success'}
                            size="small"
                          />
                        )}
                      </Box>
                    </ListItemSecondaryAction>
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
          </CardContent>
        </Card>
      )}
      {/* Dialog Scanner QR */}
      <Dialog open={scanDialogOpen} onClose={() => setScanDialogOpen(false)}
        maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <QrCodeIcon color="secondary" />
            <Typography fontWeight={600}>Scanner le QR Code</Typography>
          </Box>
          <IconButton onClick={() => setScanDialogOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pb: 3 }}>
          <Typography variant="body2" color="text.secondary" mb={2} textAlign="center">
            Pointez votre caméra vers le QR Code affiché sur l'écran de pointage
          </Typography>
          <QrScanner
            onScanSuccess={handleScanSuccess}
            onClose={() => setScanDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
