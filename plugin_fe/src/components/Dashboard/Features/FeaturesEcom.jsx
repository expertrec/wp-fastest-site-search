import React from 'react';
import { FcStackOfPhotos, FcAdvertising, FcFilledFilter, FcVip, FcOrgUnit, FcComboChart, FcDataConfiguration, FcLink, FcChargeBattery, FcIdea, FcButtingIn, FcCollaboration, FcConferenceCall } from "react-icons/fc";

export const FeaturesEcom = {
    'theme': {
        icon: <FcStackOfPhotos />,
        title: 'Select Your Theme',
        description: 'Choose the theme which suits your website',
        link: 'https://cse.expertrec.com/ecom/ui-customization/theme'
    },
    'facets': {
        icon: <FcFilledFilter />,
        title: 'Customize your filters',
        description: 'Control the search results',
        link: 'https://cse.expertrec.com/ecom/ui-customization/facets'
    },
    'analytics': {
        icon: <FcComboChart />,
        title: 'Analytics',
        description: 'Get insights on your search',
        link: 'https://cse.expertrec.com/ecom/analytics'
    },
    'searchSettings': [
        {
            id: 0,
            icon: <FcDataConfiguration />,
            title: 'Search Weights',
            description: "Configure the order in which the search attempts to query each document.",
            link: 'https://cse.expertrec.com/ecom/search-settings/weights'
        },
        {
            id: 1,
            icon: <FcOrgUnit />,
            title: 'Synonyms',
            description: 'Bring the same results for the words with similar meaning.',
            link: 'https://cse.expertrec.com/ecom/search-settings/synonyms'
        },
        {
            id: 2,
            icon: <FcLink />,
            title: 'Search Redirects',
            description: "While search, if given query matches, it will be redirected to respective url",
            link: 'https://cse.expertrec.com/ecom/search-settings/search-redirects'
        }
    ],
    'merchandising': [
        {
            id: 0,
            icon: <FcVip />,
            title: 'Visual Ordering',
            description: "Search Results by New Documents, Pin Specific documents on top",
            link: 'https://cse.expertrec.com/ecom/merchandise/pin-slot/table'
        },
        {
            id: 1,
            icon: <FcAdvertising />,
            title: 'Promotional Banner',
            description: 'Banner allow you to promote certain products based on configured terms',
            link: 'https://cse.expertrec.com/ecom/merchandise/promotional-banner'
        },
        {
            id: 2,
            icon: <FcChargeBattery />,
            title: 'Boosting Rules',
            description: "Promote or demote results based on selected fields and matching criteria",
            link: 'https://cse.expertrec.com/ecom/merchandise/boost-fields'
        }
    ],
    'aiFeatures': [
        {
            id: 0,
            icon: <FcIdea />,
            title: 'Semantic Search',
            description: "Intelligent Results Filtering",
            link: 'https://cloudinfra.freshdesk.com/support/tickets/new'
        },
        {
            id: 1,
            icon: <FcButtingIn />,
            title: 'Personalize',
            description: 'Promote search results based on user behavior',
            link: 'https://cloudinfra.freshdesk.com/support/tickets/new'
        },
        {
            id: 2,
            icon: <FcConferenceCall />,
            title: 'Click Based Ranking',
            description: "Promote Search results based on all users behavior",
            link: 'https://cloudinfra.freshdesk.com/support/tickets/new'
        }
    ]
}