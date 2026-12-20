import { useState } from 'react';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import type { RlCode } from '../core/strg';
import { gtHnt, isRdy, vrfTk } from '../core/xgm';

interface VltGateProps {
  readonly onAck: (rl: RlCode) => void;
}

export function VltGate({ onAck }: VltGateProps) {
  const [val, setVal] = useState('');
  const [showTxt, setShowTxt] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [busy, setBusy] = useState(false);

  const ready = isRdy();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) {
      setErr('Die Zugangsschlüssel sind noch nicht hinterlegt.');
      setShakeKey((k) => k + 1);
      return;
    }
    if (!val.trim()) {
      setErr('Bitte gib dein geheimes Wort ein.');
      setShakeKey((k) => k + 1);
      return;
    }

    setBusy(true);
    setErr(null);
    try {
      const rl = await vrfTk(val);
      if (rl) {
        onAck(rl);
      } else {
        setErr('Das war leider nicht das richtige Wort. Versuch es noch einmal.');
        setShakeKey((k) => k + 1);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4,
        position: 'relative',
        zIndex: 2,
      }}
      data-h={gtHnt()}
    >
      <Card
        key={shakeKey}
        className={shakeKey > 0 && err ? 'xm-shake' : undefined}
        sx={{
          width: '100%',
          maxWidth: 420,
          background:
            'linear-gradient(155deg, rgba(16, 42, 33, 0.94) 0%, rgba(10, 26, 20, 0.97) 100%)',
          border: '1px solid rgba(217, 181, 99, 0.38)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(217, 181, 99, 0.08)',
          backdropFilter: 'blur(12px)',
          borderRadius: 4,
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              mx: 'auto',
              mb: 2.5,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                'radial-gradient(circle, rgba(217, 181, 99, 0.24) 0%, rgba(158, 35, 52, 0.22) 100%)',
              border: '1px solid rgba(217, 181, 99, 0.5)',
              color: 'primary.light',
            }}
          >
            <AutoAwesomeIcon fontSize="medium" />
          </Box>

          <Typography
            variant="overline"
            sx={{
              display: 'block',
              textAlign: 'center',
              color: 'primary.main',
              letterSpacing: '0.2em',
              mb: 0.5,
            }}
          >
            Weihnachts-Überraschung
          </Typography>

          <Typography
            variant="h4"
            component="h1"
            sx={{
              textAlign: 'center',
              fontSize: { xs: '1.75rem', sm: '2rem' },
              mb: 1,
              color: 'text.primary',
            }}
          >
            Frohe Weihnachten
          </Typography>

          <Typography
            variant="body2"
            sx={{
              textAlign: 'center',
              color: 'text.secondary',
              mb: 3,
              lineHeight: 1.6,
            }}
          >
            Hinter diesem Schloss warten 5 gemeinsame Momente auf dich. Gib dein geheimes Codewort
            ein, um die Karten zu öffnen.
          </Typography>

          {!ready && (
            <Alert
              severity="info"
              sx={{
                mb: 2.5,
                bgcolor: 'rgba(217, 181, 99, 0.1)',
                color: 'primary.light',
                border: '1px solid rgba(217, 181, 99, 0.28)',
                '& .MuiAlert-icon': { color: 'primary.main' },
              }}
            >
              Hinweis: Zugangsschlüssel müssen noch in der Konfiguration hinterlegt werden.
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              fullWidth
              type={showTxt ? 'text' : 'password'}
              label="Geheimes Codewort"
              value={val}
              onChange={(e) => {
                setVal(e.target.value);
                if (err) setErr(null);
              }}
              autoFocus
              autoComplete="off"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={showTxt ? 'Codewort verbergen' : 'Codewort anzeigen'}
                        onClick={() => setShowTxt((s) => !s)}
                        edge="end"
                        size="small"
                      >
                        {showTxt ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                mb: err ? 1.5 : 2.5,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  bgcolor: 'rgba(6, 18, 14, 0.55)',
                },
              }}
            />

            {err && (
              <Typography
                variant="caption"
                role="alert"
                sx={{
                  display: 'block',
                  color: '#ff9aa6',
                  mb: 2,
                  textAlign: 'center',
                }}
              >
                {err}
              </Typography>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={busy}
              sx={{
                py: 1.4,
                fontSize: '1rem',
                background: 'linear-gradient(135deg, #b52a3d 0%, #861827 100%)',
                color: '#faf5eb',
                border: '1px solid rgba(245, 223, 157, 0.35)',
                boxShadow: '0 8px 22px rgba(134, 24, 39, 0.45)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #c63247 0%, #961c2c 100%)',
                },
              }}
            >
              {busy ? 'Wird geprüft…' : 'Geschenk öffnen'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
