import React, { useEffect, useContext, useState, createContext } from 'react';
import { useSiteUrl } from './GetSiteUrlContext';

const APIKeyContext = createContext(null);

// custom hook
export const useAPIKeyState = () => {
    const ctx = useContext(APIKeyContext);

    if (ctx === undefined) {
        throw new Error("useAPIKeyState must be used within the APIKey Provider")
    }

    return ctx;
};

export const APIKeyProvider = ({ children }) => {
    const [apiKey, setApiKey] = useState(null);
    const [secretKey, setSecretKey] = useState(null);
    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    useEffect(() => {
        console.debug('About to fetch Site Id & Write API_key');
        fetch(API_URL + 'expertrec_siteid_writeapikey')
            .then(response => response.json())
            .then(data => {
                console.debug('Sucessfully fetched Site Id & Write API_key', data);
                setApiKey(data.site_id);
                setSecretKey(data.write_api_key);
            })
            .catch(error => console.error('Error while fetching Site Id & Write API_key', error));
    }, []);

    const updateApiKey = (newApiKey) => {
        setApiKey(newApiKey);
    };

    const updateSecretKey = (newSecretKey) => {
        setSecretKey(newSecretKey);
    };

    return (
        <APIKeyContext.Provider value={{
            apiKey,
            secretKey,
            updateApiKey,
            updateSecretKey
        }}>
            {children}
        </APIKeyContext.Provider>
    );
};
