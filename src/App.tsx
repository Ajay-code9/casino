import { useState } from 'react';
import { AviatorGame } from './pages/AviatorGame';
import { Home } from './pages/Home';
import type { FeaturedGame } from './data/games';

type ActiveRoute = 'home' | 'aviator';

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>('home');
  const [pendingGame, setPendingGame] = useState<FeaturedGame | null>(null);

  if (route === 'aviator') {
    return (
      <AviatorGame
        onBackToLobby={() => {
          setPendingGame(null);
          setRoute('home');
        }}
        onSelectOtherGame={(game) => {
          if (game.demoKind === 'aviator') return;
          setPendingGame(game);
          setRoute('home');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    );
  }

  return (
    <Home
      onOpenAviator={() => setRoute('aviator')}
      initialGame={pendingGame}
      onClearInitialGame={() => setPendingGame(null)}
    />
  );
}
