import type { ReactNode } from 'react';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Chip, IconButton, Stack, Typography } from '@mui/material';
import type { ActionCard } from '../../data/cards';

interface ShellProps {
  readonly card: ActionCard;
  readonly celebrating: boolean;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

function CloseBtn({ onClose, disabled }: { onClose: () => void; disabled: boolean }) {
  return (
    <IconButton
      aria-label="Karte schließen"
      onClick={onClose}
      disabled={disabled}
      sx={{
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 6,
        width: 38,
        height: 38,
        bgcolor: 'rgba(8, 18, 15, 0.72)',
        color: '#faf5eb',
        border: '1px solid rgba(245, 223, 157, 0.38)',
        backdropFilter: 'blur(6px)',
        '&:hover': {
          bgcolor: 'rgba(158, 35, 52, 0.92)',
        },
      }}
    >
      <CloseIcon fontSize="small" />
    </IconButton>
  );
}

/* ------------------------------------------------------------------ */
/* 1. A380 — LUFTHANSA-NAVY & SONNENGELB ÜBER DEN WOLKEN              */
/* ------------------------------------------------------------------ */
function SkyVoyageShell({ card, celebrating, onClose, children }: ShellProps) {
  return (
    <Box
      sx={{
        bgcolor: '#f5f7fb',
        color: '#05164D',
        position: 'relative',
      }}
    >
      {/* Lufthansa Midnight Navy Header */}
      <Box
        sx={{
          position: 'relative',
          pt: 2.25,
          px: { xs: 2, sm: 3 },
          pb: 2.75,
          background:
            'radial-gradient(circle at 85% 12%, rgba(255, 173, 0, 0.18), transparent 52%), linear-gradient(155deg, #04103a 0%, #05164D 62%, #0a2472 100%)',
        }}
      >
        <CloseBtn onClose={onClose} disabled={celebrating} />

        {/* Subtle Festive Stars in Navy Sky */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            top: 18,
            right: 64,
            color: '#FFAD00',
            opacity: 0.7,
            fontSize: '0.85rem',
            letterSpacing: '0.35em',
            pointerEvents: 'none',
          }}
        >
          ✦ ✧
        </Box>

        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1.5, pr: 5 }}>
          <AutoAwesomeIcon sx={{ color: '#FFAD00', fontSize: 18 }} />
          <Typography
            variant="caption"
            sx={{
              color: '#FFAD00',
              letterSpacing: '0.18em',
              fontWeight: 700,
              textTransform: 'uppercase',
            }}
          >
            {card.backHeader ?? card.frontHint}
          </Typography>
        </Stack>

        {/* Panoramic Sky Window Frame */}
        <Box
          sx={{
            position: 'relative',
            height: { xs: 195, sm: 230 },
            borderRadius: 3,
            overflow: 'hidden',
            border: '2px solid rgba(255, 173, 0, 0.72)',
            boxShadow: '0 14px 32px rgba(2, 10, 38, 0.55)',
          }}
        >
          <Box
            component="img"
            src={card.imageSrc}
            alt={card.backTitle}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: card.imagePosition ?? 'center center',
              display: 'block',
            }}
          />
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(5,22,77,0.12) 0%, rgba(5,22,77,0) 55%, rgba(5,22,77,0.72) 100%)',
            }}
          />
          <Chip
            label={card.motifLabel}
            size="small"
            sx={{
              position: 'absolute',
              top: 10,
              left: 10,
              bgcolor: 'rgba(5, 22, 77, 0.86)',
              color: '#FFAD00',
              border: '1px solid rgba(255, 173, 0, 0.65)',
              fontWeight: 700,
            }}
          />
          {card.backCaption && (
            <Typography
              variant="overline"
              sx={{
                position: 'absolute',
                bottom: 8,
                left: 14,
                color: '#ffffff',
                letterSpacing: '0.18em',
                fontWeight: 700,
              }}
            >
              {card.backCaption}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Signature Lufthansa Amber-Gold Accent Bar */}
      <Box
        aria-hidden="true"
        sx={{
          height: 4,
          background: 'linear-gradient(90deg, #05164D 0%, #FFAD00 50%, #05164D 100%)',
        }}
      />

      {/* Crisp Sky-White Body */}
      <Box
        sx={{
          bgcolor: '#f5f7fb',
          px: { xs: 2.25, sm: 3.25 },
          pt: 2.25,
          pb: { xs: 2.25, sm: 3 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* 2. DOBS — KAMINFEUER, LICHTERKETTE & VOLLBILD-POLAROID             */
/* ------------------------------------------------------------------ */
function FairyLightGarland() {
  const bulbs = [
    { x: 30, y: 18, c: '#ffd97d', cls: 'xm-bulb-a' },
    { x: 76, y: 27, c: '#ff7084', cls: 'xm-bulb-b' },
    { x: 126, y: 22, c: '#8cf0b4', cls: 'xm-bulb-a' },
    { x: 176, y: 29, c: '#ffd97d', cls: 'xm-bulb-b' },
    { x: 226, y: 21, c: '#ff7084', cls: 'xm-bulb-a' },
    { x: 276, y: 28, c: '#ffd97d', cls: 'xm-bulb-b' },
    { x: 326, y: 20, c: '#8cf0b4', cls: 'xm-bulb-a' },
    { x: 370, y: 26, c: '#ff7084', cls: 'xm-bulb-b' },
  ];
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 44,
        zIndex: 3,
        pointerEvents: 'none',
      }}
    >
      <svg viewBox="0 0 400 44" width="100%" height="44" preserveAspectRatio="none">
        <path
          d="M 0 10 Q 50 32 100 18 T 200 22 T 300 18 T 400 22"
          fill="none"
          stroke="rgba(217, 181, 99, 0.55)"
          strokeWidth="1.6"
        />
        {bulbs.map((b, i) => (
          <g key={i} className={b.cls}>
            <circle cx={b.x} cy={b.y} r="7.5" fill={b.c} opacity="0.22" />
            <circle cx={b.x} cy={b.y} r="3.8" fill={b.c} />
          </g>
        ))}
      </svg>
    </Box>
  );
}

function CozyPolaroidShell({ card, celebrating, onClose, children }: ShellProps) {
  return (
    <Box
      sx={{
        bgcolor: '#fbf3e6',
        position: 'relative',
      }}
    >
      {/* Warm Candlelit Fireplace Backdrop with Fairy Lights */}
      <Box
        sx={{
          position: 'relative',
          pt: 4.5,
          pb: 3,
          px: { xs: 2.5, sm: 4 },
          overflow: 'hidden',
          background:
            'radial-gradient(circle at 50% 60%, rgba(217, 134, 62, 0.24), transparent 65%), linear-gradient(165deg, #331017 0%, #19291e 100%)',
        }}
      >
        <FairyLightGarland />
        <CloseBtn onClose={onClose} disabled={celebrating} />

        {/* Blurred warm photo ambiance */}
        <Box
          component="img"
          src={card.imageSrc}
          alt=""
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: -20,
            width: 'calc(100% + 40px)',
            height: 'calc(100% + 40px)',
            objectFit: 'cover',
            filter: 'blur(24px) brightness(0.32) sepia(0.25)',
            pointerEvents: 'none',
          }}
        />

        {/* Tactile Polaroid Frame — shows 100% of dobs.JPG uncropped */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            maxWidth: 275,
            mx: 'auto',
            bgcolor: '#fffcf5',
            p: '10px 10px 26px 10px',
            borderRadius: 1.5,
            transform: 'rotate(-1.2deg)',
            boxShadow: '0 18px 40px rgba(0, 0, 0, 0.52), 0 0 0 1px rgba(217, 181, 99, 0.35)',
          }}
        >
          {/* Decorative Golden Clip at Top */}
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              top: -11,
              left: '50%',
              transform: 'translateX(-50%)',
              px: 1.5,
              py: 0.25,
              borderRadius: 99,
              bgcolor: '#9e2334',
              border: '1.5px solid #f5df9d',
              color: '#fdf5df',
              fontSize: '0.62rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              whiteSpace: 'nowrap',
            }}
          >
            ★ {(card.backHeader ?? card.motifLabel).toUpperCase()} ★
          </Box>

          <Box
            sx={{
              width: '100%',
              height: { xs: 250, sm: 290 },
              bgcolor: '#f0e6d6',
              borderRadius: 0.75,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              component="img"
              src={card.imageSrc}
              alt={card.backTitle}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </Box>

          <Typography
            variant="caption"
            sx={{
              display: 'block',
              textAlign: 'center',
              mt: 1,
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: 'italic',
              fontSize: '0.88rem',
              color: '#5a2329',
              fontWeight: 600,
            }}
          >
            {card.backCaption
              ? `♥ ${card.backCaption} ♥`
              : card.frontHint !== card.motifLabel
                ? `♥ ${card.frontHint} ♥`
                : '♥'}
          </Typography>
        </Box>
      </Box>

      {/* Cozy Stitched Parchment Body */}
      <Box
        sx={{
          p: { xs: 1.5, sm: 2 },
          bgcolor: '#fbf3e6',
        }}
      >
        <Box
          sx={{
            p: { xs: 1.75, sm: 2.5 },
            borderRadius: 3,
            border: '1.5px dashed rgba(158, 35, 52, 0.28)',
            bgcolor: 'rgba(255, 252, 245, 0.85)',
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* 3. PINGUINE — EISPALAST-SCHNEEKUGEL & FROST-KRISTALL               */
/* ------------------------------------------------------------------ */
function SnowCrystalIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17M9.5 4.5L12 7L14.5 4.5M9.5 19.5L12 17L14.5 19.5M4.5 10.5L7.5 9.5L6.5 6.5M19.5 13.5L16.5 14.5L17.5 17.5M17.5 6.5L16.5 9.5L19.5 10.5M6.5 17.5L7.5 14.5L4.5 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SnowglobeShell({ card, celebrating, onClose, children }: ShellProps) {
  return (
    <Box sx={{ bgcolor: '#eff7fb', position: 'relative' }}>
      <Box
        sx={{
          position: 'relative',
          pt: 2.5,
          pb: 3,
          px: { xs: 2.25, sm: 3.5 },
          background:
            'radial-gradient(circle at 50% 35%, rgba(138, 212, 237, 0.28), transparent 65%), linear-gradient(170deg, #09222f 0%, #144359 100%)',
          overflow: 'hidden',
        }}
      >
        <CloseBtn onClose={onClose} disabled={celebrating} />

        {/* Floating Ice Crystals */}
        <Box
          className="xm-snow-float"
          sx={{ position: 'absolute', top: 22, left: 22, color: 'rgba(209, 240, 252, 0.72)' }}
        >
          <SnowCrystalIcon size={22} />
        </Box>
        <Box
          className="xm-snow-float"
          sx={{ position: 'absolute', bottom: 26, right: 24, color: 'rgba(245, 223, 157, 0.72)' }}
        >
          <SnowCrystalIcon size={20} />
        </Box>

        {(card.backHeader || card.frontHint !== card.motifLabel) && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              textAlign: 'center',
              color: '#bde6f7',
              letterSpacing: '0.2em',
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            ❄ {(card.backHeader ?? card.frontHint).toUpperCase()} ❄
          </Typography>
        )}

        {/* Snowglobe Arch Frame */}
        <Box
          sx={{
            position: 'relative',
            maxWidth: 260,
            height: { xs: 225, sm: 255 },
            mx: 'auto',
            borderRadius: '130px 130px 24px 24px',
            p: 1,
            background:
              'linear-gradient(145deg, rgba(215, 243, 255, 0.45), rgba(217, 181, 99, 0.35))',
            boxShadow:
              '0 18px 36px rgba(3, 15, 23, 0.55), inset 0 0 18px rgba(255, 255, 255, 0.35)',
          }}
        >
          <Box
            sx={{
              width: '100%',
              height: '100%',
              borderRadius: '122px 122px 18px 18px',
              overflow: 'hidden',
              bgcolor: '#d8ebf4',
            }}
          >
            <Box
              component="img"
              src={card.imageSrc}
              alt={card.backTitle}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </Box>
        </Box>

        {/* Snowglobe Pedestal */}
        <Box
          sx={{
            maxWidth: 185,
            mx: 'auto',
            mt: -0.5,
            py: 0.55,
            px: 2,
            borderRadius: '0 0 14px 14px',
            background: 'linear-gradient(90deg, #8b6a27 0%, #f5df9d 50%, #8b6a27 100%)',
            textAlign: 'center',
            boxShadow: '0 6px 14px rgba(0, 0, 0, 0.4)',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: '#112633',
              fontWeight: 800,
              letterSpacing: '0.14em',
              fontSize: '0.68rem',
            }}
          >
            {(card.backCaption ?? card.motifLabel).toUpperCase()}
          </Typography>
        </Box>
      </Box>

      {/* Frosted Ice Body */}
      <Box
        sx={{
          p: { xs: 2.25, sm: 3.25 },
          background:
            'radial-gradient(circle at 95% 95%, rgba(124, 198, 224, 0.18), transparent 45%), #eff7fb',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* 4. POLARLICHT — DUNKLE STERNENWARTE & NORDLICHT-BRIEF              */
/* ------------------------------------------------------------------ */
function AuroraNightShell({ card, celebrating, onClose, children }: ShellProps) {
  return (
    <Box
      sx={{
        background: 'linear-gradient(165deg, #06131a 0%, #0a201e 55%, #071217 100%)',
        color: '#f7e1a0',
        position: 'relative',
        p: { xs: 1.5, sm: 2 },
      }}
    >
      {/* Animated Aurora Glow Band */}
      <Box
        aria-hidden="true"
        className="xm-aurora-ribbon"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 220,
          background:
            'linear-gradient(120deg, rgba(16, 185, 129, 0.18), rgba(168, 85, 247, 0.16), rgba(45, 212, 191, 0.22), rgba(217, 181, 99, 0.14))',
          filter: 'blur(26px)',
          pointerEvents: 'none',
        }}
      />

      <CloseBtn onClose={onClose} disabled={celebrating} />

      {/* Double Gold Celestial Frame */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          border: '1px solid rgba(217, 181, 99, 0.48)',
          borderRadius: 3,
          p: { xs: 1.75, sm: 2.75 },
          background: 'rgba(6, 18, 22, 0.72)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5, pr: 4 }}
        >
          <Typography
            variant="caption"
            sx={{
              color: '#88f0c8',
              letterSpacing: '0.2em',
              fontWeight: 700,
              fontSize: '0.68rem',
            }}
          >
            ✦ {(card.backHeader ?? card.frontHint).toUpperCase()}
          </Typography>
        </Stack>

        <Box
          sx={{
            position: 'relative',
            height: { xs: 195, sm: 235 },
            borderRadius: 2.5,
            overflow: 'hidden',
            border: '1.5px solid rgba(136, 240, 200, 0.45)',
            boxShadow: '0 0 28px rgba(45, 212, 191, 0.2)',
            mb: 2.75,
          }}
        >
          <Box
            component="img"
            src={card.imageSrc}
            alt={card.backTitle}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: card.imagePosition ?? 'center center',
              display: 'block',
            }}
          />
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(6,19,26,0.12) 0%, rgba(6,19,26,0) 55%, rgba(6,19,26,0.78) 100%)',
            }}
          />
          {(card.backCaption || card.motifLabel !== card.frontHint) && (
            <Typography
              variant="overline"
              sx={{
                position: 'absolute',
                bottom: 8,
                left: 14,
                color: '#f7e1a0',
                letterSpacing: '0.18em',
                fontWeight: 700,
              }}
            >
              ✦ {card.backCaption ?? card.motifLabel}
            </Typography>
          )}
        </Box>

        {/* Christmas Star Divider */}
        <Box
          aria-hidden="true"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            mb: 1.75,
          }}
        >
          <Box sx={{ flex: 1, height: '1px', bgcolor: 'rgba(217, 181, 99, 0.32)' }} />
          <Typography sx={{ color: '#f7e1a0', fontSize: '1rem', lineHeight: 1 }}>✦</Typography>
          <Box sx={{ flex: 1, height: '1px', bgcolor: 'rgba(217, 181, 99, 0.32)' }} />
        </Box>

        {children}
      </Box>
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* 5. ROCHEN — VERSIEGELTER WEIHNACHTSSCHATZ & PERGAMENT-BRIEF        */
/* ------------------------------------------------------------------ */
function WaxSealSvg() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        bottom: -18,
        right: 18,
        zIndex: 4,
        width: 56,
        height: 56,
        filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))',
      }}
    >
      <svg viewBox="0 0 64 64" width="56" height="56">
        <defs>
          <radialGradient id="waxGrad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#cf364a" />
            <stop offset="65%" stopColor="#8d1727" />
            <stop offset="100%" stopColor="#5a0c17" />
          </radialGradient>
        </defs>
        <path
          d="M32 3 C37 3 41 6 46 7 C51 8 55 12 57 17 C59 22 61 27 60 32 C61 37 59 42 57 47 C55 52 51 56 46 57 C41 58 37 61 32 61 C27 61 23 58 18 57 C13 56 9 52 7 47 C5 42 3 37 4 32 C3 27 5 22 7 17 C9 12 13 8 18 7 C23 6 27 3 32 3 Z"
          fill="url(#waxGrad)"
          stroke="#f5df9d"
          strokeWidth="1.2"
        />
        <circle cx="32" cy="32" r="19" fill="none" stroke="rgba(245, 223, 157, 0.45)" strokeWidth="1" />
        <path
          d="M32 18 L35 28 L45 31 L35 34 L32 44 L29 34 L19 31 L29 28 Z"
          fill="#f5df9d"
        />
      </svg>
    </Box>
  );
}

