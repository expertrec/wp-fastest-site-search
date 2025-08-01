import React, { useEffect, useContext, useState, createContext } from 'react';
import { safeJson } from '../utils/util.js';
import { useSiteUrl } from './GetSiteUrlContext.jsx';

const SubscriptionStatusContext = createContext(null);

// custom hook
export const useSubscriptionStatusContextState = () => {
    const ctx = useContext(SubscriptionStatusContext);

    if (ctx === undefined) {
        throw new Error("useSubscriptionStatusContextState must be used within the useSubscriptionStatusContextState Provider")
    }

    return ctx;
};

export const SubscriptionStatusProvider = ({ children }) => {

    const [subsStatusDays, setSubsStatusDays] = useState(null);
    const [subsStatusIsSubscribed, setSubsStatusIsSubscribed] = useState(null);
    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    useEffect(() => {
        console.debug("About to check if woocommerce is active or not")
        fetch(API_URL + 'expertrec_is_expired')
            .then((response) => response.json())
            .then(jsonStr => JSON.parse(safeJson(jsonStr)))
            .then(data => {
                console.log('Successfully fetched Subscription status', data);
                setSubsStatusDays(data['days']);
                setSubsStatusIsSubscribed(data['is_subscribed']);
            }
            )
            .catch((error) => {
                console.error('Error while fetching Subscription status', error);
            }
            );
    }, []);

    return (
        <SubscriptionStatusContext.Provider
            value={{
                subsStatusDays,
                subsStatusIsSubscribed
            }}
        >
            {children}
        </SubscriptionStatusContext.Provider>
    );

};
