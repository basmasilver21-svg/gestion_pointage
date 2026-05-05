import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import {
  Box, Card, CardContent, Typography, Grid, Avatar, Chip,
  CircularProgress, Alert, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Dialog,
  DialogTitle, DialogContent, IconButton, CardActionArea,
  Button, Divider, List, ListItem, ListItemText
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import WarningIcon from '@mui/icons-material/Warning';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import CloseIcon from '@mui/icons-material/Close';
import InfoIcon from '@mui/icons-material/Info';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';

// Dialog générique pour afficher une liste
function DetailDialog({ open, onClose, title, color, children }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: '1px solid #eee', pb: 2
      }}>
        <Typography variant="h6" fontWeight="bold" color={color}>{title}</Typography>
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent sx={{ pt: 2 }}>{children}</DialogContent>
    </Dialog>
  );
}

function StatCard({ icon, label, value, color, sub, onClick }) {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 2, height: '100%',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': onClick ? { transform: 'translateY(-2px)', boxShadow: 4 } : {}
    }}>
      <CardActionArea onClick={onClick} sx={{ height: '100%', p: 0 }}>
        <CardContent>
          <Box sx={{
            width: 44, height: 44, borderRadius: 2, bgcolor: color,
            display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2
          }}>
            {icon}
          </Box>
          <Typography variant="h4" fontWeight={800} color="text.primary">{value}</Typography>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>{label}</Typography>
          {sub && <Typography variant="caption" color="text.disabled">{sub}</Typography>}
          {onClick && (
            <Typography variant="caption" sx={{ color: '#2563eb', display: 'block', mt: 0.5, fontWeight: 600 }}>
              Voir les détails →
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [pointages, setPointages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // États des dialogs
  const [dialog, setDialog] = useState({ type: null, data: [], loading: false });
  const [profilEmploye, setProfilEmploye] = useState(null);
  const [profilLoading, setProfilLoading] = useState(false);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => setStats(res.data))
      .catch(err => setError('Erreur ' + (err.response?.status || err.message)));
    api.get('/pointage/aujourd-hui')
      .then(res => setPointages(res.data))
      .catch(() => {});
    setLoading(false);
  }, []);

  const openDialog = async (type) => {
    setDialog({ type, data: [], loading: true });
    try {
      const urls = {
        employes: '/admin/employes',
        presents: '/admin/presents',
        retards: '/admin/retards',
        absents: '/admin/absents'
      };
      const { data } = await api.get(urls[type]);
      setDialog({ type, data, loading: false });
    } catch {
      setDialog({ type, data: [], loading: false });
    }
  };

  const closeDialog = () => setDialog({ type: null, data: [], loading: false });

  const voirProfil = async (employe) => {
    setProfilEmploye({ ...employe, pointages: [], conges: [], stats: null });
    setProfilLoading(true);
    try {
      const [pointagesRes, congesRes] = await Promise.all([
        api.get(`/admin/employes/${employe.id}/pointages`),
        api.get(`/admin/employes/${employe.id}/conges`)
      ]);

      const pointagesEmploye = pointagesRes.data;
      const congesEmploye = congesRes.data;

      const presents = pointagesEmploye.filter(p => !p.estEnRetard).length;
      const retards  = pointagesEmploye.filter(p => p.estEnRetard).length;
      const totalH   = pointagesEmploye.reduce((acc, p) => acc + (p.heuresTravaillees || 0), 0);

      setProfilEmploye({
        ...employe,
        pointages: pointagesEmploye.slice(0, 10),
        conges: congesEmploye,
        stats: {
          presents,
          retards,
          totalPointages: pointagesEmploye.length,
          totalConges: congesEmploye.length,
          totalHeures: Math.round(totalH * 10) / 10
        }
      });
    } catch (err) {
      console.error('Erreur profil:', err);
    } finally {
      setProfilLoading(false);
    }
  };

  const dialogTitles = {
    employes: { title: 'Tous les employés', color: '#5c6bc0' },
    presents: { title: 'Présents aujourd\'hui', color: '#43a047' },
    retards: { title: 'Retards aujourd\'hui', color: '#fb8c00' },
    absents: { title: 'Absents aujourd\'hui', color: '#e53935' }
  };

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <CircularProgress size={48} />
    </Box>
  );

  if (error) return (
    <Alert severity="error" sx={{ borderRadius: 2 }}>
      <strong>Accès refusé</strong> — {error}
    </Alert>
  );

  if (!stats) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <CircularProgress size={48} />
    </Box>
  );

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={0.5}>Dashboard Admin</Typography>
      <Typography variant="body2" color="rgba(255,255,255,0.7)" mb={3}>
        Vue d'ensemble en temps réel  -cliquez sur une carte pour voir les details-
      </Typography>

      {/* KPI Cards cliquables */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={6} md={3}>
          <StatCard
            icon={<PeopleIcon sx={{ fontSize: 22, color: '#1e3a5f' }} />}
            label="Total employés" value={stats.totalEmployes} color="#e8f0fe"
            onClick={() => openDialog('employes')} />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard
            icon={<HowToRegIcon sx={{ fontSize: 22, color: '#059669' }} />}
            label="Présents aujourd'hui" value={stats.presentsAujourdhui} color="#d1fae5"
            sub={`Taux: ${stats.tauxPresence}%`}
            onClick={() => openDialog('presents')} />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard
            icon={<WarningIcon sx={{ fontSize: 22, color: '#d97706' }} />}
            label="Retards" value={stats.retardsAujourdhui} color="#fef3c7"
            onClick={() => openDialog('retards')} />
        </Grid>
        <Grid item xs={6} md={3}>
          <StatCard
            icon={<PersonOffIcon sx={{ fontSize: 22, color: '#dc2626' }} />}
            label="Absents" value={stats.absentsAujourdhui} color="#fee2e2"
            onClick={() => openDialog('absents')} />
        </Grid>
      </Grid>

      {/* Graphiques */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>
                Présence (7 derniers jours)
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={stats.presenceParJour}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" name="Présents" fill="#5c6bc0" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>
                Retards (7 derniers jours)
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={stats.retardsParJour}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" name="Retards"
                    stroke="#fb8c00" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Top employés */}
      {stats.topEmployes?.length > 0 && (
        <Card sx={{ borderRadius: 3, boxShadow: 2, mb: 3 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
              Top employés (heures cette semaine)
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.topEmployes} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="nom" type="category" tick={{ fontSize: 11 }} width={110} />
                <Tooltip />
                <Bar dataKey="heures" name="Heures" fill="#43a047" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Tableau pointages du jour */}
      <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600} mb={2}>
            Pointages d'aujourd'hui
          </Typography>
          {pointages.length === 0 ? (
            <Typography color="text.secondary" textAlign="center" py={4}>
              Aucun pointage aujourd'hui
            </Typography>
          ) : (
            <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2 }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                    <TableCell sx={{ fontWeight: 600 }}>Employé</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Entrée</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Sortie</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Heures</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Statut</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pointages.map(p => (
                    <TableRow key={p.id} hover>
                      <TableCell>{p.nomEmploye}</TableCell>
                      <TableCell>{p.heureEntree || '--'}</TableCell>
                      <TableCell>{p.heureSortie || '--'}</TableCell>
                      <TableCell>
                        {p.heuresTravaillees > 0 ? `${p.heuresTravaillees.toFixed(1)}h` : '--'}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                          {p.estEnRetard && <Chip label="Retard" color="error" size="small" />}
                          {p.heuresInsuffisantes && <Chip label="< 8h" color="warning" size="small" />}
                          {!p.estEnRetard && !p.heuresInsuffisantes && p.heureSortie && (
                            <Chip label="OK" color="success" size="small" />
                          )}
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* ===== DIALOGS DÉTAILS ===== */}
      <DetailDialog
        open={dialog.type !== null}
        onClose={closeDialog}
        title={dialog.type ? dialogTitles[dialog.type]?.title : ''}
        color={dialog.type ? dialogTitles[dialog.type]?.color : 'primary'}>

        {dialog.loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : dialog.data.length === 0 ? (
          <Typography color="text.secondary" textAlign="center" py={4}>
            Aucun résultat
          </Typography>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  {/* Colonnes selon le type */}
                  {(dialog.type === 'employes') && <>
                    <TableCell sx={{ fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Nom</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Rôle</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                  </>}
                  {(dialog.type === 'presents' || dialog.type === 'retards') && <>
                    <TableCell sx={{ fontWeight: 600 }}>Employé</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Entrée</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Sortie</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Heures</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Statut</TableCell>
                  </>}
                  {dialog.type === 'absents' && <>
                    <TableCell sx={{ fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Nom</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                  </>}
                </TableRow>
              </TableHead>
              <TableBody>
                {dialog.data.map((item, i) => (
                  <TableRow key={item.id || i} hover>
                    {dialog.type === 'employes' && <>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#5c6bc0', fontSize: '0.8rem' }}>
                            {item.nom?.charAt(0)}
                          </Avatar>
                          {item.nom}
                        </Box>
                      </TableCell>
                      <TableCell>{item.email}</TableCell>
                      <TableCell>
                        <Chip label="Employé" size="small" color="primary" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Button size="small" variant="outlined" color="primary"
                          startIcon={<InfoIcon />}
                          onClick={() => voirProfil(item)}
                          sx={{ borderRadius: 2, textTransform: 'none' }}>
                          Voir infos
                        </Button>
                      </TableCell>
                    </>}
                    {(dialog.type === 'presents' || dialog.type === 'retards') && <>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#43a047', fontSize: '0.8rem' }}>
                            {item.nomEmploye?.charAt(0)}
                          </Avatar>
                          {item.nomEmploye}
                        </Box>
                      </TableCell>
                      <TableCell>{item.heureEntree || '--'}</TableCell>
                      <TableCell>{item.heureSortie || '--'}</TableCell>
                      <TableCell>
                        {item.heuresTravaillees > 0 ? `${item.heuresTravaillees.toFixed(1)}h` : '--'}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          {item.estEnRetard && <Chip label="Retard" color="error" size="small" />}
                          {item.heuresInsuffisantes && <Chip label="< 8h" color="warning" size="small" />}
                          {!item.estEnRetard && !item.heuresInsuffisantes && item.heureSortie &&
                            <Chip label="OK" color="success" size="small" />}
                          {!item.heureSortie && <Chip label="En cours" color="info" size="small" />}
                        </Box>
                      </TableCell>
                    </>}
                    {dialog.type === 'absents' && <>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#e53935', fontSize: '0.8rem' }}>
                            {item.nom?.charAt(0)}
                          </Avatar>
                          {item.nom}
                        </Box>
                      </TableCell>
                      <TableCell>{item.email}</TableCell>
                    </>}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DetailDialog>
      {/* ===== DIALOG PROFIL EMPLOYÉ ===== */}
      <Dialog open={!!profilEmploye} onClose={() => setProfilEmploye(null)}
        maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, borderBottom: '1px solid #eee' }}>
          <IconButton onClick={() => setProfilEmploye(null)} size="small">
            <ArrowBackIcon />
          </IconButton>
          <Typography fontWeight="bold">Profil Employé</Typography>
          <IconButton onClick={() => setProfilEmploye(null)} size="small" sx={{ ml: 'auto' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          {profilEmploye && (
            <Box>
              {/* Info principale */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3,
                p: 3, bgcolor: '#f5f7fa', borderRadius: 3 }}>
                <Avatar sx={{ width: 72, height: 72, bgcolor: '#5c6bc0', fontSize: '1.8rem' }}>
                  {profilEmploye.nom?.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight="bold">{profilEmploye.nom}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    <EmailIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">{profilEmploye.email}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    <BadgeIcon fontSize="small" color="action" />
                    <Chip label="Employé" size="small" color="primary" />
                  </Box>
                </Box>
              </Box>

              {profilLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                  <CircularProgress />
                </Box>
              ) : (
                <Grid container spacing={3}>
                  {/* Statistiques */}
                  <Grid item xs={12}>
                    <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
                      Statistiques globales
                    </Typography>
                    <Grid container spacing={2}>
                      {[
                        { label: 'Présences',     value: profilEmploye.stats?.presents || 0,       color: '#43a047' },
                        { label: 'Retards',        value: profilEmploye.stats?.retards || 0,        color: '#fb8c00' },
                        { label: 'Total heures',   value: `${profilEmploye.stats?.totalHeures || 0}h`, color: '#5c6bc0' },
                        { label: 'Congés',         value: profilEmploye.stats?.totalConges || 0,    color: '#7e57c2' }
                      ].map(s => (
                        <Grid item xs={6} sm={3} key={s.label}>
                          <Paper sx={{ p: 2, textAlign: 'center', borderRadius: 2,
                            borderTop: `3px solid ${s.color}` }}>
                            <Typography variant="h5" fontWeight="bold" color={s.color}>{s.value}</Typography>
                            <Typography variant="caption" color="text.secondary">{s.label}</Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>

                  {/* Derniers pointages */}
                  <Grid item xs={12} md={7}>
                    <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
                      <AccessTimeIcon fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                      Derniers pointages
                    </Typography>
                    {profilEmploye.pointages?.length === 0 ? (
                      <Typography color="text.secondary" variant="body2">Aucun pointage</Typography>
                    ) : (
                      <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 2 }}>
                        <Table size="small">
                          <TableHead>
                            <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                              <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                              <TableCell sx={{ fontWeight: 600 }}>Entrée</TableCell>
                              <TableCell sx={{ fontWeight: 600 }}>Sortie</TableCell>
                              <TableCell sx={{ fontWeight: 600 }}>Statut</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {profilEmploye.pointages.map(p => (
                              <TableRow key={p.id} hover>
                                <TableCell>{p.date}</TableCell>
                                <TableCell>{p.heureEntree || '--'}</TableCell>
                                <TableCell>{p.heureSortie || '--'}</TableCell>
                                <TableCell>
                                  {p.estEnRetard
                                    ? <Chip label="Retard" color="warning" size="small" />
                                    : <Chip label="Présent" color="success" size="small" />}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )}
                  </Grid>

                  {/* Congés */}
                  <Grid item xs={12} md={5}>
                    <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
                      <CalendarMonthIcon fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                      Congés
                    </Typography>
                    {profilEmploye.conges?.length === 0 ? (
                      <Typography color="text.secondary" variant="body2">Aucun congé</Typography>
                    ) : (
                      <List dense disablePadding>
                        {profilEmploye.conges.map(c => (
                          <React.Fragment key={c.id}>
                            <ListItem disablePadding sx={{ py: 0.5 }}>
                              <ListItemText
                                primary={`${c.dateDebut} → ${c.dateFin}`}
                                secondary={c.type}
                              />
                              <Chip
                                label={c.statut === 'VALIDE' ? 'Validé' : c.statut === 'REFUSE' ? 'Refusé' : 'En attente'}
                                color={c.statut === 'VALIDE' ? 'success' : c.statut === 'REFUSE' ? 'error' : 'warning'}
                                size="small"
                              />
                            </ListItem>
                            <Divider />
                          </React.Fragment>
                        ))}
                      </List>
                    )}
                  </Grid>
                </Grid>
              )}
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}
