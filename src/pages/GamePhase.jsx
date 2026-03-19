import { useState, useRef, useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import { Send, Eye, MessageSquareDashed, UserX } from 'lucide-react';
import { motion } from 'framer-motion';

const GamePhase = () => {
  const { room, socket, player, actions, messages } = useSocket();
  const [text, setText] = useState('');
  const [secretTarget, setSecretTarget] = useState('');
  const [showSecretModal, setShowSecretModal] = useState(false);
  
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    socket.emit('sendMessage', { text });
    setText('');
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col md:flex-row bg-gray-900 h-full overflow-hidden flex-1 w-full min-h-0">
      
      {/* Sidebar - Players (Desktop) */}
      <div className="hidden md:flex w-1/4 bg-gray-800 p-4 border-r border-gray-700 flex-col">
        <h3 className="font-bold text-gray-300 mb-4 uppercase text-sm tracking-widest">In Room</h3>
        <div className="flex-1 overflow-y-auto space-y-2">
          {room.players.map(p => (
            <div key={p.id} className={`p-2 rounded-lg flex items-center shadow-sm ${p.id === player.id ? 'bg-[#aa3bff]/20 border border-[#aa3bff]/50' : 'bg-gray-900/50'}`}>
              <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-bold text-sm mr-3 flex-shrink-0">
                {p.name.charAt(0).toUpperCase()}
              </div>
              <span className={`text-sm font-medium truncate ${p.id === player.id ? 'text-white' : 'text-gray-300'}`}>
                {p.name} {p.id === player.id && '(You)'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-gray-900 relative min-h-0">
        <div className="h-14 sm:h-16 flex-shrink-0 border-b border-gray-700 p-3 sm:p-4 flex justify-between items-center bg-gray-800">
          <div className="min-w-0 pr-2">
            <h2 className="font-bold text-lg sm:text-xl text-white truncate">Chat Phase</h2>
            <p className="text-[10px] sm:text-xs text-gray-400 truncate">Flirt, hint, and mislead!</p>
          </div>
          <div className="bg-[#ff3b7c]/10 text-[#ff3b7c] font-mono px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-lg font-bold flex-shrink-0">
            {formatTime(room.timer)}
          </div>
        </div>

        {/* Mobile Player List (Horizontal) */}
        <div className="flex md:hidden bg-gray-800 border-b border-gray-700 overflow-x-auto p-2 space-x-2 flex-shrink-0 no-scrollbar">
          {room.players.map(p => (
            <div key={`mob-${p.id}`} className={`flex-shrink-0 rounded-full px-3 py-1.5 flex items-center space-x-2 border ${p.id === player.id ? 'bg-[#aa3bff]/20 border-[#aa3bff]/50' : 'bg-gray-900 border-gray-700'}`}>
              <div className="w-4 h-4 rounded-full bg-gray-700 flex items-center justify-center font-bold text-[10px]">
                {p.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-[11px] text-white truncate max-w-[60px]">{p.name} {p.id === player.id && '(You)'}</span>
            </div>
          ))}
        </div>

        {/* Actions Bar */}
        <div className="p-2 sm:p-3 bg-gray-800/50 border-b border-gray-700 grid grid-cols-3 gap-1 sm:gap-2 flex-shrink-0">
          <button 
            disabled={actions.secretMessage}
            onClick={() => setShowSecretModal(true)}
            className={`flex flex-col sm:flex-row items-center justify-center p-1.5 sm:px-3 sm:py-1.5 rounded text-[10px] sm:text-xs font-bold transition text-center ${actions.secretMessage ? 'bg-gray-800 text-gray-600' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
          >
            <MessageSquareDashed className="w-4 h-4 sm:mr-1 mb-1 sm:mb-0" />
            Secret Msg
          </button>
          
          <button 
             disabled={actions.hint}
             onClick={() => socket.emit('revealHint')}
             className={`flex flex-col sm:flex-row items-center justify-center p-1.5 sm:px-3 sm:py-1.5 rounded text-[10px] sm:text-xs font-bold transition text-center ${actions.hint ? 'bg-gray-800 text-gray-600' : 'bg-green-600 hover:bg-green-500 text-white'}`}
          >
            <Eye className="w-4 h-4 sm:mr-1 mb-1 sm:mb-0" />
            Hint
          </button>

          <button 
             disabled={actions.fakeIdentity}
             onClick={() => socket.emit('fakeIdentity', { text: "I'm watching you... 😏" })}
             className={`flex flex-col sm:flex-row items-center justify-center p-1.5 sm:px-3 sm:py-1.5 rounded text-[10px] sm:text-xs font-bold transition text-center ${actions.fakeIdentity ? 'bg-gray-800 text-gray-600' : 'bg-purple-600 hover:bg-purple-500 text-white'}`}
          >
            <UserX className="w-4 h-4 sm:mr-1 mb-1 sm:mb-0" />
            Fake ID
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, i) => (
            <motion.div 
               initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
               key={m.id || i} 
               className={`flex flex-col ${m.senderId === player.id ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-baseline space-x-2 mb-1 mx-1">
                <span className="text-xs font-bold text-gray-400">{m.senderName}</span>
                <span className="text-[10px] text-gray-600">
                  {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className={`px-4 py-2 rounded-2xl max-w-[80%] break-words shadow-sm ${
                m.type === 'system' ? 'bg-green-900/50 text-green-200 border border-green-700/50' :
                m.type === 'secret' ? 'bg-blue-900/50 text-blue-200 border border-blue-700/50 italic font-medium' :
                m.type === 'fake' ? 'bg-purple-900/50 text-purple-200 border border-purple-700/50 font-serif' :
                m.senderId === player.id ? 'bg-[#aa3bff] text-white rounded-br-none' : 'bg-gray-800 text-gray-100 rounded-bl-none'
              }`}>
                {m.text}
              </div>
            </motion.div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSend} className="p-2 sm:p-4 bg-gray-800 border-t border-gray-700 flex space-x-2 flex-shrink-0">
          <input
            type="text"
            className="flex-1 min-w-0 bg-gray-900 border border-gray-700 rounded-full px-4 py-2 sm:px-5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:border-[#aa3bff]"
            placeholder="Message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="flex-shrink-0 bg-[#aa3bff] hover:bg-[#902be6] text-white p-2.5 sm:p-3 rounded-full transition-colors flex items-center justify-center">
            <Send className="w-5 h-5" />
          </button>
        </form>

        {/* Secret Message Modal */}
        {showSecretModal && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 w-full max-w-sm border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-4">Send Secret Message</h3>
              <select 
                className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg p-3 mb-4 focus:border-blue-500 focus:outline-none"
                value={secretTarget}
                onChange={(e) => setSecretTarget(e.target.value)}
              >
                <option value="">Select a player</option>
                {room.players.filter(p => p.id !== player.id).map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <form onSubmit={(e) => {
                e.preventDefault();
                const input = e.target.elements.msg.value;
                if(!input || !secretTarget) return;
                socket.emit('sendSecretMessage', { targetPlayerId: secretTarget, text: input });
                setShowSecretModal(false);
              }}>
                <input name="msg" className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg p-3 mb-4 focus:border-blue-500 focus:outline-none" placeholder="Your anonymous message..." />
                <div className="flex space-x-3">
                  <button type="button" onClick={() => setShowSecretModal(false)} className="flex-1 bg-gray-700 p-3 rounded-lg text-white font-bold">Cancel</button>
                  <button type="submit" className="flex-1 bg-blue-600 p-3 rounded-lg text-white font-bold">Send</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GamePhase;
