import React, { useEffect, useContext, useState, createContext } from 'react';
import { useSiteUrl } from './GetSiteUrlContext';

const IsWoocommerceContext = createContext(null);

// custom hook
export const useIsWoocommerceContextState = () => {
    const ctx = useContext(IsWoocommerceContext);

    if (ctx === undefined) {
        throw new Error("useIsWoocommerceContextState must be used within the useIsWoocommerceContextState Provider")
    }

    return ctx;
};

export const IsWoocommerceProvider = ({ children }) => {

    const [isWooCommerceActive, setIsWooCommerceActive] = useState(null);
    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;
    useEffect(() => {
        console.debug("About to check if woocommerce is active or not")
        fetch(API_URL + 'expertrec_is_woocommerce')
            .then((response) => response.json())
            .then(data => {
                console.debug("is woocommerce active: ", data)
                setIsWooCommerceActive(data.is_woo_active)
            }
            )
            .catch((error) => {
                console.debug("Error while checking if woocommerce is active", error);
            }
            );
    }, []);

    return (
        <IsWoocommerceContext.Provider
            value={isWooCommerceActive}
        >
            {children}
        </IsWoocommerceContext.Provider>
    );

};
