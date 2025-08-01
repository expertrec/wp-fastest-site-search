import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import './Auth.css';
import SignUp from './SignUp/SignUp';
import { Footer } from './Footer/Footer';
import LogIn from './AlreadyAccount/LogIn';
import { useIsWoocommerceContextState } from '../../context/IsWoocommerceContext';
import Loading from '../../utils/Loading';

export const Auth = (props) => {

  const [activeTab, setActiveTab] = useState("sign-up");

  const isWoocommerce = useIsWoocommerceContextState();
  const [showForm, setShowForm] = useState(true);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const toggleForm = () => {
    setShowForm((prev) => !prev);
  }

  // wait for isWoocommerce to be set
  // if isWoocommerce is null, show loading
  // used 'isWoocommerce === null' instead of '!isWoocommerce' because
  // isWoocommerce can be true or false
  if (isWoocommerce === null) {
    return (
      <div className='App-loading'>
        <Loading />
      </div>
    )
  }

  return (
    <div className="App">
      <div className='main-container'>
        <div className='container-content'>
          <div className="navbar">
            <Tabs value={activeTab} onChange={handleTabChange}>
              <Tab value="sign-up" label="Create a new account" id='sign-up' />
              <Tab value="log-in" label="Already have an account" id='log-in' />
            </Tabs>
          </div>
          {activeTab === 'sign-up' && <SignUp showForm={showForm} toggleForm={toggleForm} handleAuth={props.handleAuth} />}
          {activeTab === 'log-in' && <LogIn handleAuth={props.handleAuth} />}
          <Footer />
        </div>

      </div>

    </div>
  )
}


