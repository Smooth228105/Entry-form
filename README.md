# Sign-in Form Test

A React sign-in form application with TypeScript, React Query, and MSW (Mock Service Worker) for API mocking.

## Features

- ✅ React with TypeScript
- ✅ React Query for API state management
- ✅ MSW for API mocking
- ✅ Form validation (email format, required fields)
- ✅ Responsive design (desktop + mobile)
- ✅ Comprehensive error handling
- ✅ Loading states with spinner
- ✅ Success feedback

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── api/
│   ├── auth.ts          # API functions for authentication
│   └── types.ts         # TypeScript types for API
├── app/
│   └── queryClient.ts   # React Query client configuration
├── components/
│   └── AuthForm/
│       ├── AuthForm.tsx # Main form component
│       ├── AuthForm.css # Component styles
│       └── index.ts     # Component exports
├── mocks/
│   ├── browser.ts       # MSW browser setup
│   └── handlers.ts      # MSW request handlers
├── pages/
│   └── LoginPage.tsx    # Login page component
├── App.tsx              # Main app component
├── main.tsx             # App entry point with MSW init
└── index.css            # Global styles
```

## Testing Different Scenarios

The mock API supports various test scenarios based on the email used:

### Successful Login
- **Email:** `test@example.com`
- **Password:** `password123`
- **Result:** Successful login with JWT token

### Invalid Credentials (401)
- **Email:** `test@example.com`
- **Password:** `wrongpassword` (any password except `password123`)
- **Result:** "Incorrect email or password."

### User Not Found (404)
- **Email:** `notfound@example.com`
- **Password:** any
- **Result:** "User not found."

### Server Error (500)
- **Email:** `error@example.com`
- **Password:** any
- **Result:** "Server error. Please try again later."

### Slow Response (3 seconds delay)
- **Email:** `slow@example.com`
- **Password:** `password123`
- **Result:** Successful login after 3 second delay

### Request Timeout
- **Email:** `timeout@example.com`
- **Password:** any
- **Result:** "Request timed out. Please try again."

### Network Error / Offline
- **Email:** `offline@example.com`
- **Password:** any
- **Result:** "Connection problem. Please check your network."

### Default (Invalid Credentials)
- **Email:** any other email
- **Password:** any
- **Result:** "Incorrect email or password."

## API Endpoints

### POST /api/auth/login

**Request Body:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "token": "fake-jwt-token",
  "user": {
    "id": 1,
    "email": "test@example.com"
  }
}
```

**Error Responses:**

401 - Invalid Credentials:
```json
{
  "error": "invalid_credentials",
  "message": "Email or password is incorrect"
}
```

404 - User Not Found:
```json
{
  "error": "user_not_found",
  "message": "User does not exist"
}
```

500 - Server Error:
```json
{
  "error": "server_error",
  "message": "Something went wrong"
}
```

## Form Validation

- **Email:** Required, must be valid email format
- **Password:** Required
- **Submit Button:** Disabled until form is valid

## Error Messages Mapping

| API Error | UI Message |
|-----------|------------|
| 401 (invalid_credentials) | "Incorrect email or password." |
| 404 (user_not_found) | "User not found." |
| 500 (server_error) | "Server error. Please try again later." |
| Network error | "Connection problem. Please check your network." |
| Timeout | "Request timed out. Please try again." |

## Technologies Used

- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite](https://vitejs.dev/) - Build tool
- [React Query](https://tanstack.com/query) - Server state management
- [Axios](https://axios-http.com/) - HTTP client
- [MSW](https://mswjs.io/) - API mocking

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

MIT
