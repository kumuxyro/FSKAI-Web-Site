import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { NavigationProvider } from './contexts/NavigationContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import { AdminCMSProvider } from './contexts/AdminCMSContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AdminCMSProvider>
          <NavigationProvider>
            <AppRoutes />
          </NavigationProvider>
        </AdminCMSProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}

export default App;
