import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LockResetIcon from '@mui/icons-material/LockReset';
import LogoutIcon from '@mui/icons-material/Logout';
import ReplayIcon from '@mui/icons-material/Replay';
import { Box, Button, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import type { RlCode } from '../core/strg';

interface ProgressHeaderProps {
  readonly remaining: number;
  readonly total: number;
  readonly role: RlCode;
  readonly onLock: () => void;
  readonly onResetAll: () => void;
  readonly onReplayFinale: () => void;
}

export function ProgressHeader({
  remaining,
  total,
  role,
  onLock,
  onResetAll,
  onReplayFinale,
}: ProgressHeaderProps) {
  const isSanta = role === 'SNT';
  const redeemedCount = total - remaining;

  return (
    <Box
      component="header"
      sx={{
        position: 'relative',
        zIndex: 2,
        pt: { xs: 2.25, sm: 3.5 },
        pb: { xs: 1.5, sm: 2.5 },
        px: { xs: 2, sm: 3 },
        maxWidth: 1180,
        mx: 'auto',
        width: '100%',
      }}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between', mb: { xs: 1.25, sm: 2 } }}
      >
        <Chip
          icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
          label={isSanta ? 'Weihnachtsmann-Modus' : 'Deine Weihnachts-Karten'}
          size="small"
          sx={{
            bgcolor: isSanta ? 'rgba(158, 35, 52, 0.28)' : 'rgba(217, 181, 99, 0.14)',
            color: isSanta ? '#ffd2d7' : 'primary.light',
            border: isSanta
              ? '1px solid rgba(226, 98, 114, 0.45)'
              : '1px solid rgba(217, 181, 99, 0.32)',
            fontWeight: 600,
            px: 0.5,
          }}
        />

        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          {isSanta && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<ReplayIcon fontSize="small" />}
              onClick={onResetAll}
              disabled={redeemedCount === 0}
              sx={{
                minHeight: 36,
                px: { xs: 1.25, sm: 1.75 },
                fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                borderColor: 'rgba(217, 181, 99, 0.45)',
                color: 'primary.light',
                bgcolor: 'rgba(16, 39, 31, 0.65)',
                '&:hover': {
                  borderColor: 'primary.light',
                  bgcolor: 'rgba(217, 181, 99, 0.14)',
                },
              }}
            >
              Alle zurücksetzen
            </Button>
          )}

          <Tooltip title="Ansicht sperren / Rolle wechseln">
            <IconButton
              aria-label="Ansicht sperren"
              onClick={onLock}
              size="small"
              sx={{
                width: 38,
                height: 38,
                border: '1px solid rgba(250, 245, 235, 0.18)',
                bgcolor: 'rgba(16, 39, 31, 0.65)',
                color: 'text.secondary',
                '&:hover': {
                  color: 'primary.light',
                  borderColor: 'rgba(217, 181, 99, 0.45)',
                },
              }}
            >
              <LogoutIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <Box sx={{ textAlign: 'center' }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontSize: { xs: '1.65rem', sm: '2.35rem', md: '2.65rem' },
            lineHeight: 1.15,
            color: 'text.primary',
            textShadow: '0 2px 18px rgba(0,0,0,0.45)',
            mb: 0.75,
          }}
        >
          5 gemeinsame Momente
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            fontSize: { xs: '0.84rem', sm: '0.96rem' },
            maxWidth: 560,
            mx: 'auto',
            mb: { xs: 1.5, sm: 2 },
          }}
        >
          Wähle eine Karte aus, um deine Überraschung zu entdecken. Jede Karte kannst du einmalig
          einlösen – in beliebiger Reihenfolge.
        </Typography>

        <Stack
          direction="row"
          spacing={1.5}
          useFlexGap
          sx={{ alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.25,
              px: 2,
              py: 0.75,
              borderRadius: 999,
              bgcolor: 'rgba(16, 39, 31, 0.8)',
              border: '1px solid rgba(217, 181, 99, 0.36)',
              boxShadow: '0 6px 18px rgba(0, 0, 0, 0.25)',
            }}
          >
            <Stack direction="row" spacing={0.65} aria-hidden="true">
              {Array.from({ length: total }).map((_, idx) => {
                const isRemainingDot = idx < remaining;
                return (
                  <Box
                    key={idx}
                    sx={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      transition: 'all 0.35s ease',
                      bgcolor: isRemainingDot ? '#e4c271' : 'rgba(250, 245, 235, 0.18)',
                      boxShadow: isRemainingDot ? '0 0 8px rgba(228, 194, 113, 0.65)' : 'none',
                    }}
                  />
                );
              })}
            </Stack>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                color: remaining === 0 ? 'text.secondary' : 'primary.light',
                fontSize: { xs: '0.84rem', sm: '0.9rem' },
              }}
            >
              {remaining} von {total} übrig
            </Typography>
          </Box>

          {remaining === 0 && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<AutoAwesomeIcon fontSize="small" />}
              onClick={onReplayFinale}
              sx={{
                minHeight: 34,
                px: 1.75,
                borderRadius: 999,
                borderColor: 'rgba(245, 223, 157, 0.55)',
                color: 'primary.light',
                bgcolor: 'rgba(217, 181, 99, 0.14)',
                '&:hover': {
                  borderColor: 'primary.light',
                  bgcolor: 'rgba(217, 181, 99, 0.24)',
                },
              }}
            >
              Finale ansehen
            </Button>
          )}

          {isSanta && redeemedCount > 0 && (
            <Typography
              variant="caption"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.5,
                color: 'rgba(255, 210, 215, 0.82)',
              }}
            >
              <LockResetIcon sx={{ fontSize: 15 }} />
              Rollback pro Karte oder gesamt aktiv
            </Typography>
          )}
        </Stack>
      </Box>
    </Box>
  );
}
