import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { fn } from 'storybook/test';

import { Input } from './Input';

const meta = {
  title: 'Example/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: { control: 'boolean' },
  },
  args: { onChange: fn() },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    label: 'Text Input',
  },
};

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'your@email.com',
    label: 'Email Address',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    label: 'Password',
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input...',
    label: 'Disabled Input',
    disabled: true,
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    placeholder: 'Small input...',
    label: 'Small Size',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    placeholder: 'Large input...',
    label: 'Large Size',
  },
};

export const Search: Story = {
  args: {
    type: 'search',
    placeholder: 'Search...',
    label: 'Search Input',
  },
};
