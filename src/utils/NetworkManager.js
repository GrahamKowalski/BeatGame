
// ============================================================================
// WEBRTC NETWORKING
// ============================================================================

class NetworkManager {
  constructor(signalingUrl, onStateUpdate, onPeerLeft) {
    this.signalingUrl = signalingUrl;
    this.onStateUpdate = onStateUpdate;
    this.onPeerLeft = onPeerLeft;
    this.ws = null;
    this.peers = new Map();
    this.clientId = this.generateId();
    this.lobbyId = null;
  }

  generateId() {
    return Math.random().toString(36).substring(2, 15);
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.signalingUrl);

      this.ws.onopen = () => {
        console.log('Connected to signaling server');
        resolve();
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        reject(error);
      };

      this.ws.onmessage = (event) => {
        this.handleSignalingMessage(JSON.parse(event.data));
      };

      this.ws.onclose = () => {
        console.log('Disconnected from signaling server');
      };
    });
  }

  async createLobby() {
    this.lobbyId = this.generateId();
    
    this.ws.send(JSON.stringify({
      type: 'create-lobby',
      lobbyId: this.lobbyId,
      clientId: this.clientId
    }));

    return this.lobbyId;
  }

  async joinLobby(lobbyId) {
    this.lobbyId = lobbyId;
    
    this.ws.send(JSON.stringify({
      type: 'join-lobby',
      lobbyId: this.lobbyId,
      clientId: this.clientId
    }));
  }

  async handleSignalingMessage(message) {
    console.log('Signaling message:', message.type, message);
    
    switch (message.type) {
      case 'lobby-created':
        console.log('✓ Lobby created:', message.lobbyId);
        break;

      case 'lobby-joined':
        console.log('✓ Joined lobby:', message.lobbyId);
        console.log('  Existing members:', message.existingMembers);
        
        // Connect to existing members
        for (const peerId of message.existingMembers) {
          console.log(`  Connecting to existing member: ${peerId}`);
          await this.createPeerConnection(peerId, true);
        }
        break;

      case 'peer-joined':
        console.log('✓ Peer joined:', message.peerId);
        await this.createPeerConnection(message.peerId, false);
        break;

      case 'peer-left':
        console.log('✗ Peer left:', message.peerId);
        this.closePeerConnection(message.peerId);
        if (this.onPeerLeft) {
          this.onPeerLeft(message.peerId);
        }
        break;

      case 'signal':
        await this.handleSignal(message.senderId, message.signal);
        break;

      case 'error':
        console.error('❌ Signaling error:', message.message);
        break;
    }
  }

  async createPeerConnection(peerId, isInitiator) {
    console.log(`Creating peer connection with ${peerId} (initiator: ${isInitiator})`);
    
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    // Store peer connection IMMEDIATELY before doing anything else
    this.peers.set(peerId, { pc, dataChannel: null });
    console.log(`  Peer ${peerId} added to peers map. Total peers: ${this.peers.size}`);

    // Create data channel
    let dataChannel;
    if (isInitiator) {
      console.log(`  Creating data channel as initiator for ${peerId}`);
      dataChannel = pc.createDataChannel('gameState');
      this.setupDataChannel(peerId, dataChannel);
    } else {
      console.log(`  Waiting for data channel as responder for ${peerId}`);
      pc.ondatachannel = (event) => {
        console.log(`  Received data channel from ${peerId}`);
        dataChannel = event.channel;
        this.setupDataChannel(peerId, dataChannel);
      };
    }

    // Handle ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        this.sendSignal(peerId, { candidate: event.candidate });
      }
    };

    if (isInitiator) {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      this.sendSignal(peerId, { offer });
    }
  }

  setupDataChannel(peerId, channel) {
    console.log(`Setting up data channel for peer ${peerId}, current state: ${channel.readyState}`);
    
    const peer = this.peers.get(peerId);
    if (peer) {
      peer.dataChannel = channel;
      console.log(`  ✓ Updated peer ${peerId} data channel reference`);
    } else {
      console.error(`  ✗ ERROR: Peer ${peerId} not found in peers map!`);
      return; // Don't continue if peer not found
    }

    channel.onopen = () => {
      console.log(`✓ Data channel OPENED with ${peerId}`);
      
      // Count open channels
      const openChannels = Array.from(this.peers.values()).filter(p => 
        p.dataChannel && p.dataChannel.readyState === 'open'
      ).length;
      console.log(`  Total open channels: ${openChannels} / ${this.peers.size} peers`);
      
      // Request state from the peer
      this.sendToPeer(peerId, { type: 'request-state' });
    };

    channel.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.onStateUpdate(peerId, data);
    };

    channel.onclose = () => {
      console.log(`✗ Data channel CLOSED with ${peerId}`);
    };
    
    channel.onerror = (error) => {
      console.error(`✗ Data channel ERROR with ${peerId}:`, error);
    };
  }

  sendToPeer(peerId, data) {
    const peer = this.peers.get(peerId);
    
    if (!peer) {
      console.warn(`Cannot send to peer ${peerId} - peer not in map`);
      return;
    }
    
    if (!peer.dataChannel) {
      console.warn(`Cannot send to peer ${peerId} - data channel is null/undefined`);
      return;
    }
    
    const state = peer.dataChannel.readyState;
    
    if (state !== 'open') {
      console.warn(`Cannot send to peer ${peerId} - channel state: ${state} (waiting for 'open')`);
      return;
    }
    
    // Channel is ready - send the message
    try {
      peer.dataChannel.send(JSON.stringify(data));
      console.log(`✓ Sent to peer ${peerId} : ${data.type}`);
    } catch (error) {
      console.error(`✗ Failed to send to peer ${peerId}:`, error);
    }
  }

  async handleSignal(senderId, signal) {
    let peer = this.peers.get(senderId);
    
    if (!peer) {
      await this.createPeerConnection(senderId, false);
      peer = this.peers.get(senderId);
    }

    const { pc } = peer;

    if (signal.offer) {
      await pc.setRemoteDescription(new RTCSessionDescription(signal.offer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      this.sendSignal(senderId, { answer });
    } else if (signal.answer) {
      await pc.setRemoteDescription(new RTCSessionDescription(signal.answer));
    } else if (signal.candidate) {
      await pc.addIceCandidate(new RTCIceCandidate(signal.candidate));
    }
  }

  sendSignal(targetId, signal) {
    this.ws.send(JSON.stringify({
      type: 'signal',
      targetId,
      signal
    }));
  }

  broadcast(data) {
    const message = JSON.stringify(data);
    console.log('Broadcasting to', this.peers.size, 'peers:', data.type);
    
    let successCount = 0;
    let failCount = 0;
    
    this.peers.forEach((peer, peerId) => {
      if (peer.dataChannel && peer.dataChannel.readyState === 'open') {
        try {
          peer.dataChannel.send(message);
          successCount++;
          console.log('  ✓ Sent to peer', peerId);
        } catch (error) {
          console.error('  ✗ Failed to send to peer', peerId, error);
          failCount++;
        }
      } else {
        const state = peer.dataChannel ? peer.dataChannel.readyState : 'no channel';
        console.warn('  ⚠ Peer', peerId, 'channel not ready:', state);
        failCount++;
      }
    });
    
    console.log(`Broadcast complete: ${successCount} sent, ${failCount} failed`);
  }

  closePeerConnection(peerId) {
    const peer = this.peers.get(peerId);
    if (peer) {
      if (peer.dataChannel) {
        peer.dataChannel.close();
      }
      peer.pc.close();
      this.peers.delete(peerId);
    }
  }

  disconnect() {
    this.peers.forEach((_, peerId) => {
      this.closePeerConnection(peerId);
    });
    if (this.ws) {
      this.ws.close();
    }
  }
}
export default NetworkManager;