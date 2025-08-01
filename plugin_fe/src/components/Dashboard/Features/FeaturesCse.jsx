import React from 'react';
import { FcStackOfPhotos, FcFilledFilter, FcVip, FcOrgUnit, FcComboChart, FcDataConfiguration, FcChargeBattery, FcIdea, FcButtingIn, FcConferenceCall } from "react-icons/fc";

export const FeaturesCse = {
    'theme': {
        icon: <FcStackOfPhotos />,
        title: 'Select Your Theme',
        description: 'Choose the theme which suits your website',
        link: 'https://cse.expertrec.com/csedashboard/looknfeel/basic'
    },
    'facets': {
        icon: <FcFilledFilter />,
        title: 'Customize your filters',
        description: 'Control the search results',
        link: 'https://cse.expertrec.com/csedashboard/config/facets'
    },
    'analytics': {
        icon: <FcComboChart />,
        title: 'Analytics',
        description: 'Get insights on your search',
        link: 'https://cse.expertrec.com/csedashboard/analytics/search-analytics'
    },
    'searchSettings': [
        {
            id: 0,
            icon: <FcDataConfiguration />,
            title: 'Search Weights',
            description: "Configure the order in which the search attempts to query each document",
            link: 'https://cse.expertrec.com/csedashboard/searchconfig/weights'
        },
        {
            id: 1,
            icon: <FcOrgUnit />,
            title: 'Synonyms',
            description: 'Bring the same results for the words with similar meaning',
            link: 'https://cse.expertrec.com/csedashboard/searchconfig/synonyms'
        }
    ],
    'merchandising': [
        {
            id: 0,
            icon: <FcVip />,
            title: 'Visual Ordering',
            description: "Search Results by New Documents, Pin Specific documents on top",
            link: 'https://cse.expertrec.com/csedashboard/merchandise/pinslot/table'
        },
        {
            id: 1,
            icon: <FcChargeBattery />,
            title: 'Boosting Rules',
            description: "Promote or demote results based on selected fields and matching criteria",
            link: 'https://cse.expertrec.com/csedashboard/merchandise/boostFields'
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
