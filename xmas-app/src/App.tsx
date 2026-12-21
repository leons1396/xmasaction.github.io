import { useMemo, useRef, useState } from 'react';
import { Box, CssBaseline, Snackbar, Alert, ThemeProvider } from '@mui/material';
import { ActionCard } from './components/ActionCard';
import { CardFocusModal } from './components/CardFocusModal';
import { GrandFinaleOverlay } from './components/GrandFinaleOverlay';
import { ProgressHeader } from './components/ProgressHeader';
import { Snowfall } from './components/Snowfall';
import { VltGate } from './components/VltGate';
import { ldSt, rdRl, svSt, wrRl, type RdcMap, type RlCode } from './core/strg';
import { ACTION_CARDS, type ActionCard as ActionCardModel } from './data/cards';
import { xmasTheme } from './theme/xmasTheme';

function App() {
  const [role, setRole] = useState<RlCode | null>(() => rdRl());
  const [redeemed, setRedeemed] = useState<RdcMap>(() => ldSt());
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [showFinale, setShowFinale] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const pendingFinaleRef = useRef(false);

  const totalCards = ACTION_CARDS.length;
  const remainingCount = useMemo(
    () => ACTION_CARDS.filter((c) => !redeemed[c.id]).length,
    [redeemed]
  );

  const activeCard = useMemo(
    () => ACTION_CARDS.find((c) => c.id === activeCardId) ?? null,
    [activeCardId]
  );

  const handleUnlock = (nextRole: RlCode) => {
    wrRl(nextRole);
    setRole(nextRole);
  };

  const handleLock = () => {
    pendingFinaleRef.current = false;
    setShowFinale(false);
    setActiveCardId(null);
    wrRl(null);
    setRole(null);
  };

  const handleRedeem = (cardId: string) => {
    const completesAll =
      !redeemed[cardId] &&
      ACTION_CARDS.every((c) => c.id === cardId || Boolean(redeemed[c.id]));

    if (completesAll) {
      pendingFinaleRef.current = true;
    }

    setRedeemed((prev) => {
      if (prev[cardId]) return prev;
      const next: RdcMap = {
        ...prev,
        [cardId]: {
          id: cardId,
          redeemedAt: new Date().toISOString(),
        },
      };
      svSt(next);
      return next;
    });
    const card = ACTION_CARDS.find((c) => c.id === cardId);
    if (card) {
      setToast(`„${card.frontTitle}“ wurde eingelöst!`);
    }
  };

  const handleModalClose = () => {
    setActiveCardId(null);
    if (pendingFinaleRef.current) {
      pendingFinaleRef.current = false;
      setShowFinale(true);
    }
  };

  const handleRollbackCard = (cardId: string) => {
    if (role !== 'SNT') return;
    pendingFinaleRef.current = false;
    setShowFinale(false);
    setRedeemed((prev) => {
      if (!prev[cardId]) return prev;
      const next = { ...prev };
      delete next[cardId];
      svSt(next);
      return next;
    });
    setToast('Karte für Tests zurückgesetzt (Rollback).');
  };

  const handleResetAll = () => {
    if (role !== 'SNT') return;
    pendingFinaleRef.current = false;
    setShowFinale(false);
    svSt({});
    setRedeemed({});
    setActiveCardId(null);
    setToast('Alle Karten wurden zurückgesetzt.');
  };

  return (
    <ThemeProvider theme={xmasTheme}>
      <CssBaseline />
      <Snowfall />

      {role === null ? (
        <VltGate onAck={handleUnlock} />
      ) : (
        <Box
          sx={{
            minHeight: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            pb: { xs: 4, sm: 6 },
            position: 'relative',
            zIndex: 2,
          }}
        >
          <ProgressHeader
            remaining={remainingCount}
            total={totalCards}
            role={role}
            onLock={handleLock}
            onResetAll={handleResetAll}
            onReplayFinale={() => setShowFinale(true)}
          />

          <Box
            component="main"
            sx={{
              width: '100%',
              maxWidth: 1180,
              mx: 'auto',
              px: { xs: 1.75, sm: 3 },
              mt: { xs: 1, sm: 2 },
              flex: 1,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {/* 5-Karten-Bühne: alle 5 Karten gleichzeitig sichtbar auf Mobile, Tablet und Desktop */}
            <Box
              sx={{
                width: '100%',
                display: 'grid',
                gap: { xs: 1.5, sm: 2.25, lg: 2.5 },
                gridTemplateColumns: {
                  xs: 'repeat(2, minmax(0, 1fr))',
                  sm: 'repeat(6, minmax(0, 1fr))',
                  lg: 'repeat(5, minmax(0, 1fr))',
                },
              }}
            >
              {ACTION_CARDS.map((card: ActionCardModel, index: number) => {
                // Mobile: 2 + 2 + 1 zentriert; Tablet (sm/md): 3 + 2 zentriert; Desktop (lg): 5 nebeneinander
                const gridPlacement = {
                  gridColumn: {
                    xs: index === 4 ? '1 / -1' : 'span 1',
                    sm:
                      index === 3
                        ? '2 / span 2'
                        : index === 4
                          ? '4 / span 2'
                          : 'span 2',
                    lg: 'span 1',
                  },
                  maxWidth: {
                    xs: index === 4 ? '54%' : 'none',
                    sm: 'none',
                  },
                  width: '100%',
                  mx: {
                    xs: index === 4 ? 'auto' : 0,
                    sm: 0,
                  },
                };

                return (
                  <Box key={card.id} sx={gridPlacement}>
                    <ActionCard
                      card={card}
                      redeemedAt={redeemed[card.id]?.redeemedAt}
                      isSanta={role === 'SNT'}
                      onOpen={(c) => setActiveCardId(c.id)}
                      onRollback={handleRollbackCard}
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>

          <CardFocusModal
            key={activeCard?.id ?? 'closed'}
            card={activeCard}
            redeemedAt={activeCard ? redeemed[activeCard.id]?.redeemedAt : undefined}
            isSanta={role === 'SNT'}
            onClose={handleModalClose}
            onRedeem={handleRedeem}
            onRollback={handleRollbackCard}
          />

          <GrandFinaleOverlay open={showFinale} onClose={() => setShowFinale(false)} />
        </Box>
      )}

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3200}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast(null)}
          severity="success"
          variant="filled"
          sx={{
            bgcolor: '#173b2d',
            color: '#faf5eb',
            border: '1px solid rgba(217, 181, 99, 0.5)',
          }}
        >
          {toast}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default App;
