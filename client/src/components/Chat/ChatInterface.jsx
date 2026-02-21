import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { Send } from 'lucide-react';
import '../../styles/Chat.css';

const SOCKET_URL = 'http://localhost:3001';

export default function ChatInterface({ currentUser }) {
    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [typingUsers, setTypingUsers] = useState(new Set());
    const messagesEndRef = useRef(null);
    const typingTimeoutRef = useRef(null);

    useEffect(() => {
        const newSocket = io(SOCKET_URL);
        setSocket(newSocket);

        newSocket.emit('join_chat', currentUser);

        newSocket.on('receive_message', (message) => {
            setMessages((prevMessages) => [...prevMessages, message]);
        });

        newSocket.on('update_users', (activeUsers) => {
            setUsers(activeUsers);
        });

        newSocket.on('user_typing', (data) => {
            setTypingUsers(prev => {
                const newSet = new Set(prev);
                newSet.add(data.username);
                return newSet;
            });
        });

        newSocket.on('user_stop_typing', (data) => {
            setTypingUsers(prev => {
                const newSet = new Set(prev);
                newSet.delete(data.username);
                return newSet;
            });
        });

        newSocket.on('message_reacted', ({ messageId, reaction }) => {
            setMessages(prev => prev.map(msg => {
                if (msg.id === messageId) {
                    const existingReactions = msg.reactions || {};
                    const currentCount = existingReactions[reaction] || 0;
                    return {
                        ...msg,
                        reactions: {
                            ...existingReactions,
                            [reaction]: currentCount + 1
                        }
                    };
                }
                return msg;
            }));
        });

        return () => {
            newSocket.disconnect();
        };
    }, [currentUser]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (inputValue.trim() && socket) {
            socket.emit('send_message', {
                senderId: socket.id,
                senderName: currentUser.username,
                text: inputValue.trim(),
                avatar: currentUser.avatar,
                type: 'user'
            });
            socket.emit('stop_typing', { username: currentUser.username });
            setInputValue('');
        }
    };

    const handleInputChange = (e) => {
        setInputValue(e.target.value);

        if (socket) {
            socket.emit('typing', { username: currentUser.username });

            if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

            typingTimeoutRef.current = setTimeout(() => {
                socket.emit('stop_typing', { username: currentUser.username });
            }, 1500);
        }
    };

    const formatTime = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleDoubleTap = (messageId) => {
        if (socket) {
            socket.emit('react_message', { messageId, reaction: '❤️' });
        }
    };

    return (
        <div className="chat-container animated-enter">
            <div className="chat-main">
                <div className="chat-messages">
                    {messages.map((msg) => {
                        if (msg.type === 'system') {
                            return (
                                <div key={msg.id} className="message-bubble system">
                                    {msg.text}
                                </div>
                            );
                        }
                        const isOwn = msg.senderId === socket?.id;
                        return (
                            <div
                                key={msg.id}
                                className={`message-bubble ${isOwn ? 'own' : 'other'}`}
                                onDoubleClick={() => handleDoubleTap(msg.id)}
                                style={{ cursor: 'pointer', userSelect: 'none' }}
                                title="Double click to like"
                            >
                                {!isOwn && (
                                    <div className="message-header">
                                        <span className="message-user">{msg.senderName}</span>
                                    </div>
                                )}
                                <div className="message-text">{msg.text}</div>
                                <div className="message-time" style={{ alignSelf: 'flex-end', marginTop: '2px' }}>
                                    {formatTime(msg.timestamp)}
                                </div>

                                {/* Reactions display */}
                                {msg.reactions && msg.reactions['❤️'] > 0 && (
                                    <div className="message-reaction liked">
                                        ❤️ <span>{msg.reactions['❤️']}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {Array.from(typingUsers).map(username => (
                        <div key={`typing-${username}`} className="typing-indicator">
                            <div style={{ fontSize: '11px', marginRight: '8px', color: 'var(--text-muted)' }}>
                                {username} is typing
                            </div>
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                        </div>
                    ))}

                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-container">
                    <form className="chat-input-form" onSubmit={handleSendMessage}>
                        <input
                            type="text"
                            className="chat-input"
                            placeholder="Type a message..."
                            value={inputValue}
                            onChange={handleInputChange}
                        />
                        <button type="submit" className="chat-send-btn" disabled={!inputValue.trim()}>
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>

            <div className="users-sidebar glass-panel">
                <div className="users-header">Active Users • {users.length}</div>
                <div className="user-list">
                    {users.map((u) => (
                        <div key={u.id} className="user-item">
                            <div className="user-avatar">
                                <img src={u.avatar} alt={u.username} />
                                <div className="status-indicator"></div>
                            </div>
                            <div className="user-details">
                                <span className="name">{u.username} {u.id === socket?.id ? '(You)' : ''}</span>
                                <span className="status">Online</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
