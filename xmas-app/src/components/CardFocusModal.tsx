import { useState } from 'react';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LockIcon from '@mui/icons-material/Lock';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ReplayIcon from '@mui/icons-material/Replay';
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  FormControlLabel,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import type { ActionCard } from '../data/cards';
import { fmtTs } from '../core/strg';
import { CardBackShell } from './cardBacks/CardBackThemes';
import { CARD_BACK_TONES } from './cardBacks/cardBackTones';

interface CardFocusModalProps {
  readonly card: ActionCard | null;
  readonly redeemedAt?: string;
  readonly isSanta: boolean;
  readonly onClose: () => void;
  readonly onRedeem: (cardId: string) => void;
  readonly onRollback: (cardId: string) => void;
}

const SPARKLES = [
  { sx: '-95px', sy: '-75px', delay: '0ms' },
  { sx: '90px', sy: '-80px', delay: '40ms' },
  { sx: '-120px', sy: '10px', delay: '80ms' },
  { sx: '118px', sy: '15px', delay: '60ms' },
  { sx: '-65px', sy: '85px', delay: '90ms' },
  { sx: '70px', sy: '88px', delay: '30ms' },
  { sx: '0px', sy: '-115px', delay: '50ms' },
  { sx: '0px', sy: '105px', delay: '70ms' },
];

function formatLinkLabel(rawUrl: string): string {
  try {
    const host = new URL(rawUrl).hostname.replace(/^www\./, '');
    return `Mehr Infos ansehen (${host})`;
  } catch {
    return rawUrl;
  }
}

function renderDescription(text: string, linkColor: string) {
  const parts = text.split(/(https?:\/\/\S+)/g);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <Link
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.5,
            mt: 0.75,
            color: linkColor,
            fontWeight: 600,
            wordBreak: 'break-word',
          }}
        >
          {formatLinkLabel(part)}
          <OpenInNewIcon sx={{ fontSize: 15 }} />
        </Link>
      );
    }
    return part;
  });
}

