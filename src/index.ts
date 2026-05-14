import { router } from './utils/router.js';

const PORT = parseInt(process.env['PORT'] || '3000', 10);

const server = Bun.serve({
  port: PORT,
  fetch(request) {
    return router.handle(request);
  },
});

console.log(`Server running at http://localhost:${server.port}`);