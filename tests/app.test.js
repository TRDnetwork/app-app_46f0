import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App';
import { toast } from 'sonner';

// Mock sonner toast
vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

// Mock react-hook-form
vi.mock('react-hook-form', async () => {
  const actual = await vi.importActual('react-hook-form');
  return {
    ...actual,
    useForm: () => ({
      register: vi.fn(),
      handleSubmit: (fn) => (e) => {
        e.preventDefault();
        return fn({
          name: 'John Doe',
          email: 'john@example.com',
          message: 'Hello, this is a test message.',
        });
      },
      formState: { errors: {}, isSubmitting: false },
      reset: vi.fn(),
    }),
  };
});

describe('Portfolio App', () => {
  it('renders hero section with name and role', () => {
    render(<App />);
    expect(screen.getByText('Alex Morgan')).toBeInTheDocument();
    expect(screen.getByText('Full-Stack Developer & UI Designer')).toBeInTheDocument();
  });

  it('renders about section with descriptive paragraph', () => {
    render(<App />);
    expect(screen.getByText(/I'm a passionate developer who loves building clean/)).toBeInTheDocument();
  });

  it('renders three project cards', () => {
    render(<App />);
    const projects = ['TaskFlow', 'DesignKit', 'BlogSync'];
    projects.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('renders contact form with all fields', () => {
    render(<App />);
    expect(screen.getByLabelText(/Name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Message/)).toBeInTheDocument();
  });

  it('submits contact form and shows success toast', async () => {
    render(<App />);
    const nameInput = screen.getByLabelText(/Name/);
    const emailInput = screen.getByLabelText(/Email/);
    const messageInput = screen.getByLabelText(/Message/);
    const submitButton = screen.getByRole('button', { name: /Send Message/ });

    fireEvent.change(nameInput, { target: { value: 'Jane Smith' } });
    fireEvent.change(emailInput, { target: { value: 'jane@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Nice work! Let’s collaborate.' } });
    fireEvent.click(submitButton);

    expect(toast.success).toHaveBeenCalledWith('Message sent successfully!');
  });
});