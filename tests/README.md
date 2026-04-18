# Test Suite for Portfolio Pro

## How to Run
1. Install dependencies:
```bash
npm install vitest jsdom @testing-library/react @testing-library/dom
```

2. Run tests:
```bash
npm test
# or
npx vitest
```

## Test Coverage

### `app.test.js`
- Verifies UI renders correctly on load
- Checks presence of hero, about, projects, and contact form
- Tests form submission flow and toast notifications
- Uses mocked `react-hook-form` and `sonner` to isolate frontend logic

### `api.test.js`
- Tests the `sendContactEmail` function in `resend-contact.ts`
- Mocks `fetch` to simulate API calls to `/api/contact`
- Validates correct payload structure and error handling
- Ensures network failures and server errors are properly caught

> Note: These tests assume the Vercel serverless function (`/api/contact`) is properly secured and uses environment variables for the Resend API key.