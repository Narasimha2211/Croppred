const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Store active connections
const activeConnections = {
  farmers: new Map(),
  experts: new Map()
};

// Chat rooms
const chatRooms = new Map();

io.on('connection', (socket) => {
  console.log('New connection:', socket.id);

  // Farmer joins chat
  socket.on('farmer_join', (farmerData) => {
    activeConnections.farmers.set(socket.id, {
      ...farmerData,
      socketId: socket.id
    });

    // Find available expert
    const availableExpert = Array.from(activeConnections.experts.values())
      .find(expert => expert.isAvailable);

    if (availableExpert) {
      // Create chat room
      const roomId = `chat_${socket.id}_${availableExpert.socketId}`;
      chatRooms.set(roomId, {
        farmer: socket.id,
        expert: availableExpert.socketId,
        startTime: new Date()
      });

      // Join both to room
      socket.join(roomId);
      io.sockets.sockets.get(availableExpert.socketId).join(roomId);

      // Mark expert as busy
      availableExpert.isAvailable = false;

      // Notify farmer
      socket.emit('expert_joined', {
        name: availableExpert.name,
        expertise: availableExpert.expertise
      });

      // Notify expert
      io.to(availableExpert.socketId).emit('farmer_joined', {
        name: farmerData.name,
        roomId: roomId
      });

      console.log(`Chat room created: ${roomId}`);
    } else {
      socket.emit('no_expert_available');
    }
  });

  // Expert joins
  socket.on('expert_join', (expertData) => {
    activeConnections.experts.set(socket.id, {
      ...expertData,
      socketId: socket.id,
      isAvailable: true
    });
    
    console.log('Expert joined:', expertData.name);
    socket.join('experts');
  });

  // Handle farmer messages
  socket.on('farmer_message', (data) => {
    const room = Array.from(chatRooms.entries())
      .find(([_, room]) => room.farmer === socket.id);

    if (room) {
      const [roomId, roomData] = room;
      io.to(roomData.expert).emit('message', {
        type: 'farmer',
        message: data.message,
        timestamp: data.timestamp,
        senderName: data.farmerName
      });
    }
  });

  // Handle expert messages
  socket.on('expert_message', (data) => {
    const room = Array.from(chatRooms.entries())
      .find(([_, room]) => room.expert === socket.id);

    if (room) {
      const [roomId, roomData] = room;
      io.to(roomData.farmer).emit('message', {
        type: 'expert',
        message: data.message,
        timestamp: data.timestamp,
        senderName: data.expertName
      });
    }
  });

  // Handle typing indicators
  socket.on('typing', () => {
    const room = Array.from(chatRooms.entries())
      .find(([_, room]) => room.farmer === socket.id || room.expert === socket.id);

    if (room) {
      const [roomId, roomData] = room;
      if (roomData.farmer === socket.id) {
        io.to(roomData.expert).emit('farmer_typing');
      } else {
        io.to(roomData.farmer).emit('expert_typing');
      }
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    // Clean up connections and rooms
    activeConnections.farmers.delete(socket.id);
    activeConnections.experts.delete(socket.id);

    // Clean up chat rooms
    for (const [roomId, room] of chatRooms.entries()) {
      if (room.farmer === socket.id || room.expert === socket.id) {
        const otherSocketId = room.farmer === socket.id ? room.expert : room.farmer;
        io.to(otherSocketId).emit('chat_ended');
        chatRooms.delete(roomId);
        
        // Mark expert as available again
        if (room.expert !== socket.id) {
          const expert = activeConnections.experts.get(room.expert);
          if (expert) {
            expert.isAvailable = true;
          }
        }
      }
    }
  });
});

// API endpoints
app.get('/api/experts/online', (req, res) => {
  const onlineExperts = Array.from(activeConnections.experts.values())
    .map(expert => ({
      name: expert.name,
      expertise: expert.expertise,
      isAvailable: expert.isAvailable
    }));
  
  res.json(onlineExperts);
});

app.get('/api/stats', (req, res) => {
  res.json({
    onlineExperts: activeConnections.experts.size,
    activeFarmers: activeConnections.farmers.size,
    activeChatRooms: chatRooms.size
  });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`💬 Chat server running on port ${PORT}`);
});