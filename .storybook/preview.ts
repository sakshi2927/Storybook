import type { Preview } from '@storybook/nextjs-vite'
import { createElement } from 'react'
import '../stories/preview.css'

const preview: Preview = {
  globalTypes: {
    density: {
      description: 'Control global spacing density',
      defaultValue: 'comfortable',
      toolbar: {
        title: 'Density',
        icon: 'sidebar',
        items: [
          { value: 'compact', title: 'Compact' },
          { value: 'comfortable', title: 'Comfortable' },
        ],
      },
    },
  },

  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },

    backgrounds: {
      default: 'Light Mode',
      values: [
        {
          name: 'Light Mode',
          value: '#f6f3ec',
        },
        {
          name: 'Dark Mode',
          value: '#12191e',
        },
      ],
    },

    docs: {
      theme: undefined,
    },
  },

  decorators: [
    (story, context) => {
      const activeBackground = context.globals?.backgrounds;
      const isDark =
        activeBackground?.value === '#12191e' ||
        activeBackground?.name === 'Dark Mode' ||
        context.parameters?.backgrounds?.default === 'Dark Mode';
      const density = context.globals.density === 'compact' ? 'density-compact' : 'density-comfortable';
      const mode = isDark ? 'sb-theme-dark' : 'sb-theme-light';

      return createElement('div', { className: `sb-surface ${mode} ${density}` }, story());
    },
  ],
};

export default preview;