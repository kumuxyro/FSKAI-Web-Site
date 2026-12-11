import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { NavigationProvider } from './contexts/NavigationContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import { AdminCMSProvider } from './contexts/AdminCMSContext';
import { SiteMediaProvider } from './contexts/SiteMediaContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AdminCMSProvider>
          <SiteMediaProvider>
            <NavigationProvider>
              <AppRoutes />
            </NavigationProvider>
          </SiteMediaProvider>
        </AdminCMSProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}

export default App;
