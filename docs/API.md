# API Documentation

This static site uses a single serverless endpoint to handle contact form submissions securely.

## 📥 POST `/api/send-email`

Sends an email via Resend using a secure backend function. Prevents exposure of the Resend API key.

### Request

- **Method**: `POST`
- **URL**: `/api/send-email` (proxied via `VITE_RESEND_FUNCTION_URL`)
- **Headers**:
  ```json
  {
    "Content-Type": "application/json"
  }
  ```
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hi, I'd like to work together!"
  }
  ```

### Response

#### ✅ Success (200)

```json
{
  "success": true
}
```

#### ❌ Error (500)

```json
{
  "success": false,
  "error": "Failed to send email"
}
```

### Example: curl

```bash
curl -X POST https://your-portfolio.vercel.app/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "message": "Love your work! Let's connect."
  }'
```

### Error Codes

| Code | Meaning |
|------|--------|
| `400` | Invalid JSON or missing fields |
| `500` | Server error (e.g., Resend failure, invalid API key) |

> 🔐 The `RESEND_API_KEY` must be set in the serverless environment — never committed to version control.

### Security

- Uses Vercel serverless functions to hide credentials
- No client-side API keys
- Rate limiting recommended in production (via Vercel middleware or Resend)

### Logging

All errors are logged to your Vercel dashboard. Consider integrating with Sentry or PostHog for enhanced observability.