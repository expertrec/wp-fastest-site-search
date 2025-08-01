import React from 'react';
import Tooltip from '@mui/material/Tooltip';
import { FcCustomerSupport, FcVideoCall, FcCallback } from 'react-icons/fc';

const DashboardHeader = () => {
    return (
        <div id='app-header'>
            <div className='app-header-element'>
                <a href="https://www.expertrec.com/wordpress-search/" target="_blank" rel="noreferrer">
                    <img className='logo-width' src={process.env.PUBLIC_URL + '/assets/images/expertrec-icon-64.png'} alt="expertrec-logo" />
                </a>
                <h2 className='dashboard-title'>WP Fastest Site Search</h2><p className='plugin-version'>5.4.7</p>
            </div>
            <div className='app-header-element'>
                <span className='app-header-support-text'>
                    UI Customizations or Any Queries? :
                </span>
                <Tooltip title="Raise a ticket with us" placement="bottom" arrow>
                    <span className='app-header-support-icons'>
                        <a href="https://cloudinfra.freshdesk.com/support/tickets/new" target="_blank" rel="noreferrer"><FcCustomerSupport /></a>
                    </span>
                </Tooltip>
                <Tooltip title="Schedule a video call with us" placement="bottom" arrow>
                    <span className='app-header-support-icons side-border'>
                        <a href="https://calendly.com/melchi-expertrec/tech-support" target="_blank" rel="noreferrer"><FcVideoCall /></a>
                    </span>
                </Tooltip>
                <Tooltip title="Call our customer support executive. Number: +18646574650" placement="bottom" arrow>
                    <span className='app-header-support-icons'>
                        <a href="tel:+18646574650" target="_blank" rel="noreferrer"><FcCallback /></a>
                    </span>
                </Tooltip>
            </div>
        </div>
    )
}

export default DashboardHeader