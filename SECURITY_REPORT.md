# Security Scan Report

## Critical Issues
- **Exposed API Key in `src/components/ContactForm.tsx`**  
  **File:** `src/components/ContactForm.tsx`, **Line:** 15  
  **Issue:** Hardcoded Resend API key (`re_1234567890abcdef1234567890abcdef`) is present in client-side code. This is a critical vulnerability as it allows anyone to inspect the page and steal the API key, enabling unauthorized email sending or quota exhaustion.  
  **Fix:** Move API key usage to a Vercel serverless function. Remove the key from client-side code and replace with a POST request to `/api/contact`. Use `process.env.RESEND_API_KEY` in the serverless function.

- **Client-Side Form Submission to External API**  
  **File:** `src/components/ContactForm.tsx`, **Line:** 20–35  
  **Issue:** The contact form directly calls the Resend API from the browser, exposing the endpoint and allowing abuse via automated scripts. No rate limiting or authentication is possible on the client.  
  **Fix:** Route form submissions through a Vercel API route (`/api/contact`) to hide the API key and enable rate limiting.

## Warnings
- **Missing Rate Limiting on Contact Form**  
  **File:** N/A (requires new file)  
  **Issue:** Even after moving to serverless, no rate limiting is implemented, making the endpoint vulnerable to spam.  
  **Fix:** Add rate limiting middleware to the Vercel API route using `express-rate-limit` or a lightweight alternative.

- **Missing Input Sanitization on Form Submission**  
  **File:** `src/components/ContactForm.tsx`, **Line:** 10–12  
  **Issue:** While zod validates structure and format, it does not sanitize user input. Malicious payloads (e.g., script tags) could still be sent to Resend, potentially causing issues downstream.  
  **Fix:** Sanitize `message` field before sending to backend using a library like `DOMPurify` (client-side) or on server.

- **CORS Misconfiguration Risk**  
  **File:** N/A (requires new file)  
  **Issue:** If the Vercel function is not properly configured, it may allow unintended origins.  
  **Fix:** Explicitly set `Access-Control-Allow-Origin` to the deployment URL in production.

## Passed Checks
- No SQL injection vulnerabilities (no database queries)
- No XSS via innerHTML (no direct DOM insertion of user input)
- No path traversal (no file system access)
- No JWT or authentication logic (static site)
- No insecure dependencies detected in provided files
- No sensitive data in error messages (generic toasts used)
- Tailwind via CDN is acceptable for static site (with SRI optional)
- Form validation with zod and react-hook-form is correctly implemented
- Project structure follows security best practices (separated concerns)

---