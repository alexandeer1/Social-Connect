const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

let users = [];

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join_chat', (data) => {
    const user = { id: socket.id, username: data.username, avatar: data.avatar };
    users.push(user);
    io.emit('update_users', users);
    socket.broadcast.emit('receive_message', {
      id: Date.now().toString(),
      type: 'system',
      text: `${data.username} joined the chat.`,
      timestamp: new Date().toISOString()
    });
  });

  socket.on('send_message', (data) => {
    const message = {
      ...data,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    io.emit('receive_message', message);
  });

  socket.on('typing', (data) => {
    socket.broadcast.emit('user_typing', data);
  });

  socket.on('stop_typing', (data) => {
    socket.broadcast.emit('user_stop_typing', data);
  });

  socket.on('react_message', (data) => {
    io.emit('message_reacted', data);
  });

  socket.on('disconnect', () => {
    const user = users.find(u => u.id === socket.id);
    users = users.filter(u => u.id !== socket.id);
    io.emit('update_users', users);
    if (user) {
      io.emit('receive_message', {
        id: Date.now().toString(),
        type: 'system',
        text: `${user.username} left the chat.`,
        timestamp: new Date().toISOString()
      });
    }
    console.log('User disconnected:', socket.id);
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
