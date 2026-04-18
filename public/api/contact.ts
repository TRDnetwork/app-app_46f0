// This file would go in `src/pages/api/contact.ts` for Next.js
// But since this is Vite + Vercel, it should be placed in `functions/contact.ts` or deployed as a Vercel Function

// Example Vercel Function (to be moved to `/functions/contact.ts` or Vercel API route)
export const POST = async (req: Request) => {
  const body: { name: string; email: string; message: string } = await req.json();

  const { success } = contactFormSchema.safeParse(body);
  if (!success) {
    return new Response(JSON.stringify({ message: 'Invalid input' }), { status: 400 });
  }

  try {
    // Use Resend SDK here
    // await resend.emails.send({ ... })

    return new Response(JSON.stringify({ message: 'Email sent successfully' }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ message: 'Server error' }), { status: 500 });
  }
};
---