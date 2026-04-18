import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { z } from 'zod';
import { sendContactEmail } from '../lib/resend-contact';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await sendContactEmail(data);
      toast.success('Message sent successfully!');
      reset();
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className="max-w-2xl mx-auto" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="text-3xl font-bold text-[#1a1a1a] mb-8 text-center">
        Get In Touch
      </h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6"
        aria-describedby={errors.root ? "form-error-message" : undefined}
      >
        {errors.root && (
          <div id="form-error-message" role="alert" aria-live="polite" className="text-red-500 text-sm">
            {errors.root.message}
          </div>
        )}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#4a4a4a] mb-1">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            type="text"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register('name')}
            className={`w-full px-4 py-3 border ${
              errors.name ? 'border-red-500' : 'border-gray-200 focus:border-[#3a5a40]'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#587b66] focus:ring-opacity-20 transition`}
            placeholder="Your name"
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-500" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#4a4a4a] mb-1">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register('email')}
            className={`w-full px-4 py-3 border ${
              errors.email ? 'border-red-500' : 'border-gray-200 focus:border-[#3a5a40]'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#587b66] focus:ring-opacity-20 transition`}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-500" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-[#4a4a4a] mb-1">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register('message')}
            rows={5}
            className={`w-full px-4 py-3 border ${
              errors.message ? 'border-red-500' : 'border-gray-200 focus:border-[#3a5a40]'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#587b66] focus:ring-opacity-20 transition`}
            placeholder="Your message here..."
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-red-500" role="alert">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#3a5a40] hover:bg-[#2e4a35] disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-[#3a5a40] focus:ring-opacity-50"
          style={{ minHeight: '44px' }}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </section>
  );
}

export default ContactForm;
---