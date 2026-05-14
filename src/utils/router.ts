import { UserController } from '../controllers/UserController.js';

type Handler = (_request: Request, _params?: Record<string, string>) => Promise<Response>;

interface Route {
  method: string;
  path: string;
  handler: Handler;
}

export class Router {
  private routes: Route[] = [];

  add(method: string, path: string, handler: Handler): void {
    this.routes.push({ method, path, handler });
  }

  get(path: string, handler: Handler): void {
    this.add('GET', path, handler);
  }

  post(path: string, handler: Handler): void {
    this.add('POST', path, handler);
  }

  put(path: string, handler: Handler): void {
    this.add('PUT', path, handler);
  }

  delete(path: string, handler: Handler): void {
    this.add('DELETE', path, handler);
  }

  match(method: string, pathname: string): { handler: Handler; params: Record<string, string> } | null {
    for (const route of this.routes) {
      if (route.method !== method) continue;

      const paramNames: string[] = [];
      const regexPath = route.path.replace(/:(\w+)/g, (_, name) => {
        paramNames.push(name);
        return '([^/]+)';
      });

      const regex = new RegExp(`^${regexPath}$`);
      const match = pathname.match(regex);

      if (match) {
        const params: Record<string, string> = {};
        paramNames.forEach((name, index) => {
          const value = match[index + 1];
          if (value !== undefined) {
            params[name] = value;
          }
        });
        return { handler: route.handler, params };
      }
    }
    return null;
  }

  handle(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const match = this.match(request.method, url.pathname);

    if (!match) {
      return Promise.resolve(
        new Response(JSON.stringify({ error: 'Not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        })
      );
    }

    return match.handler(request, match.params);
  }
}

export const router = new Router();

router.get('/users', () => UserController.getAll());
router.get('/users/:id', (_req, params) => {
  const id = params?.['id'];
  return UserController.getById(id ? parseInt(id) : 0);
});
router.post('/users', (req) => UserController.create(req));
router.put('/users/:id', (req, params) => {
  const id = params?.['id'];
  return UserController.update(id ? parseInt(id) : 0, req);
});
router.delete('/users/:id', (_req, params) => {
  const id = params?.['id'];
  return UserController.delete(id ? parseInt(id) : 0);
});