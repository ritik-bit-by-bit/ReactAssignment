import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import store from './store';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
      <Toaster
      position="top-right"
      toastOptions={{
        duration: 3500,
        style: { fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' },
        success: { iconTheme: { primary: '#00A651', secondary: '#fff' } },
      }}
    />
    </Provider>
  </React.StrictMode>
);
