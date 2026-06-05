import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';

// Mark this as a React "act" environment to silence act() warnings.
global.IS_REACT_ACT_ENVIRONMENT = true;

// Mock the Amplify modules so this smoke test does not require a deployed
// backend. This preserves the original test's intent ("renders without
// crashing") for the Gen 2 app.
jest.mock('@aws-amplify/ui-react', () => ({
  Authenticator: ({ children }) =>
    typeof children === 'function'
      ? children({ signOut: () => {}, user: { username: 'test-user' } })
      : children,
}));

jest.mock('aws-amplify/data', () => ({
  generateClient: () => ({
    models: {
      Picture: {
        observeQuery: () => ({
          subscribe: () => ({ unsubscribe: () => {} }),
        }),
        create: jest.fn(),
      },
    },
  }),
}));

jest.mock('aws-amplify/storage', () => ({
  uploadData: jest.fn(() => ({ result: Promise.resolve() })),
  getUrl: jest.fn(() => Promise.resolve({ url: new URL('https://example.com') })),
}));

jest.mock('aws-amplify/auth', () => ({
  fetchAuthSession: jest.fn(() => Promise.resolve({ identityId: 'test-id' })),
}));

it('renders without crashing', () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  act(() => {
    root.render(<App />);
  });
  act(() => {
    root.unmount();
  });
});
