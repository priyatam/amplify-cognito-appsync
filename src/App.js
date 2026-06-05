import React from 'react';
import logo from './logo.png';
import './App.css';

import { Authenticator } from '@aws-amplify/ui-react';

// Components
import AllPhotos from './Components/AllPhotos';
import AddPhoto from './Components/AddPhoto';

/**
 * The Gen 2 <Authenticator> replaces the old `withAuthenticator` HOC. It gates
 * the entire app behind Cognito sign-in, preserving the original behavior:
 * the photo UI only renders for an authenticated user.
 */
function App() {
  return (
    <Authenticator>
      {({ signOut }) => (
        <div className="App">
          <header className="App-header">
            <img src={logo} className="App-logo" alt="logo" />
            <h1 className="App-title">
              Fullstack Modern App Architecture: Receipt Handling Workflow
            </h1>
            <button type="button" onClick={signOut}>
              Sign out
            </button>
          </header>
          <div className="App-content">
            <AddPhoto />
            <AllPhotos />
          </div>
        </div>
      )}
    </Authenticator>
  );
}

export default App;
