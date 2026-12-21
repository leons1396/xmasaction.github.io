import { useEffect, useRef, useState } from 'react';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Box, Button, IconButton, Modal, Stack, Typography } from '@mui/material';

interface GrandFinaleOverlayProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  twinkle: boolean;
  drag: number;
  gravity: number;
  splitOnEnd: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  palette: readonly string[];
  kind: 'chrysanthemum' | 'ring' | 'star' | 'heart';
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface GlowOrb {
  xRatio: number;
  yRatio: number;
  radius: number;
  color: string;
  phase: number;
  speed: number;
}

const PALETTES: readonly (readonly string[])[] = [
  ['#f5df9d', '#ffd166', '#fff7dc', '#d9a441'],
  ['#ff758f', '#f5df9d', '#e63956', '#fff0f3'],
  ['#72efdd', '#f5df9d', '#6fe3a8', '#e9fff8'],
  ['#ffd166', '#ff8fa3', '#bde0fe', '#ffffff'],
];

const GLOW_ORBS: readonly GlowOrb[] = [
  { xRatio: 0.22, yRatio: 0.3, radius: 140, color: 'rgba(245, 223, 157, 0.08)', phase: 0, speed: 0.025 },
  { xRatio: 0.78, yRatio: 0.28, radius: 160, color: 'rgba(226, 73, 91, 0.08)', phase: 2.1, speed: 0.02 },
  { xRatio: 0.5, yRatio: 0.52, radius: 190, color: 'rgba(111, 227, 168, 0.06)', phase: 4.2, speed: 0.022 },
];

const PRE_SHOW_MS = 4600;

function FinaleStarCrest() {
  const orbitAngles = [0, 72, 144, 216, 288];
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'relative',
        width: { xs: 112, sm: 132 },
        height: { xs: 112, sm: 132 },
        mx: 'auto',
        mb: 2.25,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Rotating Gold Filigree Halo with 5 Star Gems */}
      <Box
        className="xm-halo-spin"
        sx={{
          position: 'absolute',
          inset: 0,
        }}
      >
        <svg viewBox="0 0 140 140" width="100%" height="100%">
          <circle
            cx="70"
            cy="70"
            r="58"
            fill="none"
            stroke="rgba(245, 223, 157, 0.36)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <circle
            cx="70"
            cy="70"
            r="46"
            fill="none"
            stroke="rgba(217, 181, 99, 0.25)"
            strokeWidth="1"
          />
          {orbitAngles.map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const gx = 70 + Math.cos(rad) * 58;
            const gy = 70 + Math.sin(rad) * 58;
            return (
              <g key={deg}>
                <circle cx={gx} cy={gy} r="6.5" fill="rgba(245, 223, 157, 0.25)" />
                <circle cx={gx} cy={gy} r="3.4" fill="#f5df9d" />
              </g>
            );
          })}
        </svg>
      </Box>

      {/* Center 8-Point Christmas Star */}
      <svg
        width="68"
        height="68"
        viewBox="0 0 64 64"
        style={{ filter: 'drop-shadow(0 0 18px rgba(245, 223, 157, 0.65))' }}
      >
        <defs>
          <radialGradient id="finaleStar" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fff9e6" />
            <stop offset="55%" stopColor="#f5df9d" />
            <stop offset="100%" stopColor="#c59436" />
          </radialGradient>
        </defs>
        <path
          d="M32 3 L37.5 23.5 L58 29 L37.5 34.5 L32 55 L26.5 34.5 L6 29 L26.5 23.5 Z"
          fill="url(#finaleStar)"
        />
        <path
          d="M32 13 L35 26 L48 29 L35 32 L32 45 L29 32 L16 29 L29 26 Z"
          fill="#fffdf4"
          opacity="0.72"
        />
      </svg>
    </Box>
  );
}

