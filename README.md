# Portfolio Pro

A clean, responsive personal portfolio website built with React and Vite. This static site features a hero section, about paragraph, three project cards, and a contact form powered by Resend via a Vercel serverless function. Designed with warm minimalism in mind — focused on readability, accessibility, and subtle interactivity.

## ✨ Features

- **Hero Section**: Prominent display of name and role
- **About Section**: Brief descriptive paragraph
- **Project Showcase**: Three responsive project cards with hover effects
- **Contact Form**: Validated form using `react-hook-form` and `zod`, with submission handled securely via Vercel function
- **Toast Notifications**: User feedback powered by `sonner`
- **Animations**: Subtle entrance and hover animations using `Framer Motion`
- **Accessibility & UX**: WCAG AA compliant colors, touch targets ≥44px, semantic HTML

## 🛠 Tech Stack

| Layer         | Technology                          |
|-------------|-------------------------------------|
| Framework   | [Vite](https://vitejs.dev/) + React/TypeScript |
| Styling     | [Tailwind CSS](https://tailwindcss.com/) (via CDN) |
| Animations  | [Framer Motion](https://www.framer.com/motion/) |
| Forms       | [react-hook-form](https://react-hook-form.com/) + [zod](https://zod.dev/) |
| Toasts      | [sonner](https://sonner.emilkowal.dev/) |
| Email       | [Resend](https://resend.com/) (via serverless function) |
| Hosting     | [Vercel](https://vercel.com/) |
| Fonts       | [Satoshi](https://kutilek.com/satoshi/) |

## 📁 Folder Structure

```
src/
├── components/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── ProjectCard.tsx
│   ├── ContactForm.tsx
│   └── Layout.tsx
├── lib/
│   ├── schema.ts
│   └── useFormHook.ts
├── App.tsx
└── main.tsx
```

## 🔧 Setup Instructions

### 1. Clone and Install

```bash
git clone https://github.com/your-username/portfolio-pro.git
cd portfolio-pro
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root:

```env
VITE_RESEND_FUNCTION_URL=/api/send-email
# In production, point to your deployed Vercel function:
# VITE_RESEND_FUNCTION_URL=https://your-site.vercel.app/api/send-email
```

> 💡 **Security Note**: Never expose your Resend API key client-side. It should be stored in your Vercel Function environment variables.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### 4. Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com/)
3. Add `RESEND_API_KEY` as environment variable in Vercel dashboard
4. Deploy!

## 📬 Contact Form API (Vercel Function)

A serverless function is required to securely send emails. Place this in `api/send-email.ts` (Vercel-compatible path):

```ts
// functions/api/send-email.ts
import { Hono } from 'hono'
import { Resend } from 'resend'

const app = new Hono()
const resend = new Resend(process.env.RESEND_API_KEY)

app.post('/api/send-email', async (c) => {
  const { name, email, message } = await c.req.json()

  try {
    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['you@example.com'],
      subject: `New message from ${name}`,
      text: `From: ${name} (${email})\n\nMessage:\n${message}`,
    })

    return c.json({ success: true })
  } catch (error) {
    return c.json({ success: false, error }, 500)
  }
})

export default app
```

> ✅ Ensure `RESEND_API_KEY` is set in Vercel environment variables.

## 🎯 Acceptance Criteria

| Criteria | Status |
|-------|--------|
| Responsive design (mobile & desktop) | ✅ |
| Form validation with zod + react-hook-form | ✅ |
| Success/error toasts using sonner | ✅ |
| Secure email via serverless function | ✅ |
| WCAG AA contrast & ≥44px touch targets | ✅ |

## 🎨 Design Tokens

- **Background**: `#f8f7f5` (warm beige)
- **Text**: `#1a1a1a` (dark), `#4a4a4a` (dim)
- **Accent**: `#3a5a40` (dark green), `#587b66` (alt green)
- **Font**: Satoshi (400, 600 weights)
- **Spacing**: Generous padding, vertical rhythm
- **Shadows**: Soft elevation on cards

## 🚀 Performance & Best Practices

- [x] Lazy-loaded images (if added later)
- [x] WebP format support (ready for image assets)
- [x] Minimal bundle size (Vite-optimized)
- [x] Semantic HTML for a11y
- [x] i18n-ready structure (via potential context or i18next)
- [x] No client-side API keys

---

> Built with ❤️ using Vite, React, and thoughtful UX.