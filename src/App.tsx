import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import ReloadPrompt from './components/ReloadPrompt';
import { VIBES, type PartyVibe } from './data/prompts';

const STORAGE_PLAYERS_KEY = 'nicer-prinking:players';
const STORAGE_SCORES_KEY = 'nicer-prinking:scores';

interface DeckCard {
  id: string;
  vibeId: PartyVibe;
  emoji: string;
  label: string;
  tagline: string;
  template: string;
}

const ALL_CARDS: DeckCard[] = VIBES.flatMap((vibe) =>
  vibe.prompts.map((template, idx) => ({
    id: `${vibe.id}-${idx}`,
    vibeId: vibe.id,
    emoji: vibe.emoji,
    label: vibe.label,
    tagline: vibe.tagline,
    template,
  }))
);

function shuffleDeck(cards: DeckCard[], avoidFirstId?: string): DeckCard[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (avoidFirstId && copy.length > 1 && copy[0].id === avoidFirstId) {
    const swapIdx = 1 + Math.floor(Math.random() * (copy.length - 1));
    [copy[0], copy[swapIdx]] = [copy[swapIdx], copy[0]];
  }
  return copy;
}

function loadStoredPlayers(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_PLAYERS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

function loadStoredScores(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_SCORES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const clean: Record<string, number> = {};
      for (const [key, val] of Object.entries(parsed)) {
        if (typeof val === 'number' && Number.isFinite(val)) {
          clean[key] = val;
        }
      }
      return clean;
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

function formatPrompt(template: string, players: string[], turnIndex: number): {
  currentPlayer: string;
  nextPlayer: string;
  prompt: string;
} {
  if (players.length === 0) {
    return { currentPlayer: '', nextPlayer: '', prompt: '' };
  }

  const playerIdx = turnIndex % players.length;
  const nextIdx = (turnIndex + 1) % players.length;

  const currentPlayer = players[playerIdx];
  const nextPlayer = players[nextIdx];
  const other =
    players.length > 1
      ? players[(playerIdx + 1 + (turnIndex % (players.length - 1))) % players.length]
      : currentPlayer;

  const prompt = template.replaceAll('{player}', currentPlayer).replaceAll('{other}', other);
  return { currentPlayer, nextPlayer, prompt };
}

function App() {
  const [players, setPlayers] = useState<string[]>(loadStoredPlayers);
  const [scores, setScores] = useState<Record<string, number>>(loadStoredScores);
  const [newPlayer, setNewPlayer] = useState('');
  const [deck, setDeck] = useState<DeckCard[]>(() => shuffleDeck(ALL_CARDS));
  const [deckIndex, setDeckIndex] = useState(0);
  const [turnIndex, setTurnIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLAYERS_KEY, JSON.stringify(players));
    } catch {
      // Ignore storage errors
    }
  }, [players]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SCORES_KEY, JSON.stringify(scores));
    } catch {
      // Ignore storage errors
    }
  }, [scores]);

  const canPlay = players.length >= 2;
  const currentCard = deck[deckIndex] ?? ALL_CARDS[0];
  const { currentPlayer, nextPlayer, prompt } = formatPrompt(
    currentCard.template,
    players,
    turnIndex
  );
  const logoUrl = `${import.meta.env.BASE_URL}logo.svg`;

  const maxScore = players.length > 0 ? Math.max(...players.map((p) => scores[p] ?? 0)) : 0;
  const hasAnyScore = players.some((p) => (scores[p] ?? 0) !== 0);

  const handleAddPlayer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newPlayer.trim();
    if (!trimmed) return;
    if (!players.includes(trimmed)) {
      setPlayers((prev) => [...prev, trimmed]);
    }
    setNewPlayer('');
  };

  const handleRemovePlayer = (name: string) => {
    setPlayers((prev) => {
      const next = prev.filter((player) => player !== name);
      if (next.length < 2) {
        setIsRevealed(false);
      }
      return next;
    });
  };

  const handleResetScores = () => {
    setScores({});
  };

  const handleJudgeAndNext = (delta: number) => {
    setScores((prev) => ({
      ...prev,
      [currentPlayer]: (prev[currentPlayer] ?? 0) + delta,
    }));
    setTurnIndex((prev) => prev + 1);
    setIsRevealed(false);

    if (deckIndex + 1 >= deck.length) {
      setDeck((prev) => shuffleDeck(ALL_CARDS, prev[prev.length - 1]?.id));
      setDeckIndex(0);
    } else {
      setDeckIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="app-shell">
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb orb-pink" />
        <div className="ambient-orb orb-gold" />
      </div>

      <main className="main-content">
        <header className="hero">
          <div className="logo-badge">
            <img src={logoUrl} alt="Nicer Prinking Logo" />
          </div>
          <span className="age-pill">🔞 Ab 18 · Party- &amp; Trinkspiel</span>
          <h1 className="hero-title">Nicer Prinking</h1>
          <p className="hero-subtitle">
            Alle Kategorien gemischt – jede Karte kommt genau einmal dran, bevor neu gemischt wird.
            Gebt das Handy reihum weiter!
          </p>
        </header>

        <section className="glass-card" aria-label="Spielrunde">
          <div className="section-header-row">
            <span className="section-label">Spieler &amp; Punkte</span>
            {hasAnyScore && (
              <button
                type="button"
                className="reset-scores-btn"
                onClick={handleResetScores}
              >
                Punkte zurücksetzen
              </button>
            )}
          </div>

          <form className="player-form" onSubmit={handleAddPlayer}>
            <input
              type="text"
              className="player-input"
              placeholder="Name hinzufügen …"
              maxLength={24}
              value={newPlayer}
              onChange={(event) => setNewPlayer(event.target.value)}
            />
            <button type="submit" className="btn-secondary">
              + Dazu
            </button>
          </form>

          <div className="player-chips">
            {players.map((player) => {
              const score = scores[player] ?? 0;
              const isCurrent = canPlay && player === currentPlayer;
              const isLeader = hasAnyScore && score === maxScore && score > 0;
              return (
                <span
                  key={player}
                  className={`player-chip ${isCurrent ? 'is-active' : ''}`}
                >
                  <span>
                    {isCurrent ? '🎯 ' : isLeader ? '👑 ' : ''}
                    {player}
                  </span>
                  <span className={`chip-score ${score > 0 ? 'pos' : score < 0 ? 'neg' : ''}`}>
                    {score > 0 ? `+${score}` : score}
                  </span>
                  <button
                    type="button"
                    className="chip-remove"
                    aria-label={`${player} entfernen`}
                    onClick={() => handleRemovePlayer(player)}
                  >
                    ×
                  </button>
                </span>
              );
            })}
          </div>

          {!canPlay ? (
            <div className="prompt-cover">
              <span className="prompt-tag">👥 Runde vorbereiten</span>
              <h2 className="cover-title">
                {players.length === 0
                  ? 'Mindestens 2 Spieler hinzufügen'
                  : 'Noch 1 Spieler hinzufügen'}
              </h2>
              <p className="cover-sub" style={{ marginBottom: 0 }}>
                Tragt oben mindestens 2 Namen ein, dann startet das Spiel automatisch.
              </p>
            </div>
          ) : (
            <>
              <div className="turn-bar">
                <div className="turn-badges">
                  <span className="turn-now">
                    Dran: <strong>{currentPlayer}</strong>
                  </span>
                  <span className="turn-next">
                    Danach: <strong>{nextPlayer}</strong>
                  </span>
                </div>
              </div>

              {!isRevealed ? (
                <div key={`cover-${currentCard.id}-${turnIndex}`} className="prompt-cover">
                  <span className="prompt-tag">
                    🎲 Zufalls-Deck · Karte {deckIndex + 1}/{deck.length}
                  </span>
                  <h2 className="cover-title">Handy an {currentPlayer} geben!</h2>
                  <p className="cover-sub">
                    Nur {currentPlayer} darf jetzt hinschauen, damit nichts gespoilert wird.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setIsRevealed(true)}
                  >
                    Karte für {currentPlayer} aufdecken 👀
                  </button>
                </div>
              ) : (
                <>
                  <article key={`${currentCard.id}-${turnIndex}`} className="prompt-preview">
                    <div className="prompt-meta">
                      <span className="prompt-tag">
                        {currentCard.emoji} {currentCard.label} · {currentCard.tagline}
                      </span>
                      <span className="deck-counter">
                        {deckIndex + 1}/{deck.length}
                      </span>
                    </div>
                    <p className="prompt-text">{prompt}</p>
                  </article>

                  <div className="judge-block">
                    <span className="judge-label">
                      Wie hat {currentPlayer} es gemacht? (Weiter zu {nextPlayer})
                    </span>
                    <div className="judge-actions">
                      <button
                        type="button"
                        className="btn-judge bad"
                        onClick={() => handleJudgeAndNext(-2)}
                      >
                        👎 Schlecht (−2)
                      </button>
                      <button
                        type="button"
                        className="btn-judge good"
                        onClick={() => handleJudgeAndNext(1)}
                      >
                        👍 Gut (+1)
                      </button>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </section>
      </main>

      <ReloadPrompt />
    </div>
  );
}

export default App;
