import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import ReplayIcon from '@mui/icons-material/Replay';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import { Box, ButtonBase, Chip, IconButton, Tooltip, Typography } from '@mui/material';
import type { ActionCard as ActionCardModel } from '../data/cards';
import { fmtTs } from '../core/strg';

interface ActionCardProps {
  readonly card: ActionCardModel;
  readonly redeemedAt?: string;
  readonly isSanta: boolean;
  readonly onOpen: (card: ActionCardModel) => void;
  readonly onRollback: (cardId: string) => void;
}

export function ActionCard({
  card,
  redeemedAt,
  isSanta,
  onOpen,
  onRollback,
}: ActionCardProps) {
  const isRedeemed = Boolean(redeemedAt);

  return (
    <Box
      sx={{
        position: 'relative',
        height: '100%',
        zIndex: isRedeemed ? 1 : 3,
        transform: isRedeemed ? 'scale(0.94)' : 'scale(1)',
        opacity: isRedeemed ? 0.64 : 1,
        filter: isRedeemed ? 'saturate(0.55)' : 'none',
        transition:
          'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, filter 0.45s ease',
      }}
    >
      <ButtonBase
        onClick={() => onOpen(card)}
        aria-label={
          isRedeemed
            ? `${card.frontTitle} – bereits eingelöst, tippen zum Lesen`
            : `${card.frontTitle} – tippen zum Entdecken und Einlösen`
        }
        className={!isRedeemed ? 'xm-active-glow' : undefined}
        sx={{
          width: '100%',
          height: '100%',
          minHeight: { xs: 148, sm: 215, md: 245 },
          borderRadius: 3.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'space-between',
          textAlign: 'center',
          p: { xs: 1.5, sm: 2.25 },
          position: 'relative',
          overflow: 'hidden',
          background: isRedeemed
            ? 'linear-gradient(160deg, rgba(16, 33, 28, 0.72) 0%, rgba(10, 22, 18, 0.85) 100%)'
            : 'linear-gradient(155deg, rgba(22, 56, 44, 0.96) 0%, rgba(13, 35, 27, 0.98) 58%, rgba(49, 17, 24, 0.95) 100%)',
          border: isRedeemed
            ? '1px solid rgba(250, 245, 235, 0.16)'
            : '1.5px solid rgba(217, 181, 99, 0.56)',
          boxShadow: isRedeemed
            ? '0 4px 14px rgba(0, 0, 0, 0.25)'
            : '0 14px 30px rgba(0, 0, 0, 0.45)',
          transition: 'transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease',
          '&:hover': {
            transform: isRedeemed ? 'translateY(-2px)' : 'translateY(-5px)',
            borderColor: isRedeemed ? 'rgba(217, 181, 99, 0.36)' : 'rgba(245, 223, 157, 0.9)',
          },
          '&:active': {
            transform: 'scale(0.98)',
          },
        }}
      >
        {/* Inneres Gold-Filigran */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: { xs: 6, sm: 9 },
            borderRadius: 2.5,
            border: isRedeemed
              ? '1px dashed rgba(250, 245, 235, 0.12)'
              : '1px solid rgba(217, 181, 99, 0.26)',
            pointerEvents: 'none',
          }}
        />

        {/* Kopfzeile der Vorderseite */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontSize: { xs: '0.66rem', sm: '0.72rem' },
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: isRedeemed ? 'text.secondary' : 'primary.main',
              fontWeight: 600,
            }}
          >
            0{card.order}
          </Typography>

          {isRedeemed ? (
            <Chip
              icon={<CheckCircleOutlineIcon sx={{ fontSize: 13 }} />}
              label="Eingelöst"
              size="small"
              sx={{
                height: 22,
                fontSize: '0.66rem',
                fontWeight: 700,
                bgcolor: 'rgba(89, 169, 123, 0.18)',
                color: '#a9e2c1',
                border: '1px solid rgba(89, 169, 123, 0.38)',
                '& .MuiChip-label': { px: 0.75 },
              }}
            />
          ) : (
            <AutoAwesomeIcon
              sx={{
                fontSize: { xs: 15, sm: 18 },
                color: 'primary.light',
                opacity: 0.85,
              }}
            />
          )}
        </Box>

        {/* Zentraler beschreibender Begriff auf der Vorderseite */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            my: 'auto',
            py: { xs: 0.75, sm: 1.5 },
            px: 0.5,
          }}
        >
          <Typography
            variant="h5"
            component="h2"
            sx={{
              fontSize: { xs: '1.15rem', sm: '1.45rem', md: '1.55rem' },
              fontWeight: 700,
              color: isRedeemed ? 'rgba(250, 245, 235, 0.76)' : 'primary.light',
              lineHeight: 1.2,
              mb: 0.5,
            }}
          >
            {card.frontTitle}
          </Typography>

          <Typography
            variant="caption"
            sx={{
              display: 'block',
              color: 'text.secondary',
              fontSize: { xs: '0.72rem', sm: '0.8rem' },
            }}
          >
            {card.frontHint}
          </Typography>
        </Box>

        {/* Fußzeile: Zeitstempel bei eingelöster Karte oder Touch-Hinweis */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 24,
          }}
        >
          {isRedeemed && redeemedAt ? (
            <Typography
              variant="caption"
              sx={{
                fontSize: { xs: '0.66rem', sm: '0.72rem' },
                color: 'rgba(250, 245, 235, 0.65)',
              }}
            >
              {fmtTs(redeemedAt)}
            </Typography>
          ) : (
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.5,
                color: 'rgba(245, 223, 157, 0.78)',
              }}
            >
              <TouchAppIcon sx={{ fontSize: { xs: 13, sm: 15 } }} />
              <Typography
                variant="caption"
                sx={{ fontSize: { xs: '0.68rem', sm: '0.74rem' }, fontWeight: 500 }}
              >
                Tippen zum Öffnen
              </Typography>
            </Box>
          )}
        </Box>
      </ButtonBase>

      {/* Weihnachtsmann Rollback-Shortcut auf eingelöster Karte */}
      {isSanta && isRedeemed && (
        <Tooltip title="Karte für Tests zurücksetzen (Rollback)">
          <IconButton
            aria-label={`${card.frontTitle} zurücksetzen`}
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onRollback(card.id);
            }}
            sx={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              zIndex: 5,
              width: 32,
              height: 32,
              bgcolor: 'rgba(158, 35, 52, 0.9)',
              color: '#faf5eb',
              border: '1px solid rgba(245, 223, 157, 0.5)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
              '&:hover': {
                bgcolor: 'rgba(196, 62, 80, 0.98)',
              },
            }}
          >
            <ReplayIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}
