import { useSocket } from '../context/SocketContext';
import { Users, Copy, Play, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const Lobby = () => {
  const { room, socket, player, setRoom, setPlayer } = useSocket();
  const [copied, setCopied] = useState(false);

  const isHost = room.host === player?.id;
  const canStart = room.players.length >= 5;

  const handleStartGame = () => {
    socket.emit('startGame');
  };

  const handleLeaveRoom = () => {
    socket.emit('leaveRoom');
    setRoom(null);
    setPlayer(null);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(room.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full min-h-[500px] p-4 sm:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 border-b border-gray-700 pb-6 space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <button onClick={handleLeaveRoom} title="Leave Room" className="p-2 bg-gray-800 hover:bg-[#ff3b7c] rounded-xl text-gray-400 hover:text-white transition-colors border border-gray-700">
            <LogOut className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">Room Lobby</h2>
            <p className="text-gray-400">Waiting for players...</p>
          </div>
        </div>
        {isHost && (
          <div className="bg-gray-900 border border-gray-700 px-6 py-4 rounded-xl flex items-center justify-between w-full sm:w-auto space-x-4 cursor-pointer hover:border-[#aa3bff] transition-colors" onClick={copyCode}>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Room Code</p>
              <p className="text-2xl font-mono font-bold text-white tracking-widest leading-none">{room.id}</p>
            </div>
            <motion.div whileTap={{ scale: 0.9 }}>
              <Copy className={`w-5 h-5 ${copied ? 'text-green-400' : 'text-gray-400'}`} />
            </motion.div>
          </div>
        )}
      </div>

      <div className="flex-1">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-semibold text-white flex items-center">
            <Users className="w-5 h-5 mr-2 text-[#aa3bff]" />
            Players ({room.players.length}/10)
          </h3>
          <span className={`text-xs sm:text-sm ${canStart ? 'text-green-400' : 'text-[#ff3b7c]'}`}>
            {canStart ? 'Ready to start!' : 'Need at least 5 players'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 overflow-y-auto max-h-[50vh] sm:max-h-none pr-1">
          {room.players.map((p, i) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              key={p.id}
              className={`p-4 rounded-xl border flex items-center justify-between ${
                p.id === player?.id 
                  ? 'bg-gradient-to-r from-[#aa3bff]/20 to-[#ff3b7c]/10 border-[#aa3bff]/50' 
                  : 'bg-gray-900 border-gray-700'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                  ${p.id === room.host ? 'bg-yellow-500/20 text-yellow-500' : 'bg-gray-800 text-gray-300'}`}>
                  {p.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-white">{p.name} {p.id === player?.id && '(You)'}</p>
                  {p.id === room.host && <p className="text-xs text-yellow-500">Host</p>}
                </div>
              </div>
            </motion.div>
          ))}
          {Array.from({ length: 10 - room.players.length }).map((_, i) => (
            <div key={`empty-${i}`} className="p-4 rounded-xl border border-dashed border-gray-700 bg-gray-900/50 flex items-center justify-center text-gray-600">
              Empty Slot
            </div>
          ))}
        </div>
      </div>

      {isHost ? (
        <div className="mt-8 pt-6 border-t border-gray-700 flex justify-end">
          <button
            onClick={handleStartGame}
            disabled={!canStart}
            className={`flex items-center py-4 px-8 rounded-xl font-bold text-lg transition-all ${
              canStart 
                ? 'bg-gradient-to-r from-[#aa3bff] to-[#ff3b7c] text-white shadow-lg hover:shadow-[#aa3bff]/25 hover:scale-105' 
                : 'bg-gray-800 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Play className="w-5 h-5 mr-2" />
            Start Game
          </button>
        </div>
      ) : (
        <div className="mt-8 pt-6 border-t border-gray-700 flex justify-center text-gray-400 animate-pulse">
          Waiting for host to start...
        </div>
      )}
    </div>
  );
};

export default Lobby;
