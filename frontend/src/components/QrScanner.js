import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import {
  Box, Button, Typography, CircularProgress, Alert
} from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import StopIcon from '@mui/icons-material/Stop';

export default function QrScanner({ onScanSuccess, onClose }) {
  const scannerRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState(null);
  const [starting, setStarting] = useState(false);
  const containerId = 'qr-reader-container';

  const startScan = async () => {
    setError(null);
    setStarting(true);
    try {
      const html5Qrcode = new Html5Qrcode(containerId);
      scannerRef.current = html5Qrcode;

      await html5Qrcode.start(
        { facingMode: 'environment' }, // caméra arrière sur mobile
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          // QR scanné avec succès
          stopScan();
          onScanSuccess(decodedText);
        },
        () => {} // erreur de frame ignorée
      );
      setScanning(true);
    } catch (err) {
      setError('Impossible d\'accéder à la caméra. Vérifiez les permissions.');
    } finally {
      setStarting(false);
    }
  };

  const stopScan = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch { }
      scannerRef.current = null;
    }
    setScanning(false);
  };

  // Nettoyage au démontage
  useEffect(() => {
    return () => { stopScan(); };
  }, []); // eslint-disable-line

  return (
    <Box sx={{ textAlign: 'center' }}>
      {/* Zone caméra */}
      <Box
        id={containerId}
        sx={{
          width: '100%', minHeight: scanning ? 280 : 0,
          borderRadius: 2, overflow: 'hidden',
          border: scanning ? '2px solid' : 'none',
          borderColor: 'primary.main',
          mb: scanning ? 2 : 0
        }}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>
      )}

      {!scanning ? (
        <Button
          fullWidth variant="contained" color="primary" size="large"
          startIcon={starting ? <CircularProgress size={20} color="inherit" /> : <CameraAltIcon />}
          onClick={startScan}
          disabled={starting}
          sx={{ borderRadius: 2, py: 1.5 }}>
          {starting ? 'Démarrage caméra...' : 'Ouvrir la caméra pour scanner'}
        </Button>
      ) : (
        <Box>
          <Typography variant="body2" color="text.secondary" mb={1}>
            Pointez la caméra vers le QR Code affiché sur l'écran
          </Typography>
          <Button
            fullWidth variant="outlined" color="error"
            startIcon={<StopIcon />}
            onClick={() => { stopScan(); onClose && onClose(); }}
            sx={{ borderRadius: 2 }}>
            Annuler le scan
          </Button>
        </Box>
      )}
    </Box>
  );
}
