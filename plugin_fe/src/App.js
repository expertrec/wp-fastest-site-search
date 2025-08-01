import './App.css';
import React, { useState, useEffect } from "react";
import { Auth } from './components/Auth/Auth';
import Dashboard from './components/Dashboard/Dashboard';
import { APIKeyProvider } from './context/APIKeyContext';
import { ExpertrecEngineProvider } from './context/ExpertrecEngineContext';
import { IsWoocommerceProvider } from './context/IsWoocommerceContext';
import { SnackbarProvider } from 'notistack';
import { SubscriptionStatusProvider } from './context/SubscriptionStatusContext';
import { GetSiteUrlProvider } from './context/GetSiteUrlContext';
import API_PATH from './utils/ApiConfig';
import baseUrl from './utils/GetBaseUrl';

const App = () => {

  const [isAuth, setIsAuth] = useState();

  useEffect(() => {
    fetch(baseUrl + API_PATH + 'expertrec_islinked')
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setIsAuth(data.is_linked);
      })
      .catch(error => {
        console.log(error);
      }
      );
  }, []);

  // this callback function is used to change the state of isAuth
  // from Login.jsx component and Signup.jsx component
  // after successful login or signup
  const handleAuth = () => {
    setIsAuth(true);
  }

  if (isAuth === undefined) {
    return (
      <Dashboard />
    )
  }

  return (
    <SnackbarProvider maxSnack={10} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
      <GetSiteUrlProvider>
        <div className='mar-top'>
          {
            isAuth
              ?
              <IsWoocommerceProvider>
                <ExpertrecEngineProvider>
                  <APIKeyProvider>
                    <SubscriptionStatusProvider>
                      <Dashboard />
                    </SubscriptionStatusProvider>
                  </APIKeyProvider>
                </ExpertrecEngineProvider>
              </IsWoocommerceProvider>
              :
              <IsWoocommerceProvider>
                <Auth handleAuth={handleAuth} />
              </IsWoocommerceProvider>
          }
        </div>
      </GetSiteUrlProvider>
    </SnackbarProvider>
  );
};

export default App;
