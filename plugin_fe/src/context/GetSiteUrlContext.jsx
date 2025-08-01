import React, { useContext, createContext } from 'react';
import API_PATH from '../utils/ApiConfig';
import baseUrl from '../utils/GetBaseUrl';
const GetSiteUrlContext = createContext(null);

// custom hook
export const useSiteUrl = () => {
    const ctx = useContext(GetSiteUrlContext);

    if (ctx === undefined) {
        throw new Error("useSiteUrl must be used within the ExpertRecNonce Provider")
    }

    return ctx;
};

export const GetSiteUrlProvider = ({ children }) => {

    console.debug("About to getting site url");


    const siteUrlContextValue = {
        baseUrl: baseUrl,
        apiPath: API_PATH,
        apiUrl: baseUrl + API_PATH,
    };


    return (
        <GetSiteUrlContext.Provider value={siteUrlContextValue}>
            {children}
        </GetSiteUrlContext.Provider>
    );
};