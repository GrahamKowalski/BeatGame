# SYNTHJAM - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Signaling Server
Open a terminal and run:
```bash
npm run server
```
You should see: "Signaling server running on port 8080"

### 3. Start the Client
Open a NEW terminal and run:
```bash
npm start
```
The game will open at http://localhost:3000

## 🎮 How to Play

### Creating a Session
1. Click **"CREATE LOBBY"** on the main screen
2. Copy the **Lobby ID** that appears
3. Share it with friends (up to 3 more players)

### Joining a Session
1. Get the Lobby ID from the host
2. Paste it in the input field
3. Click **"JOIN LOBBY"**

### Making Music
1. **Choose Your Instrument**: Click one of the 6 instrument buttons
   - 🥁 Drums - Kicks and snares
   - 🎸 Bass - Deep low-end grooves
   - 🎹 Melody - Lead melodies
   - 🎵 Harmony - Chord progressions
   - 🎤 Lead - Synth leads
   - 🎼 Arpeggios - Note sequences

2. **Select a Pattern**: Choose from 8 unique patterns per instrument

3. **Start Playing**: Press the **▶ PLAY** button

4. **Adjust Global Parameters**:
   - **TEMPO**: Change the speed (60-200 BPM)
   - **PITCH**: Transpose up/down
   - **KEY SHIFT**: Change musical key

5. **Record**: Click **⏺ RECORD** to save your jam!

## 🎵 Tips for Great Jams

- **Start Simple**: Begin with drums and bass
- **Layer Gradually**: Add instruments one at a time
- **Experiment**: Try different combinations
- **Sync Changes**: Wait for the beat indicator to loop before switching patterns
- **Communicate**: Use voice chat externally for best coordination

## ⚡ Keyboard Shortcuts

Currently all controls are mouse/touch based, but you can extend the code to add keyboard shortcuts!

## 🔧 Troubleshooting

**Can't connect?**
- Make sure the signaling server is running (npm run server)
- Check that nothing else is using port 8080 or 3000

**No sound?**
- Click the PLAY button (browsers require user interaction for audio)
- Check your system volume

**Players not syncing?**
- Ensure all players are on the same version of the code
- Check your internet connection

## 📝 Next Steps

Want to customize? Check out the main README.md for:
- Adding new instruments
- Creating custom patterns
- Deploying to production
- Advanced audio effects

---

**Enjoy making music! 🎶**
