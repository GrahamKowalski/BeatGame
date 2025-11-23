/**
 * WebRTC Signaling Server
 * Simple WebSocket server for establishing peer-to-peer connections
 * Run with: node signaling-server.js
 */

const WebSocket = require('ws');
const http = require('http');

const PORT = process.env.PORT || 8080;

// Create HTTP server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('WebRTC Signaling Server Running\n');
});

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Store lobbies and connections
const lobbies = new Map();

wss.on('connection', (ws) => {
  console.log('New client connected');
  
  let currentLobby = null;
  let clientId = null;

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);
      
      switch (data.type) {
        case 'create-lobby':
          currentLobby = data.lobbyId;
          clientId = data.clientId;
          
          if (!lobbies.has(currentLobby)) {
            lobbies.set(currentLobby, new Map());
          }
          
          lobbies.get(currentLobby).set(clientId, ws);
          
          ws.send(JSON.stringify({
            type: 'lobby-created',
            lobbyId: currentLobby,
            clientId: clientId
          }));
          
          console.log(`Lobby created: ${currentLobby} by ${clientId}`);
          break;
          
        case 'join-lobby':
          currentLobby = data.lobbyId;
          clientId = data.clientId;
          
          if (!lobbies.has(currentLobby)) {
            ws.send(JSON.stringify({
              type: 'error',
              message: 'Lobby does not exist'
            }));
            return;
          }
          
          const lobby = lobbies.get(currentLobby);
          
          // Check lobby capacity (max 4 players)
          if (lobby.size >= 4) {
            ws.send(JSON.stringify({
              type: 'error',
              message: 'Lobby is full'
            }));
            return;
          }
          
          lobby.set(clientId, ws);
          
          // Notify all existing members
          const existingMembers = Array.from(lobby.keys()).filter(id => id !== clientId);
          
          ws.send(JSON.stringify({
            type: 'lobby-joined',
            lobbyId: currentLobby,
            clientId: clientId,
            existingMembers: existingMembers
          }));
          
          // Notify existing members of new peer
          existingMembers.forEach(peerId => {
            const peerWs = lobby.get(peerId);
            if (peerWs && peerWs.readyState === WebSocket.OPEN) {
              peerWs.send(JSON.stringify({
                type: 'peer-joined',
                peerId: clientId
              }));
            }
          });
          
          console.log(`${clientId} joined lobby: ${currentLobby}`);
          break;
          
        case 'signal':
          // Forward WebRTC signaling messages
          if (currentLobby && lobbies.has(currentLobby)) {
            const lobby = lobbies.get(currentLobby);
            const targetWs = lobby.get(data.targetId);
            
            if (targetWs && targetWs.readyState === WebSocket.OPEN) {
              targetWs.send(JSON.stringify({
                type: 'signal',
                senderId: clientId,
                signal: data.signal
              }));
            }
          }
          break;
          
        default:
          console.log('Unknown message type:', data.type);
      }
    } catch (error) {
      console.error('Error processing message:', error);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
    
    if (currentLobby && clientId && lobbies.has(currentLobby)) {
      const lobby = lobbies.get(currentLobby);
      lobby.delete(clientId);
      
      // Notify remaining members
      lobby.forEach((peerWs, peerId) => {
        if (peerWs.readyState === WebSocket.OPEN) {
          peerWs.send(JSON.stringify({
            type: 'peer-left',
            peerId: clientId
          }));
        }
      });
      
      // Remove empty lobbies
      if (lobby.size === 0) {
        lobbies.delete(currentLobby);
        console.log(`Lobby ${currentLobby} removed (empty)`);
      }
    }
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

server.listen(PORT, () => {
  console.log(`Signaling server running on port ${PORT}`);
});