export function CardFocusModal({
  card,
  redeemedAt,
  isSanta,
  onClose,
  onRedeem,
  onRollback,
}: CardFocusModalProps) {
  const [confirmed, setConfirmed] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  if (!card) return null;

  const isRedeemed = Boolean(redeemedAt);
  const tone = CARD_BACK_TONES[card.imageName];

  const handleConfirmRedeem = () => {
    if (!confirmed || celebrating) return;
    setCelebrating(true);
    onRedeem(card.id);
    window.setTimeout(() => {
      setCelebrating(false);
      onClose();
    }, 850);
  };

  return (
    <Dialog
      open={Boolean(card)}
      onClose={celebrating ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        backdrop: {
          sx: {
            bgcolor: 'rgba(3, 10, 8, 0.84)',
            backdropFilter: 'blur(7px)',
          },
        },
        paper: {
          className: 'xm-flip-enter',
          sx: {
            m: { xs: 1.5, sm: 3 },
            maxHeight: '92dvh',
            borderRadius: 4,
            overflow: 'auto',
            bgcolor: 'transparent',
            border: '2px solid rgba(217, 181, 99, 0.72)',
            boxShadow: '0 28px 70px rgba(0, 0, 0, 0.68), 0 0 42px rgba(217, 181, 99, 0.18)',
            position: 'relative',
          },
        },
      }}
    >
      {/* Funken-Effekt beim Einlösen */}
      {celebrating && (
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 20,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'rgba(11, 32, 25, 0.28)',
          }}
        >
          {SPARKLES.map((sp, i) => (
            <AutoAwesomeIcon
              key={i}
              sx={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                color: i % 2 === 0 ? '#f5df9d' : '#c43e50',
                fontSize: 28,
                '--sx': sp.sx,
                '--sy': sp.sy,
                animation: `xmSparkleBurst 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${sp.delay} forwards`,
              }}
            />
          ))}
        </Box>
      )}

      <CardBackShell card={card} celebrating={celebrating} onClose={onClose}>
        <Typography
          variant="h4"
          component="h2"
          sx={{
            fontSize: { xs: '1.45rem', sm: '1.75rem' },
            color: tone.headingColor,
            mb: 1.25,
          }}
        >
          {card.backTitle}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: tone.textColor,
            lineHeight: 1.7,
            fontSize: { xs: '0.94rem', sm: '1rem' },
            mb: 2.5,
            whiteSpace: 'pre-line',
            overflowWrap: 'anywhere',
          }}
        >
          {renderDescription(card.description, tone.confirmAccent)}
        </Typography>

        {isRedeemed && redeemedAt ? (
          <Box
            sx={{
              p: 2,
              borderRadius: 3,
              bgcolor: tone.redeemedBg,
              border: `1px solid ${tone.redeemedBorder}`,
              mb: 2,
            }}
          >
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
              <CheckCircleIcon sx={{ color: tone.isDarkBody ? '#88f0c8' : '#2e7d52' }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: tone.redeemedText }}>
                  Dieser Gutschein wurde eingelöst
                </Typography>
                <Typography variant="caption" sx={{ color: tone.redeemedText, opacity: 0.9 }}>
                  Eingelöst am {fmtTs(redeemedAt)} · Karte ist gesperrt
                </Typography>
              </Box>
            </Stack>
          </Box>
        ) : (
          <Box
            sx={{
              p: { xs: 1.75, sm: 2 },
              borderRadius: 3,
              bgcolor: tone.confirmBg,
              border: `1px solid ${tone.confirmBorder}`,
              mb: 2,
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.75 }}>
              <LockIcon sx={{ fontSize: 18, color: tone.confirmAccent }} />
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, color: tone.confirmTitleColor }}
              >
                Bestätigungsfeld · Final einlösen
              </Typography>
            </Stack>

            <Typography variant="caption" sx={{ display: 'block', color: tone.mutedColor, mb: 1, lineHeight: 1.5 }}>
              Jede Unternehmung darf nur einmal eingelöst werden. Löse sie ein, sobald wir zwei
              diesen Ort besucht haben{' '}
              <FavoriteIcon
                aria-label="Herz"
                sx={{
                  fontSize: 14,
                  color: '#c43e50',
                  verticalAlign: 'text-bottom',
                }}
              />
            </Typography>

            <FormControlLabel
              control={
                <Checkbox
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  sx={{
                    color: tone.confirmAccent,
                    '&.Mui-checked': { color: tone.confirmAccent },
                  }}
                />
              }
              label={
                <Typography variant="body2" sx={{ fontWeight: 600, color: tone.headingColor }}>
                  Ja, diese Aktionskarte jetzt final einlösen
                </Typography>
              }
            />
          </Box>
        )}

        <Stack
          direction={{ xs: 'column-reverse', sm: 'row' }}
          spacing={1.25}
          sx={{ justifyContent: 'flex-end' }}
        >
          {isSanta && isRedeemed && (
            <Button
              variant="outlined"
              startIcon={<ReplayIcon />}
              onClick={() => onRollback(card.id)}
              sx={{
                borderColor: '#9e2334',
                color: tone.isDarkBody ? '#ffb3bd' : '#8f1d2d',
                '&:hover': {
                  borderColor: '#c43e50',
                  bgcolor: 'rgba(158, 35, 52, 0.12)',
                },
              }}
            >
              Rollback (Test-Reset)
            </Button>
          )}

          <Button
            variant="outlined"
            onClick={onClose}
            disabled={celebrating}
            sx={{
              borderColor: tone.secondaryBtnBorder,
              color: tone.secondaryBtnColor,
              '&:hover': {
                borderColor: tone.headingColor,
                bgcolor: tone.isDarkBody ? 'rgba(247, 225, 160, 0.08)' : 'rgba(22, 38, 32, 0.06)',
              },
            }}
          >
            {isRedeemed ? 'Schließen' : 'Später einlösen'}
          </Button>

          {!isRedeemed && (
            <Button
              variant="contained"
              disabled={!confirmed || celebrating}
              onClick={handleConfirmRedeem}
              startIcon={<AutoAwesomeIcon />}
              sx={{
                background: tone.primaryBtnBg,
                color: tone.primaryBtnColor ?? (tone.isDarkBody ? '#10201a' : '#faf5eb'),
                fontWeight: 700,
                px: 2.5,
                boxShadow: confirmed ? tone.primaryBtnShadow : 'none',
                '&:hover': {
                  background: tone.primaryBtnHover,
                },
                '&.Mui-disabled': {
                  bgcolor: tone.isDarkBody ? 'rgba(247, 225, 160, 0.12)' : 'rgba(22, 38, 32, 0.14)',
                  color: tone.isDarkBody ? 'rgba(247, 225, 160, 0.36)' : 'rgba(22, 38, 32, 0.42)',
                },
              }}
            >
              {celebrating ? 'Eingelöst!' : 'Final einlösen'}
            </Button>
          )}
        </Stack>
      </CardBackShell>
    </Dialog>
  );
}
