import { useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { Heart, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const { socket, setPlayer, setRoom } = useSocket();
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [error, setError] = useState('');

  const handleCreateRoom = () => {
    if (!name.trim()) return setError('Please enter your name');
    if (!socket) return setError('Connecting to server...');
    socket.emit('createRoom', { name }, (response) => {
      if (response.success) {
        setPlayer({ id: socket.id, name });
        setRoom(response.room);
      } else {
        setError(response.error);
      }
    });
  };

  const handleJoinRoom = () => {
    if (!name.trim()) return setError('Please enter your name');
    if (!roomId.trim()) return setError('Please enter a room code');
    if (!socket) return setError('Connecting to server...');
    socket.emit('joinRoom', { roomId: roomId.toUpperCase(), name }, (response) => {
      if (response.success) {
        setPlayer({ id: socket.id, name });
        setRoom(response.room);
      } else {
        setError(response.error);
      }
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] p-8 space-y-8 relative">
      <motion.div 
        initial={{ y: -20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <Heart className="w-12 h-12 md:w-16 md:h-16 text-[#aa3bff] mx-auto mb-4 drop-shadow-[0_0_15px_rgba(170,59,255,0.5)]" />
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">Secret Admirer</h1>
        <p className="text-gray-400">Can you impress them without getting caught?</p>
      </motion.div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-sm space-y-6"
      >
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Your Name</label>
          <input
            type="text"
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#aa3bff] transition-colors"
            placeholder="Enter your alias..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {error && <p className="text-[#ff3b7c] text-sm text-center">{error}</p>}

        <div className="pt-2">
          <button
            onClick={handleCreateRoom}
            className="w-full bg-[#aa3bff] hover:bg-[#902be6] text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all shadow-lg hover:shadow-[#aa3bff]/25"
          >
            <Users className="w-5 h-5 mr-2" />
            Create New Room
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-800 text-gray-400">or join existing</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <input
            type="text"
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white uppercase focus:outline-none focus:border-[#ff3b7c] transition-colors placeholder:normal-case w-full"
            placeholder="Room Code"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            maxLength={6}
          />
          <button
            onClick={handleJoinRoom}
            className="bg-[#ff3b7c] hover:bg-[#e62b66] text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-[#ff3b7c]/25"
          >
            Join
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 0.5 }} 
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-4 text-xs font-mono text-gray-500 tracking-widest pointer-events-none"
      >
        made by Dhirendra
      </motion.div>
    </div>
  );
};

export default Home;
