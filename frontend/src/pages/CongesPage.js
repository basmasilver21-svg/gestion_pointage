import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import {
  Box, Card, CardContent, Typography, Button, TextField, MenuItem,
  Chip, Grid, Dialog, DialogTitle, DialogContent, DialogActions,
  List, ListItem, ListItemText, ListItemSecondaryAction, Divider,
  IconButton, Avatar, Fab
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';

const STATUT_COLOR = { EN_ATTENTE: 'warning', VALIDE: 'success', REFUSE: 'error' };
const STATUT_LABEL = { EN_ATTENTE: 'En attente', VALIDE: 'Validé', REFUSE: 'Refusé' };
const TYPES = ['ANNUEL', 'MALADIE', 'SANS_SOLDE', 'MATERNITE', 'AUTRE'];

export default function CongesPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'ROLE_ADMIN';
  const [conges, setConges] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ dateDebut: '', dateFin: '', type: 'ANNUEL', motif: '' });

  const fetchConges = useCallback(async () => {
    try {
      const { data } = await api.get(isAdmin ? '/conges' : '/conges/mes-conges');
      setConges(data);
    } catch { }
  }, [isAdmin]);

  useEffect(() => { fetchConges(); }, [fetchConges]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/conges', form);
      toast.success('Demande envoyée');
      setOpen(false);
      setForm({ dateDebut: '', dateFin: '', type: 'ANNUEL', motif: '' });
      fetchConges();
    } catch { toast.error('Erreur lors de la demande'); }
  };

  const handleDecision = async (id, decision) => {
    try {
      await api.put(`/conges/${id}/decision`, { decision });
      toast.success(decision === 'VALIDE' ? 'Congé validé' : 'Congé refusé');
      fetchConges();
    } catch { toast.error('Erreur'); }
  };

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight="bold">Congés</Typography>
          <Typography variant="body2" color="rgba(255,255,255,0.7)">
            {isAdmin ? 'Gestion des demandes' : 'Mes demandes de congé'}
          </Typography>
        </Box>
        {!isAdmin && (
          <Fab color="primary" size="medium" onClick={() => setOpen(true)}
            sx={{ boxShadow: 3 }}>
            <AddIcon />
          </Fab>
        )}
      </Box>

      {/* Liste */}
      {conges.length === 0 ? (
        <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <BeachAccessIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
            <Typography color="text.secondary">Aucune demande de congé</Typography>
          </CardContent>
        </Card>
      ) : (
        <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
          <List disablePadding>
            {conges.map((c, i) => (
              <React.Fragment key={c.id}>
                {i > 0 && <Divider />}
                <ListItem sx={{ py: 2, px: 3 }}>
                  <Avatar sx={{ bgcolor: 'primary.light', mr: 2 }}>
                    <BeachAccessIcon color="primary" />
                  </Avatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                        {isAdmin && (
                          <Typography variant="subtitle2" fontWeight={600}>{c.user?.nom} —</Typography>
                        )}
                        <Typography variant="body2">{c.dateDebut} → {c.dateFin}</Typography>
                      </Box>
                    }
                    secondary={`${c.type}${c.motif ? ' · ' + c.motif : ''}`}
                  />
                  <ListItemSecondaryAction>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={STATUT_LABEL[c.statut]}
                        color={STATUT_COLOR[c.statut]}
                        size="small"
                      />
                      {isAdmin && c.statut === 'EN_ATTENTE' && (
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <IconButton size="small" color="success"
                            onClick={() => handleDecision(c.id, 'VALIDE')}
                            sx={{ bgcolor: 'success.light' }}>
                            <CheckIcon fontSize="small" />
                          </IconButton>
                          <IconButton size="small" color="error"
                            onClick={() => handleDecision(c.id, 'REFUSE')}
                            sx={{ bgcolor: 'error.light' }}>
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      )}
                    </Box>
                  </ListItemSecondaryAction>
                </ListItem>
              </React.Fragment>
            ))}
          </List>
        </Card>
      )}

      {/* Dialog demande */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Nouvelle demande de congé</DialogTitle>
        <Box component="form" onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="Date début" type="date" required fullWidth
                  value={form.dateDebut}
                  onChange={e => setForm({ ...form, dateDebut: e.target.value })}
                  InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid item xs={6}>
                <TextField label="Date fin" type="date" required fullWidth
                  value={form.dateFin}
                  onChange={e => setForm({ ...form, dateFin: e.target.value })}
                  InputLabelProps={{ shrink: true }} />
              </Grid>
            </Grid>
            <TextField label="Type de congé" select required fullWidth
              value={form.type}
              onChange={e => setForm({ ...form, type: e.target.value })}>
              {TYPES.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
            </TextField>
            <TextField label="Motif (optionnel)" multiline rows={3} fullWidth
              value={form.motif}
              onChange={e => setForm({ ...form, motif: e.target.value })} />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
            <Button onClick={() => setOpen(false)} variant="outlined" sx={{ borderRadius: 2 }}>
              Annuler
            </Button>
            <Button type="submit" variant="contained" sx={{ borderRadius: 2 }}>
              Envoyer
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
