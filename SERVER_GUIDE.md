# Server Responsiveness Troubleshooting Guide

## What Changed
Your development startup has been improved to ensure the server is responsive:

1. **Wait-for-server script**: Waits for the API server to be ready before starting Vite
2. **Enhanced error handling**: Server now reports port conflicts and startup errors clearly
3. **Improved proxy configuration**: Vite proxy now handles timeouts and shows meaningful errors

## Starting the Dev Server

```bash
npm run dev
```

Expected output:
```
[server] ✓ API server listening on http://127.0.0.1:5174
Waiting for server on http://127.0.0.1:5174...
✓ Server is ready on http://127.0.0.1:5174
VITE v... ready in ... ms
➜  Local:   http://localhost:5173/
```

Then open: **http://localhost:5173/**

## Troubleshooting

### Issue: "Port 5174 is already in use"
**Solution**: Kill the process using that port:
```bash
# Find what's using port 5174
lsof -i :5174

# Kill it (replace PID with the process ID)
kill -9 <PID>

# Or use this command for macOS/Linux:
pkill -f "node server"
```

### Issue: "Server is unavailable" in browser
**Check 1**: Verify the server is running:
```bash
curl http://127.0.0.1:5174/api/health
```

**Check 2**: Clear your browser cache:
- Open DevTools (F12)
- Right-click refresh button → "Hard refresh"

**Check 3**: Check for environment variable issues:
```bash
# Verify port env vars are correct
echo $PORT  # Should be empty (uses default 5174)
echo $HOST  # Should be empty (uses default 0.0.0.0)
```

### Issue: Vite proxy errors in console
This is now handled gracefully. The proxy will:
- Wait up to 30 seconds for the server
- Show clear error messages if unavailable
- Allow you to refresh the page once server is ready

### Issue: Pages still not loading after server starts
Try these steps in order:
1. Stop the dev server (Ctrl+C)
2. Kill any orphaned processes: `pkill -f "node server" && pkill -f "vite"`
3. Delete node_modules and reinstall: `rm -rf node_modules && npm install`
4. Start fresh: `npm run dev`

## API Health Check

To verify the server is working, visit:
**http://127.0.0.1:5174/api/health**

Should return: `{"ok":true}`

## For Production Builds

The API server can serve the built frontend in production:
```bash
npm run build
npm run start:dist
```

Then visit: **http://localhost:5174**

## Environment Variables

Optional environment variables (in `.env`):
- `PORT=5174` - API server port (default: 5174)
- `HOST=127.0.0.1` - API server host (default: 0.0.0.0)
- `VITE_DEV_PORT=5173` - Frontend dev server port (default: 5173)
- `NODE_ENV=development` - Set to "production" to serve dist/

