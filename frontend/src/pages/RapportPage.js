import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import {
  Box, Card, CardContent, Typography, Grid, TextField, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Chip, CircularProgress, Tooltip, ToggleButton, ToggleButtonGroup,
  Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Avatar,
  Collapse
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DownloadIcon from '@mui/icons-material/Download';
import FilterListIcon from '@mui/icons-material/FilterList';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import toast from 'react-hot-toast';

const STATUT_CONFIG = {
  PRESENT: { label: 'Présent', color: 'success' },
  RETARD:  { label: 'Retard',  color: 'warning' },
  ABSENT:  { label: 'Absent',  color: 'error'   }
};

export default function RapportPage() {
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
  const todayStr = today.toISOString().split('T')[0];

  const [dateDebut, setDateDebut] = useState(firstDay);
  const [dateFin, setDateFin]     = useState(todayStr);
  const [rapport, setRapport]     = useState([]);
  const [employes, setEmployes]   = useState([]);
  const [loading, setLoading]     = useState(false);
  const [filtre, setFiltre]       = useState('TOUS');
  const [search, setSearch]       = useState('');
  const [expanded, setExpanded]   = useState({});
  const [deleteDialog, setDeleteDialog] = useState({ open: false, employe: null });
  const [refresh, setRefresh]     = useState(0);

  const fetchRapport = useCallback(async () => {
    setLoading(true);
    try {
      const [rapportRes, employesRes] = await Promise.all([
        api.get(`/admin/rapport?dateDebut=${dateDebut}&dateFin=${dateFin}`),
        api.get('/admin/employes')
      ]);
      setRapport(rapportRes.data);
      setEmployes(employesRes.data);
    } catch { }
    finally { setLoading(false); }
  }, [dateDebut, dateFin]);

  useEffect(() => { fetchRapport(); }, [fetchRapport, refresh]);

  // Grouper le rapport par employé
  const rapportParEmploye = employes
    .filter(e => e.nom.toLowerCase().includes(search.toLowerCase()))
    .map(employe => {
      const lignes = rapport.filter(r => r.email === employe.email);
      const filtrees = filtre === 'TOUS' ? lignes : lignes.filter(r => r.statut === filtre);
      return {
        employe, lignes: filtrees, total: lignes.length,
        presents: lignes.filter(r => r.statut === 'PRESENT').length,
        retards:  lignes.filter(r => r.statut === 'RETARD').length,
        absents:  lignes.filter(r => r.statut === 'ABSENT').length
      };
    })
    .filter(({ lignes }) => filtre === 'TOUS' || lignes.length > 0);

  const toggleExpand = (email) => setExpanded(prev => ({ ...prev, [email]: !prev[email] }));

  const handleDelete = async () => {
    try {
      await api.delete(`/admin/employes/${deleteDialog.employe.id}`);
      toast.success(`${deleteDialog.employe.nom} supprimé`);
      setDeleteDialog({ open: false, employe: null });
      fetchRapport();
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  // Stats globales
  const totalPresents = rapport.filter(r => r.statut === 'PRESENT').length;
  const totalRetards  = rapport.filter(r => r.statut === 'RETARD').length;
  const totalAbsents  = rapport.filter(r => r.statut === 'ABSENT').length;

  // Export CSV
  const exportCSV = () => {
    const headers = ['Nom', 'Email', 'Date', 'Entrée', 'Sortie', 'Heures', 'Statut'];
    const rows = rapport.map(r => [r.nom, r.email, r.date, r.heureEntree, r.heureSortie, r.heuresTravaillees, r.statut]);
    const csv = [headers, ...rows].map(r => r.join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `rapport_${dateDebut}_${dateFin}.csv`;
    a.click();
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={0.5}>Rapport de Pointage</Typography>
      <Typography variant="body2" color="rgba(255,255,255,0.7)" mb={3}>
        Suivi mensuel 
      </Typography>

      {/* Filtres */}
      <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', mb: 3, border: 'none' }}>
        <CardContent sx={{ p: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={3}>
              <TextField label="Date début" type="date" fullWidth size="small"
                value={dateDebut} onChange={e => setDateDebut(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#f8fafc' } }} />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField label="Date fin" type="date" fullWidth size="small"
                value={dateFin} onChange={e => setDateFin(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#f8fafc' } }} />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField placeholder="Rechercher un employé..." size="small" fullWidth
                value={search} onChange={e => setSearch(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#f8fafc' } }}
                InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.disabled' }} fontSize="small" /> }} />
            </Grid>
            <Grid item xs={6} sm={2}>
              <Button fullWidth variant="contained" startIcon={<FilterListIcon />}
                onClick={() => setRefresh(r => r + 1)}
                sx={{ borderRadius: 2, py: 1 }}>
                Filtrer
              </Button>
            </Grid>
            <Grid item xs={6} sm={1}>
              <Tooltip title="Exporter CSV">
                <Button fullWidth variant="outlined" onClick={exportCSV}
                  sx={{ borderRadius: 2, borderColor: '#e2e8f0', color: '#64748b',
                    '&:hover': { borderColor: '#1e3a5f', color: '#1e3a5f' } }}>
                  <DownloadIcon />
                </Button>
              </Tooltip>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Stats globales */}
      <Grid container spacing={2} mb={3}>
        {[
          { label: 'Employés', value: employes.length, color: '#1e3a5f', icon: '👥' },
          { label: 'Présences', value: totalPresents,  color: '#059669', icon: '✓' },
          { label: 'Retards',   value: totalRetards,   color: '#d97706', icon: '⚠' },
          { label: 'Absences',  value: totalAbsents,   color: '#dc2626', icon: '✗' }
        ].map(s => (
          <Grid item xs={6} md={3} key={s.label}>
            <Card sx={{ borderRadius: 3, border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)', bgcolor: 'white' }}>
              <CardContent sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" fontWeight={800} color={s.color}>{s.value}</Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>{s.label}</Typography>
                  </Box>
                  <Typography sx={{ fontSize: '1.8rem' }}>{s.icon}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Filtre statut */}
      <Box sx={{ mb: 2 }}>
        <ToggleButtonGroup value={filtre} exclusive
          onChange={(_, v) => v && setFiltre(v)} size="small"
          sx={{
            bgcolor: 'white', borderRadius: 2, p: 0.5,
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            '& .MuiToggleButton-root': {
              border: 'none', borderRadius: '8px !important',
              px: 2.5, py: 1, fontWeight: 600, color: '#64748b',
              '&.Mui-selected': { bgcolor: '#1e3a5f', color: 'white' },
              '&:hover': { bgcolor: '#f1f5f9' }
            }
          }}>
          <ToggleButton value="TOUS">Tous</ToggleButton>
          <ToggleButton value="PRESENT">Présents</ToggleButton>
          <ToggleButton value="RETARD">Retards</ToggleButton>
          <ToggleButton value="ABSENT">Absents</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Liste employés avec détails */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {rapportParEmploye.map(({ employe, lignes, presents, retards, absents }) => (
            <Card key={employe.id} sx={{ borderRadius: 3, boxShadow: 2 }}>
              {/* En-tête employé */}
              <CardContent sx={{ pb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: '#5c6bc0', width: 44, height: 44, fontSize: '1.1rem' }}>
                    {employe.nom?.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" fontWeight={700}>{employe.nom}</Typography>
                    <Typography variant="caption" color="text.secondary">{employe.email}</Typography>
                  </Box>

                  {/* Mini stats */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip label={`✓ ${presents}`} color="success" size="small" variant="outlined" />
                    <Chip label={`⚠ ${retards}`}  color="warning" size="small" variant="outlined" />
                    <Chip label={`✗ ${absents}`}  color="error"   size="small" variant="outlined" />
                  </Box>

                  {/* Bouton supprimer */}
                  <Tooltip title="Supprimer cet employé">
                    <IconButton color="error" size="small"
                      onClick={() => setDeleteDialog({ open: true, employe })}
                      sx={{ bgcolor: 'error.light', '&:hover': { bgcolor: 'error.main', color: 'white' } }}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>

                  {/* Bouton expand */}
                  <IconButton size="small" onClick={() => toggleExpand(employe.email)}>
                    {expanded[employe.email] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </IconButton>
                </Box>
              </CardContent>

              {/* Détails pointages */}
              <Collapse in={!!expanded[employe.email]}>
                <TableContainer component={Paper} elevation={0}>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                        <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Entree</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Sortie</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Heures</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Statut</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {lignes.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} align="center" sx={{ color: 'text.secondary', py: 2 }}>
                            Aucun pointage sur cette periode
                          </TableCell>
                        </TableRow>
                      ) : lignes.map((r, i) => (
                        <TableRow key={i} hover sx={{
                          bgcolor: r.statut === 'ABSENT' ? '#fff5f5' :
                                   r.statut === 'RETARD' ? '#fffde7' : 'inherit'
                        }}>
                          <TableCell>
                            {new Date(r.date).toLocaleDateString('fr-FR', {
                              weekday: 'short', day: '2-digit', month: '2-digit'
                            })}
                          </TableCell>
                          <TableCell>{r.heureEntree || '--'}</TableCell>
                          <TableCell>{r.heureSortie || '--'}</TableCell>
                          <TableCell>
                            {r.heuresTravaillees > 0 ? (
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <Typography variant="body2">{r.heuresTravaillees}h</Typography>
                                {r.heuresInsuffisantes && (
                                  <Chip label="<8h" size="small" color="warning" sx={{ height: 18, fontSize: '0.65rem' }} />
                                )}
                              </Box>
                            ) : '--'}
                          </TableCell>
                          <TableCell>
                            <Chip label={STATUT_CONFIG[r.statut]?.label}
                              color={STATUT_CONFIG[r.statut]?.color}
                              size="small" sx={{ fontWeight: 600 }} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Collapse>
            </Card>
          ))}
        </Box>
      )}

      {/* Dialog confirmation suppression */}
      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, employe: null })}
        PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'error.main' }}>
          <WarningAmberIcon /> Confirmer la suppression
        </DialogTitle>
        <DialogContent>
          <Typography>
            Voulez-vous vraiment supprimer l'employe <strong>{deleteDialog.employe?.nom}</strong> ?
          </Typography>
          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
            Tous ses pointages et conges seront egalement supprimes. Cette action est irreversible.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button onClick={() => setDeleteDialog({ open: false, employe: null })}
            variant="outlined" sx={{ borderRadius: 2 }}>
            Annuler
          </Button>
          <Button onClick={handleDelete} variant="contained" color="error" sx={{ borderRadius: 2 }}>
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
