import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [room, setRoom] = useState(null);
  const [player, setPlayer] = useState(null);
  const [myTarget, setMyTarget] = useState(null);
  const [actions, setActions] = useState({ secretMessage: false, fakeIdentity: false, hint: false });
  const [results, setResults] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Connect to the backend
    const s = io('http://localhost:3001');
    setSocket(s);

    s.on('roomUpdated', (updatedRoom) => {
      setRoom(updatedRoom);
      if (updatedRoom.chat) {
        setMessages(updatedRoom.chat);
      }
    });

    s.on('targetAssigned', (data) => {
      setMyTarget(data.targetId);
      setActions(data.actions);
    });

    s.on('timerUpdate', (time) => {
      setRoom(prev => prev ? { ...prev, timer: time } : prev);
    });

    s.on('newMessage', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    s.on('actionsUpdated', (updatedActions) => {
      setActions(updatedActions);
    });

    s.on('resultsCalculated', (data) => {
      setResults(data);
    });

    return () => s.disconnect();
  }, []);

  const value = {
    socket,
    room,
    setRoom,
    player,
    setPlayer,
    myTarget,
    actions,
    results,
    messages
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};