function GrandFinaleStage({ onClose }: { readonly onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showCard, setShowCard] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < 65; i++) {
        const sx = ((i * 197) % 100) * (width / 100);
        const sy = ((i * 313) % 100) * (height / 100);
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + (i % 3) * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(245, 223, 157, 0.75)' : 'rgba(255, 250, 238, 0.45)';
        ctx.fill();
      }
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];
    const stars: ShootingStar[] = [];

    const addSpark = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      color: string,
      opts?: Partial<Pick<Spark, 'maxLife' | 'size' | 'twinkle' | 'drag' | 'gravity' | 'splitOnEnd'>>
    ) => {
      sparks.push({
        x,
        y,
        vx,
        vy,
        life: 0,
        maxLife: opts?.maxLife ?? 54 + Math.random() * 30,
        size: opts?.size ?? 1.5 + Math.random() * 2.1,
        color,
        twinkle: opts?.twinkle ?? Math.random() > 0.4,
        drag: opts?.drag ?? 0.984,
        gravity: opts?.gravity ?? 0.042,
        splitOnEnd: opts?.splitOnEnd ?? false,
      });
    };

    const explode = (
      x: number,
      y: number,
      palette: readonly string[],
      kind: Rocket['kind']
    ) => {
      const mobile = width < 640;

      if (kind === 'heart') {
        const pts = mobile ? 52 : 76;
        const scale = mobile ? 0.21 : 0.29;
        for (let i = 0; i < pts; i++) {
          const t = (Math.PI * 2 * i) / pts;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          addSpark(x, y, hx * scale, hy * scale, palette[i % palette.length], {
            maxLife: 76 + Math.random() * 22,
            size: 2.3,
            drag: 0.975,
            gravity: 0.02,
            splitOnEnd: i % 5 === 0,
          });
        }
        return;
      }

      if (kind === 'star') {
        const pts = mobile ? 60 : 88;
        for (let i = 0; i < pts; i++) {
          const t = (Math.PI * 2 * i) / pts;
          const wave = 0.55 + 0.45 * Math.cos(5 * t);
          const speed = (mobile ? 2.6 : 3.6) * wave + 1.2;
          addSpark(x, y, Math.cos(t) * speed, Math.sin(t) * speed, palette[i % palette.length], {
            maxLife: 70 + Math.random() * 24,
            size: 2.2,
            drag: 0.98,
            gravity: 0.025,
            splitOnEnd: i % 6 === 0,
          });
        }
        return;
      }

      if (kind === 'ring') {
        const pts = mobile ? 36 : 54;
        for (let i = 0; i < pts; i++) {
          const angle = (Math.PI * 2 * i) / pts;
          const speed = mobile ? 3.5 : 4.6;
          addSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, palette[0], {
            maxLife: 58,
            size: 2.3,
            drag: 0.98,
            gravity: 0.03,
            splitOnEnd: i % 4 === 0,
          });
        }
      }

      const count = mobile ? 48 : 74;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = 1.6 + Math.random() * (mobile ? 4.2 : 5.4);
        addSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, palette[i % palette.length], {
          maxLife: 50 + Math.random() * 34,
          size: 1.5 + Math.random() * 2.2,
          splitOnEnd: i % 7 === 0,
        });
      }

      // Innerer leuchtender Kern-Ring
      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18;
        const speed = 0.85 + Math.random() * 1.15;
        addSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, '#fff9e6', {
          maxLife: 38 + Math.random() * 16,
          size: 2.2,
          twinkle: false,
        });
      }
    };

    const launchRocket = (
      xRatio?: number,
      targetYRatio?: number,
      kind: Rocket['kind'] = 'chrysanthemum',
      palette?: readonly string[]
    ) => {
      const x = (xRatio ?? 0.14 + Math.random() * 0.72) * width;
      const targetY = (targetYRatio ?? 0.14 + Math.random() * 0.34) * height;
      const distance = Math.max(120, height - targetY);
      const speed = Math.sqrt(2 * 0.065 * distance) + 0.8;
      rockets.push({
        x,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.3,
        vy: -speed,
        targetY,
        palette: palette ?? PALETTES[Math.floor(Math.random() * PALETTES.length)],
        kind,
      });
    };

    const spawnShootingStar = () => {
      stars.push({
        x: Math.random() * width * 0.55,
        y: Math.random() * height * 0.28,
        vx: 8.2 + Math.random() * 3.8,
        vy: 2.4 + Math.random() * 1.6,
        life: 0,
        maxLife: 40,
      });
    };

    // Choreografierte Eröffnungs-Show vor dem Halo-Ring (0s .. 4.6s)
    const timers: number[] = [];

    // 0.0s: 3er Eröffnungssalve
    launchRocket(0.22, 0.28, 'chrysanthemum', PALETTES[0]);
    launchRocket(0.5, 0.2, 'ring', PALETTES[1]);
    launchRocket(0.78, 0.28, 'chrysanthemum', PALETTES[2]);
    spawnShootingStar();

    // 0.9s: Goldener Stern im Zentrum + Sternschnuppen
    timers.push(
      window.setTimeout(() => {
        launchRocket(0.5, 0.32, 'star', PALETTES[0]);
        spawnShootingStar();
      }, 850)
    );

    // 1.75s: Flanken-Salve links & rechts
    timers.push(
      window.setTimeout(() => {
        launchRocket(0.18, 0.22, 'ring', PALETTES[2]);
        launchRocket(0.82, 0.22, 'ring', PALETTES[3]);
      }, 1750)
    );

    // 2.45s: Großes Herz-Feuerwerk in der Mitte
    timers.push(
      window.setTimeout(() => {
        launchRocket(0.5, 0.34, 'heart', PALETTES[1]);
        spawnShootingStar();
      }, 2450)
    );

    // 3.3s: Großes Crescendo vor der Enthüllung
    timers.push(
      window.setTimeout(() => {
        launchRocket(0.26, 0.2, 'chrysanthemum', PALETTES[3]);
        launchRocket(0.74, 0.2, 'chrysanthemum', PALETTES[0]);
        launchRocket(0.4, 0.36, 'star', PALETTES[2]);
        launchRocket(0.6, 0.36, 'star', PALETTES[1]);
      }, 3300)
    );

    // 4.4s: Goldener Konvergenz-Burst in der Mitte genau beim Einblenden des Halo-Rings
    timers.push(
      window.setTimeout(() => {
        explode(width * 0.5, height * 0.48, PALETTES[0], 'ring');
        setShowCard(true);
      }, PRE_SHOW_MS)
    );

    let frameTick = 0;
    let rafId = 0;
    let spiralAngle = 0;
    const startMs = performance.now();

    const tick = () => {
      frameTick += 1;
      const elapsed = performance.now() - startMs;
      const isPreShow = elapsed < PRE_SHOW_MS;

      // Sanfter Trail-Fade über transparenten Canvas
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      // Weiche schimmernde Bokeh-Lichtkugeln
      for (const orb of GLOW_ORBS) {
        const pulse = 0.75 + 0.25 * Math.sin(frameTick * orb.speed + orb.phase);
        const ox = orb.xRatio * width;
        const oy = orb.yRatio * height;
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.radius * pulse);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.radius * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      // Während der Pre-Show: aufsteigende goldene Weihnachts-Lichtspirale im Zentrum
      if (isPreShow) {
        const progress = Math.min(1, elapsed / PRE_SHOW_MS);
        spiralAngle += 0.22;
        const spiralRadius = (width < 640 ? 90 : 145) * (1 - progress * 0.58);
        const spiralY = height * (0.85 - progress * 0.37);
        for (let arm = 0; arm < 2; arm++) {
          const a = spiralAngle + arm * Math.PI;
          const sx = width * 0.5 + Math.cos(a) * spiralRadius;
          const sy = spiralY + Math.sin(a) * 24;
          addSpark(
            sx,
            sy,
            Math.cos(a + 1.2) * 0.85,
            -0.9 - Math.random() * 0.8,
            arm === 0 ? '#f5df9d' : '#ff9aa6',
            {
              maxLife: 42,
              size: 2.2,
              drag: 0.96,
              gravity: -0.01,
              twinkle: true,
            }
          );
        }
      }

      // Laufende Raketen nach der Pre-Show in ruhigerem Takt
      if (!isPreShow && frameTick % 46 === 0 && rockets.length < 3) {
        launchRocket();
      }

      // Aufsteigende goldene Weihnachtsfunken vom unteren Rand
      if (frameTick % 2 === 0) {
        addSpark(
          Math.random() * width,
          height + 4,
          (Math.random() - 0.5) * 0.75,
          -(1.3 + Math.random() * 1.8),
          Math.random() > 0.3 ? '#f5df9d' : '#ff9aa6',
          {
            maxLife: 95 + Math.random() * 40,
            size: 1.2 + Math.random() * 1.5,
            drag: 0.99,
            gravity: -0.008,
          }
        );
      }

      // Gelegentliche Sternschnuppen
      if (frameTick % 110 === 25) {
        spawnShootingStar();
      }

      // Raketen updaten
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.065;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#fff3cf';
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.7) {
          explode(r.x, r.y, r.palette, r.kind);
          rockets.splice(i, 1);
        }
      }

      // Funken updaten
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        if (s.life >= s.maxLife) {
          if (s.splitOnEnd) {
            for (let k = 0; k < 3; k++) {
              const a = (Math.PI * 2 * k) / 3 + Math.random() * 0.6;
              addSpark(s.x, s.y, Math.cos(a) * 1.4, Math.sin(a) * 1.4, '#fff7dc', {
                maxLife: 20,
                size: 1.3,
                gravity: 0.03,
                splitOnEnd: false,
              });
            }
          }
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= s.drag;
        s.vy = s.vy * s.drag + s.gravity;

        const progress = s.life / s.maxLife;
        const alpha =
          (1 - progress) * (s.twinkle ? 0.55 + 0.45 * Math.sin(s.life * 0.45) : 1);

        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (1 - progress * 0.35), 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }

      // Sternschnuppen updaten
      for (let i = stars.length - 1; i >= 0; i--) {
        const st = stars[i];
        st.life += 1;
        if (st.life >= st.maxLife) {
          stars.splice(i, 1);
          continue;
        }
        st.x += st.vx;
        st.y += st.vy;
        const alpha = Math.sin((st.life / st.maxLife) * Math.PI);
        ctx.globalAlpha = alpha;
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 5, st.y - st.vy * 5);
        grad.addColorStop(0, '#fffdf4');
        grad.addColorStop(1, 'rgba(245, 223, 157, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 5, st.y - st.vy * 5);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        outline: 'none',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {!showCard && (
        <Button
          size="small"
          onClick={() => setShowCard(true)}
          sx={{
            position: 'fixed',
            top: 16,
            right: 16,
            zIndex: 3,
            minHeight: 36,
            px: 1.75,
            borderRadius: 999,
            bgcolor: 'rgba(10, 26, 20, 0.65)',
            color: 'rgba(250, 245, 235, 0.8)',
            border: '1px solid rgba(245, 223, 157, 0.3)',
            backdropFilter: 'blur(6px)',
            '&:hover': {
              bgcolor: 'rgba(217, 181, 99, 0.2)',
              color: '#fff9e6',
            },
          }}
        >
          Überspringen
        </Button>
      )}

      {showCard && (
        <Box
          className="xm-finale-card"
          sx={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            maxWidth: 460,
            borderRadius: 5,
            p: { xs: 3, sm: 4 },
            textAlign: 'center',
            background:
              'radial-gradient(circle at 50% 0%, rgba(245, 223, 157, 0.16), transparent 60%), linear-gradient(160deg, rgba(14, 38, 30, 0.92) 0%, rgba(8, 22, 17, 0.96) 100%)',
            border: '1.5px solid rgba(245, 223, 157, 0.65)',
            boxShadow:
              '0 28px 80px rgba(0, 0, 0, 0.72), 0 0 60px rgba(217, 181, 99, 0.22)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <IconButton
            aria-label="Finale schließen"
            onClick={onClose}
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              color: 'rgba(250, 245, 235, 0.72)',
              border: '1px solid rgba(245, 223, 157, 0.25)',
              '&:hover': {
                color: '#fff9e6',
                bgcolor: 'rgba(158, 35, 52, 0.7)',
              },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>

          <FinaleStarCrest />

          <Typography
            variant="overline"
            sx={{
              display: 'block',
              color: 'primary.main',
              letterSpacing: '0.24em',
              fontWeight: 700,
              mb: 0.75,
            }}
          >
            5 von 5 eingelöst
          </Typography>

          <Typography
            variant="h3"
            component="h2"
            className="xm-shimmer-title"
            sx={{
              fontSize: { xs: '1.8rem', sm: '2.25rem' },
              lineHeight: 1.18,
              mb: 1.5,
            }}
          >
            Alle Wünsche erfüllt
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: 'rgba(250, 245, 235, 0.86)',
              lineHeight: 1.7,
              fontSize: { xs: '0.95rem', sm: '1.02rem' },
              mb: 3,
            }}
          >
            Alle fünf gemeinsamen Abenteuer sind eingelöst – danke für all die wunderbaren
            Momente zusammen!{' '}
            <FavoriteIcon
              aria-label="Herz"
              sx={{ fontSize: 16, color: '#e2495b', verticalAlign: 'text-bottom' }}
            />
          </Typography>

          <Stack direction="row" sx={{ justifyContent: 'center' }}>
            <Button
              variant="contained"
              startIcon={<AutoAwesomeIcon />}
              onClick={onClose}
              sx={{
                px: 3,
                py: 1.25,
                background: 'linear-gradient(135deg, #b52a3d 0%, #861827 100%)',
                color: '#faf5eb',
                border: '1px solid rgba(245, 223, 157, 0.45)',
                boxShadow: '0 10px 26px rgba(134, 24, 39, 0.48)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #c93348 0%, #981d2e 100%)',
                },
              }}
            >
              Karten weiter ansehen
            </Button>
          </Stack>
        </Box>
      )}
    </Box>
  );
}

export function GrandFinaleOverlay({ open, onClose }: GrandFinaleOverlayProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slotProps={{
        backdrop: {
          sx: {
            bgcolor: 'rgba(3, 11, 8, 0.88)',
            backdropFilter: 'blur(8px)',
          },
        },
      }}
    >
      {open ? <GrandFinaleStage onClose={onClose} /> : <Box />}
    </Modal>
  );
}
