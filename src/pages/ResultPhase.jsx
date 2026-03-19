import { useSocket } from '../context/SocketContext';
import { Trophy, ArrowRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const ResultPhase = () => {
  const { results, player, socket, room } = useSocket();
  const isHost = room.host === player?.id;

  if (!results) return null;

  // Sort by total score
  const sorted = [...results.results].sort((a, b) => b.totalScore - a.totalScore);

  return (
    <div className="p-8 max-h-[80vh] overflow-y-auto">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center mb-8">
        <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-4xl font-bold text-white mb-2">Results</h2>
        <p className="text-gray-400">The secrets are revealed!</p>
      </motion.div>

      <div className="space-y-6 max-w-2xl mx-auto">
        {/* Leaderboard */}
        <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
          <div className="bg-gray-900 p-4 border-b border-gray-700 font-bold text-gray-300 uppercase tracking-widest text-sm text-center">
            Final Scores
          </div>
          <div className="p-4 space-y-3">
            {sorted.map((r, i) => (
              <motion.div 
                initial={{ x: -20, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                key={r.playerId} 
                className={`flex items-center justify-between p-4 rounded-xl ${r.playerId === player.id ? 'bg-gradient-to-r from-[#aa3bff]/20 to-transparent border border-[#aa3bff]/50' : 'bg-gray-900 border border-transparent'}`}
              >
                <div className="flex items-center space-x-4">
                  <span className={`text-2xl font-black ${i === 0 ? 'text-yellow-500' : i === 1 ? 'text-gray-400' : i === 2 ? 'text-[#cd7f32]' : 'text-gray-600'}`}>#{i + 1}</span>
                  <p className="text-lg font-bold text-white">{r.name}</p>
                </div>
                <div className="flex flex-col items-end">
                   <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#aa3bff] to-[#ff3b7c]">{r.totalScore}</p>
                   <p className="text-xs text-gray-400">+{r.roundScore} this round</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
           <div className="bg-gray-900 p-4 border-b border-gray-700 font-bold text-gray-300 uppercase tracking-widest text-sm text-center">
            The Truth
          </div>
          <div className="p-6 space-y-6">
            {results.results.map((r, i) => {
              const targetName = room.players.find(p => p.id === r.targetId)?.name;
              const guessedName = room.players.find(p => p.id === r.guessedAdmirerId)?.name;
              const actualAdmirer = room.players.find(p => p.id === r.admirerId)?.name;
              const guessCorrect = r.guessedAdmirerId === r.admirerId;

              return (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + (i * 0.1) }} key={r.playerId} className="border-b border-gray-700 last:border-0 pb-6 last:pb-0">
                  <p className="text-xl font-bold text-white mb-3">
                    <span className="text-[#aa3bff]">{r.name}</span> was assigned to impress <span className="text-[#ff3b7c]">{targetName}</span>
                  </p>
                  
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <ArrowRight className="w-4 h-4" />
                    <p>They guessed their admirer was: <span className="text-white font-semibold">{guessedName || 'Nobody'}</span></p>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-gray-400">
                    <ArrowRight className="w-4 h-4" />
                    <p>
                      Actual admirer: <span className="text-white font-semibold">{actualAdmirer}</span>
                      {guessCorrect ? <span className="ml-2 text-green-400 text-sm font-bold">🎯 Correct! (+7 pts)</span> : <span className="ml-2 text-red-500 text-sm font-bold">❌ Wrong</span>}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        
        {isHost && (
          <div className="pt-4 flex justify-center">
            <button
               onClick={() => socket.emit('nextRound')}
               className="bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all flex items-center hover:scale-105"
            >
              <Home className="w-5 h-5 mr-3" />
              Return to Lobby
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultPhase;
