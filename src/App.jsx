import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SocketProvider, useSocket } from './context/SocketContext';
import Home from './pages/Home';
import Lobby from './pages/Lobby';
import GamePhase from './pages/GamePhase';
import GuessPhase from './pages/GuessPhase';
import ResultPhase from './pages/ResultPhase';

const GameRouter = () => {
  const { room } = useSocket();

  if (!room) {
    return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={
        room.state === 'LOBBY' ? <Lobby /> :
        room.state === 'CHAT' ? <GamePhase /> :
        room.state === 'GUESS' ? <GuessPhase /> :
        room.state === 'RESULT' ? <ResultPhase /> :
        <Navigate to="/" replace />
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <SocketProvider>
      <Router>
        <main className="h-[100dvh] bg-gray-900 text-gray-100 flex items-center justify-center sm:p-4 font-sans overflow-hidden">
          <div className="w-full h-full sm:h-[700px] max-w-4xl bg-gray-800 sm:rounded-2xl shadow-none sm:shadow-2xl overflow-hidden border-0 sm:border border-gray-700 flex flex-col relative">
            <GameRouter />
          </div>
        </main>
      </Router>
    </SocketProvider>
  );
}

export default App;
