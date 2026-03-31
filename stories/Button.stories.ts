import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createElement } from 'react';
import type { ComponentProps } from 'react';

import { fn } from 'storybook/test';

import { Button } from './Button';

type ButtonStoryArgs = ComponentProps<typeof Button> & {
  state: 'Primary' | 'Secondary' | 'Disabled';
};

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Example/Button',
  component: Button,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    backgroundColor: { control: 'color' },
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary'],
    },
    primary: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    state: {
      control: 'select',
      options: ['Primary', 'Secondary', 'Disabled'],
      description: 'Quickly toggle visual state from one control',
    },
  },
  render: ({ state, ...args }) => {
    if (state === 'Primary') {
      return createElement(Button, { ...args, variant: 'primary', disabled: false });
    }

    if (state === 'Disabled') {
      return createElement(Button, { ...args, variant: 'secondary', disabled: true });
    }

    return createElement(Button, { ...args, variant: 'secondary', disabled: false });
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
  args: { onClick: fn(), label: 'Compose', state: 'Primary', size: 'medium' },
} satisfies Meta<ButtonStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    state: 'Primary',
    label: 'Launch Playlist',
  },
};

export const Secondary: Story = {
  args: {
    state: 'Secondary',
    label: 'Save Draft',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    state: 'Primary',
    label: 'Create Campaign',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    state: 'Secondary',
    label: 'Archive',
  },
};

export const Disabled: Story = {
  args: {
    state: 'Disabled',
    label: 'Publishing...',
  },
};

export const DisabledPrimary: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    label: 'Please Wait',
  },
};
