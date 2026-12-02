import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');

const port =
  process.env.NGINX_PORT && process.env.NGINX_PORT === process.env.PORT
    ? Number(process.env.DEFAULT_APP_PORT) || 3000
    : Number(process.env.PORT) || 3000;

app.get('/api/health', (_req, res) => {
  res.status(200).json({status: 'ok'});
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  const {createServer: createViteServer} = await import('vite');
  const vite = await createViteServer({
    server: {middlewareMode: true},
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
