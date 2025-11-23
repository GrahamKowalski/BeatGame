# SYNTHJAM - Deployment Guide

This guide covers deploying SYNTHJAM to production so you can share it with the world!

## 📦 Overview

SYNTHJAM consists of two parts:
1. **Signaling Server** (Node.js) - Coordinates WebRTC connections
2. **Client App** (React) - The game interface

## 🔧 Part 1: Deploy Signaling Server

The signaling server needs to run 24/7 on a server with a public IP.

### Option A: Heroku (Easiest)

1. **Create a Heroku account** at https://heroku.com

2. **Install Heroku CLI**
```bash
npm install -g heroku
```

3. **Create a Procfile** in your project root:
```
web: node signaling-server.js
```

4. **Deploy**
```bash
heroku login
heroku create synthjam-signaling
git add .
git commit -m "Deploy signaling server"
git push heroku main
```

5. **Note your server URL**: `wss://synthjam-signaling.herokuapp.com`

### Option B: DigitalOcean/AWS (More Control)

1. **Create a VPS** (Ubuntu 22.04 recommended)

2. **SSH into your server**
```bash
ssh root@your-server-ip
```

3. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Clone your repository**
```bash
git clone https://github.com/yourusername/synthjam.git
cd synthjam
npm install --production
```

5. **Install PM2 (process manager)**
```bash
npm install -g pm2
pm2 start signaling-server.js
pm2 startup
pm2 save
```

6. **Setup Nginx reverse proxy** (for WSS support)
```bash
sudo apt install nginx
```

Create `/etc/nginx/sites-available/synthjam`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/synthjam /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

7. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

Your signaling server is now at `wss://your-domain.com`

### Option C: Railway (Modern Alternative)

1. Go to https://railway.app
2. Create new project from GitHub
3. Add `signaling-server.js` as the start command
4. Railway will auto-detect and deploy
5. Note the generated URL

## 🌐 Part 2: Deploy Client App

### Update Signaling URL

Before building, update `BeatMakingGame.jsx` around line 745:
```javascript
networkManagerRef.current = new NetworkManager(
  'wss://your-server-url.com', // Update this!
  handleStateUpdate
);
```

### Option A: Netlify (Recommended)

1. **Build the app**
```bash
npm run build
```

2. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

3. **Deploy**
```bash
netlify deploy --prod --dir=dist
```

Follow prompts to create/link site.

### Option B: Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel --prod
```

### Option C: GitHub Pages

1. **Update `vite.config.js`**
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/synthjam/', // Your repo name
  build: {
    outDir: 'dist'
  }
});
```

2. **Build and deploy**
```bash
npm run build
npm install -g gh-pages
gh-pages -d dist
```

3. Enable GitHub Pages in repository settings

### Option D: Cloudflare Pages

1. Connect your GitHub repository to Cloudflare Pages
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy!

## 🔒 Security Considerations

### For Production:

1. **Rate Limiting**: Add rate limiting to signaling server
```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
```

2. **CORS**: Restrict allowed origins
```javascript
const allowedOrigins = ['https://your-client-url.com'];
// Add origin checking
```

3. **Environment Variables**: Store configuration in `.env`
```bash
PORT=8080
NODE_ENV=production
MAX_LOBBIES=100
```

4. **STUN/TURN Servers**: For better connectivity, consider:
   - [Twilio](https://www.twilio.com/docs/stun-turn)
   - [Xirsys](https://xirsys.com/)
   - Self-hosted [coturn](https://github.com/coturn/coturn)

Update in `BeatMakingGame.jsx`:
```javascript
const pc = new RTCPeerConnection({
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    {
      urls: 'turn:your-turn-server.com:3478',
      username: 'username',
      credential: 'password'
    }
  ]
});
```

## 📊 Monitoring

### Server Monitoring

Add logging to signaling server:
```javascript
const winston = require('winston');
const logger = winston.createLogger({
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Client Analytics

Add analytics to track usage:
```javascript
// Google Analytics
import ReactGA from 'react-ga4';
ReactGA.initialize('G-XXXXXXXXXX');

// Track lobby creation
ReactGA.event({
  category: 'Lobby',
  action: 'Created'
});
```

## 🚀 Performance Optimization

### Client Optimizations

1. **Code Splitting**
```javascript
const BeatMakingGame = lazy(() => import('./BeatMakingGame'));
```

2. **Asset Optimization**
- Minify bundle: Vite does this automatically
- Enable compression in server

3. **CDN**: Use CDN for static assets
```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          tone: ['tone']
        }
      }
    }
  }
});
```

### Server Optimizations

1. **Compression**
```javascript
const compression = require('compression');
app.use(compression());
```

2. **Connection Pooling**: Limit concurrent connections
```javascript
const MAX_CONNECTIONS = 1000;
let currentConnections = 0;

wss.on('connection', (ws) => {
  if (currentConnections >= MAX_CONNECTIONS) {
    ws.close();
    return;
  }
  currentConnections++;
});
```

## 🌍 Custom Domain

### For Client (Netlify Example)

1. Add domain in Netlify dashboard
2. Update DNS records:
```
Type: CNAME
Name: @
Value: your-site.netlify.app
```

### For Server

1. Point A record to server IP:
```
Type: A
Name: api
Value: YOUR_SERVER_IP
```

2. Update client to use `wss://api.your-domain.com`

## 📋 Pre-Launch Checklist

- [ ] Signaling server deployed and accessible
- [ ] SSL/TLS certificates configured (wss://)
- [ ] Client updated with production signaling URL
- [ ] Rate limiting enabled
- [ ] Error logging configured
- [ ] Analytics setup (optional)
- [ ] Tested with multiple users across different networks
- [ ] Custom domain configured (optional)
- [ ] Backup strategy for server
- [ ] Monitoring/alerts configured

## 🎯 Estimated Costs

### Minimal Setup (Free Tier)
- **Signaling**: Heroku/Railway free tier or $5/mo
- **Client**: Netlify/Vercel free tier
- **Total**: $0-5/month for < 1000 users

### Production Setup
- **Signaling**: DigitalOcean droplet $6/mo or AWS t3.micro
- **Client**: Cloudflare Pages (free)
- **TURN Server**: Xirsys $10-50/mo or self-hosted
- **Total**: $16-60/month for thousands of users

## 🆘 Common Issues

**WebSocket connection fails**
- Ensure server has SSL (wss:// not ws://)
- Check firewall allows port 443
- Verify CORS settings

**High latency**
- Use TURN servers for NAT traversal
- Choose server location near users
- Consider multiple regional servers

**Server crashes**
- Use PM2 for auto-restart
- Increase server resources
- Add error handling

## 📚 Additional Resources

- [WebRTC Best Practices](https://webrtc.org/getting-started/overview)
- [Tone.js Performance Tips](https://github.com/Tonejs/Tone.js/wiki/Performance)
- [Netlify Docs](https://docs.netlify.com/)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)

---

**Ready to share your creation with the world! 🚀**