function ParchmentSealShell({ card, celebrating, onClose, children }: ShellProps) {
  return (
    <Box
      sx={{
        p: { xs: 1.25, sm: 1.75 },
        background: 'linear-gradient(155deg, #103224 0%, #0a2117 100%)',
        position: 'relative',
      }}
    >
      <CloseBtn onClose={onClose} disabled={celebrating} />

      {/* Antique Gold-Bordered Parchment Inner Sheet */}
      <Box
        sx={{
          borderRadius: 3,
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #faf1de 0%, #f2e4c7 100%)',
          border: '2px solid rgba(217, 181, 99, 0.72)',
          boxShadow: 'inset 0 0 28px rgba(139, 98, 36, 0.14)',
        }}
      >
        <Box sx={{ position: 'relative', p: { xs: 1.5, sm: 2.25 }, pb: 0 }}>
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              color: '#735321',
              letterSpacing: '0.18em',
              fontWeight: 700,
              mb: 1,
              pr: 4,
              textTransform: 'uppercase',
            }}
          >
            {card.backHeader ?? card.frontHint}
          </Typography>

          <Box sx={{ position: 'relative' }}>
            <Box
              sx={{
                height: { xs: 190, sm: 230 },
                borderRadius: 2.5,
                overflow: 'hidden',
                border: '2px solid rgba(181, 138, 56, 0.65)',
                boxShadow: '0 10px 24px rgba(34, 24, 10, 0.25)',
                position: 'relative',
              }}
            >
              <Box
                component="img"
                src={card.imageSrc}
                alt={card.backTitle}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: card.imagePosition ?? 'center center',
                  display: 'block',
                }}
              />
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(16,50,36,0.08) 0%, rgba(16,50,36,0) 60%, rgba(16,50,36,0.58) 100%)',
                }}
              />
              {(card.backCaption || card.motifLabel !== card.frontHint) && (
                <Typography
                  variant="overline"
                  sx={{
                    position: 'absolute',
                    bottom: 8,
                    left: 14,
                    color: '#faf1de',
                    letterSpacing: '0.16em',
                    fontWeight: 700,
                  }}
                >
                  {card.backCaption ?? card.motifLabel}
                </Typography>
              )}
            </Box>

            <WaxSealSvg />
          </Box>
        </Box>

        <Box sx={{ p: { xs: 2, sm: 3 }, pt: { xs: 2.75, sm: 3.25 } }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export function CardBackShell(props: ShellProps) {
  switch (props.card.imageName) {
    case 'a380.jpg':
      return <SkyVoyageShell {...props} />;
    case 'dobs.JPG':
      return <CozyPolaroidShell {...props} />;
    case 'pinguine.jpg':
      return <SnowglobeShell {...props} />;
    case 'polarlicht.jpg':
      return <AuroraNightShell {...props} />;
    case 'rochen.jpg':
      return <ParchmentSealShell {...props} />;
  }
}
