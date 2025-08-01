import React, { useEffect, useContext, useState, createContext } from 'react';
import { useSiteUrl } from './GetSiteUrlContext';

const ExpertrecEngineContext = createContext(null);

// custom hook
export const useExpertrecEngineState = () => {
    const ctx = useContext(ExpertrecEngineContext);

    if (ctx === undefined) {
        throw new Error("useExpertrecEngineContext must be used within the ExpertrecEngine Provider")
    }

    return ctx;
};

export const ExpertrecEngineProvider = ({ children }) => {

    const [expertrecEngine, setExpertrecEngine] = useState(null);
    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    useEffect(() => {
        console.debug("About to getting Expertrec Engine")
        fetch(API_URL + 'get_expertrec_engine')
            .then((response) => response.json())
            .then(data => {
                console.debug("Expertrec Engine", data)
                setExpertrecEngine(data)
            })
            .catch((error) => {
                console.debug("Error while geeting Expertrec Engine", error);
            });
    }, [])

    return (
        <ExpertrecEngineContext.Provider
            value={expertrecEngine}
        >
            {children}
        </ExpertrecEngineContext.Provider>
    );
};
