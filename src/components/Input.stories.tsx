import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'textarea'],
    },
    error: { control: 'text' },
    required: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Text: Story = {
  args: {
    label: 'Name',
    id: 'name',
    type: 'text',
    placeholder: 'Enter your name',
  },
};

export const Email: Story = {
  args: {
    label: 'Email',
    id: 'email',
    type: 'email',
    placeholder: 'you@example.com',
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    id: 'password',
    type: 'password',
    placeholder: '••••••••',
  },
};

export const Textarea: Story = {
  args: {
    label: 'Message',
    id: 'message',
    type: 'textarea',
    placeholder: 'Type your message...',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    id: 'email-error',
    type: 'email',
    error: 'Please enter a valid email address.',
  },
};

export const Required: Story = {
  args: {
    label: 'Name',
    id: 'name-required',
    required: true,
  },
};