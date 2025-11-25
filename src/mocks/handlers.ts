import { http, HttpResponse, delay } from 'msw';
import type { LoginCredentials, LoginResponse, ApiError } from '../api/types';

// Test credentials for different scenarios
const TEST_USERS = {
  valid: {
    email: 'test@example.com',
    password: 'password123',
  },
  notFound: {
    email: 'notfound@example.com',
  },
  serverError: {
    email: 'error@example.com',
  },
  slowResponse: {
    email: 'slow@example.com',
    password: 'password123',
  },
  timeout: {
    email: 'timeout@example.com',
  },
  offline: {
    email: 'offline@example.com',
  },
};

export const handlers = [
  // Login endpoint
  http.post('/api/auth/login', async ({ request }) => {
    const body = await request.json() as LoginCredentials;
    const { email, password } = body;

    // Simulate slow response (3 seconds)
    if (email === TEST_USERS.slowResponse.email) {
      await delay(3000);
      const response: LoginResponse = {
        token: 'fake-jwt-token-slow',
        user: {
          id: 2,
          email: email,
        },
      };
      return HttpResponse.json(response);
    }

    // Simulate timeout (30 seconds - will trigger axios timeout)
    if (email === TEST_USERS.timeout.email) {
      await delay(30000);
      return HttpResponse.json({ message: 'This should timeout' });
    }

    // Simulate network error / offline
    if (email === TEST_USERS.offline.email) {
      return HttpResponse.error();
    }

    // Simulate server error (500)
    if (email === TEST_USERS.serverError.email) {
      await delay(500);
      const errorResponse: ApiError = {
        error: 'server_error',
        message: 'Something went wrong',
      };
      return HttpResponse.json(errorResponse, { status: 500 });
    }

    // Simulate user not found (404)
    if (email === TEST_USERS.notFound.email) {
      await delay(500);
      const errorResponse: ApiError = {
        error: 'user_not_found',
        message: 'User does not exist',
      };
      return HttpResponse.json(errorResponse, { status: 404 });
    }

    // Simulate invalid credentials (401)
    if (email === TEST_USERS.valid.email && password !== TEST_USERS.valid.password) {
      await delay(500);
      const errorResponse: ApiError = {
        error: 'invalid_credentials',
        message: 'Email or password is incorrect',
      };
      return HttpResponse.json(errorResponse, { status: 401 });
    }

    // Simulate successful login
    if (email === TEST_USERS.valid.email && password === TEST_USERS.valid.password) {
      await delay(800);
      const response: LoginResponse = {
        token: 'fake-jwt-token',
        user: {
          id: 1,
          email: email,
        },
      };
      return HttpResponse.json(response);
    }

    // Default: invalid credentials for any other email
    await delay(500);
    const errorResponse: ApiError = {
      error: 'invalid_credentials',
      message: 'Email or password is incorrect',
    };
    return HttpResponse.json(errorResponse, { status: 401 });
  }),
];

// Export test credentials for documentation
export { TEST_USERS };
