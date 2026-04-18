import '../src/styles/global.css';

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  backgrounds: {
    default: 'light',
    values: [
      { name: 'warm bg', value: '#f8f7f5' },
      { name: 'surface', value: '#ffffff' },
    ],
  },
  viewport: {
    viewports: {
      small: { name: 'Small', styles: { width: '375px', height: '667px' } },
      medium: { name: 'Medium', styles: { width: '768px', height: '1024px' } },
      large: { name: 'Large', styles: { width: '1280px', height: '800px' } },
    },
  },
};