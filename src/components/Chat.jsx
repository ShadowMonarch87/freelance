/*import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import axios from 'axios';

const socket = io('http://localhost:8000', {
  auth: { token: localStorage.getItem('token') }
});

function Chat() {
  const { room } = useParams();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    axios.get('http://localhost:8000/api/messaging/', {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
    }).then(res => setMessages(res.data));

    socket.emit('join', { room });

    socket.on('chat_message', (data) => {
      setMessages((prev) => [...prev, { sender: { id: data.sender_id }, content: data.message }]);
    });

    return () => {
      socket.disconnect();
    };
  }, [room]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    socket.emit('send_message', {
      message,
      sender_id: userId,
      receiver_id: 'general', // Simplified; replace with actual receiver ID
      room
    });
    setMessage('');
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Chat - {room}</h2>
      <div className="bg-white p-4 rounded shadow h-96 overflow-y-auto mb-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-2 ${msg.sender.id === userId ? 'text-right' : ''}`}>
            <strong>{msg.sender.id === userId ? 'You' : msg.sender.username}:</strong> {msg.content}
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-2 border rounded-l"
          placeholder="Type a message..."
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded-r">Send</button>
      </form>
    </div>
  );
}

export default Chat;*/



/*
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function Chat() {
  const { room } = useParams();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    // Charger les messages existants
    axios.get('http://localhost:8000/api/messaging/', {
      headers: { Authorization: `Token ${localStorage.getItem('token')}` }
    }).then(res => setMessages(res.data)).catch(err => console.error('Erreur API:', err));

    // Initialiser WebSocket
    const ws = new WebSocket(`ws://localhost:8000/ws/chat/${room}/`);
    setSocket(ws);

    ws.onopen = () => {
      console.log('WebSocket connecté');
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, { sender: { id: data.sender_id }, content: data.message }]);
    };

    ws.onerror = (error) => {
      console.error('Erreur WebSocket:', error);
    };

    ws.onclose = () => {
      console.log('WebSocket déconnecté');
    };

    return () => {
      ws.close();
    };
  }, [room]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim() || !socket) return;
    socket.send(JSON.stringify({
      message,
      sender_id: userId,
      receiver_id: 'general', // Remplacer par l'ID réel du destinataire
      room
    }));
    setMessage('');
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Chat - {room}</h2>
      <div className="bg-white p-4 rounded shadow h-96 overflow-y-auto mb-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-2 ${msg.sender.id === userId ? 'text-right' : ''}`}>
            <strong>{msg.sender.id === userId ? 'Vous' : msg.sender.username}:</strong> {msg.content}
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-2 border rounded-l"
          placeholder="Tapez un message..."
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded-r">Envoyer</button>
      </form>
    </div>
  );
}

export default Chat;*/

/*
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function Chat() {
  const { room } = useParams();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    const ws = new WebSocket(`ws://127.0.0.1:8000/ws/chat/${room}/`);
    setSocket(ws);

    ws.onopen = () => console.log('WebSocket connecté');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, data]);
    };
    ws.onclose = () => console.log('WebSocket déconnecté');
    ws.onerror = (err) => console.error('Erreur WebSocket:', err);

    return () => ws.close();
  }, [room]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim() && socket) {
      socket.send(JSON.stringify({ message, sender_id: userId, room }));
      setMessage('');
    }
  };

  return (
    <div className="flex flex-col h-screen p-6 bg-gray-50">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Chat - {room}</h2>
      <div className="flex-1 bg-white p-4 rounded-lg shadow-md overflow-y-auto mb-4">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center">Aucun message pour l'instant...</p>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`mb-2 p-2 rounded-lg ${
                msg.sender_id === userId ? 'bg-primary/20 ml-auto' : 'bg-gray-100'
              } max-w-[70%]`}
            >
              <span className="text-sm text-gray-700">
                {msg.sender_id === userId ? 'Vous' : `Utilisateur ${msg.sender_id}`}:
              </span>{' '}
              {msg.message}
            </div>
          ))
        )}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Tapez un message..."
        />
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          Envoyer
        </button>
      </form>
    </div>
  );
}

export default Chat;*/

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { FaPaperPlane, FaUser, FaBriefcase } from 'react-icons/fa'; // Icônes pour envoyer, client, freelance

function Chat() {
  const { room } = useParams();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const [userId, setUserId] = useState(localStorage.getItem('user_id') || '1');
  const [userRole, setUserRole] = useState(localStorage.getItem('user_role') || 'client'); // Rôle par défaut
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Simuler la récupération du rôle depuis le backend (à adapter selon votre API)
    const fetchUserRole = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/users/profile/', {
          headers: { Authorization: `Token ${localStorage.getItem('token')}` },
        });
        setUserRole(response.data.role || 'client'); // Ajustez selon votre modèle User
      } catch (err) {
        console.error('Erreur chargement rôle:', err);
      }
    };
    fetchUserRole();

    const ws = new WebSocket(`ws://127.0.0.1:8000/ws/chat/${room}/`);
    setSocket(ws);

    ws.onopen = () => console.log('WebSocket connecté');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, data]);
    };
    ws.onclose = () => console.log('WebSocket déconnecté');
    ws.onerror = (err) => console.error('Erreur WebSocket:', err);

    return () => ws.close();
  }, [room]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim() && socket) {
      socket.send(JSON.stringify({ message, sender_id: userId, role: userRole, room }));
      setMessage('');
    }
  };

  return (
    <div className="flex flex-col h-screen p-6 bg-gradient-to-br from-gray-100 to-gray-200">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Chat - {room}</h2>
      <div className="flex-1 bg-white rounded-xl shadow-md p-4 overflow-y-auto mb-4">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center">Aucun message pour l'instant...</p>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`mb-3 p-3 rounded-lg max-w-[70%] ${
                msg.sender_id === userId
                  ? msg.role === 'client'
                    ? 'bg-primary/20 ml-auto text-right'
                    : 'bg-secondary/20 ml-auto text-right'
                  : msg.role === 'client'
                  ? 'bg-primary/10'
                  : 'bg-secondary/10'
              }`}
            >
              <div className="flex items-center justify-end">
                {msg.sender_id !== userId && (
                  <span className="flex items-center">
                    {msg.role === 'client' ? (
                      <FaUser className="w-5 h-5 mr-2 text-gray-500" />
                    ) : (
                      <FaBriefcase className="w-5 h-5 mr-2 text-gray-500" />
                    )}
                  </span>
                )}
                <span className="text-sm text-gray-700">
                  {msg.sender_id === userId ? 'Vous' : `${msg.role === 'client' ? 'Client' : 'Freelance'}`}:
                </span>
              </div>
              <p className="mt-1 text-gray-800">{msg.message}</p>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} className="flex items-center gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          placeholder="Tapez votre message..."
        />
        <button
          type="submit"
          className="bg-primary text-white p-3 rounded-lg hover:bg-primary/90 transition-all"
        >
          <FaPaperPlane className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}

export default Chat;