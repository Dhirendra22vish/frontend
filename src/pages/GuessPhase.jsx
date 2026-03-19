import { useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const GuessPhase = () => {
  const { room, socket, player } = useSocket();
  const [selected, setSelected] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    socket.emit('submitGuess', { guessedAdmirerId: selected });
    setSubmitted(true);
  };

  const options = room.players.filter(p => p.id !== player.id);

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] p-8 text-center bg-gray-900">
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-6 sm:mb-8">
        <Search className="w-12 h-12 sm:w-16 sm:h-16 text-[#ff3b7c] mx-auto mb-4" />
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">Guess Phase</h2>
        <p className="text-gray-400 text-base sm:text-lg px-2">Who was secretly trying to impress you?</p>
      </motion.div>

      {!submitted ? (
        <div className="w-full max-w-md space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-h-[40vh] overflow-y-auto px-1">
            {options.map((p) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selected === p.id 
                    ? 'border-[#ff3b7c] bg-[#ff3b7c]/20 text-white' 
                    : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-gray-500'
                }`}
              >
                <p className="font-bold text-lg">{p.name}</p>
              </motion.div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!selected}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all mt-6 ${
              selected 
                ? 'bg-gradient-to-r from-[#aa3bff] to-[#ff3b7c] text-white hover:opacity-90' 
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
            }`}
          >
            Submit Guess
          </button>
        </div>
      ) : (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center h-48 bg-gray-800 w-full max-w-md rounded-2xl border border-gray-700">
          <div className="w-12 h-12 border-4 border-t-[#ff3b7c] border-[#ff3b7c]/30 rounded-full animate-spin mb-4"></div>
          <p className="text-xl font-semibold text-white">Waiting for others to guess...</p>
        </motion.div>
      )}
    </div>
  );
};

export default GuessPhase;
