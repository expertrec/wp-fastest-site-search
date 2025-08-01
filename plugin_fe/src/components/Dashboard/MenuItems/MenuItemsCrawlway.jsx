import React from 'react';
import { RiBrainFill } from "react-icons/ri";
import { IoShirtSharp } from 'react-icons/io5';
import { HiMiniWrenchScrewdriver } from "react-icons/hi2";
import { TbSettingsSearch } from 'react-icons/tb';
import { FaHome } from 'react-icons/fa';
import { AiTwotoneApi } from 'react-icons/ai';
import { MdHelpCenter } from 'react-icons/md';

export const MenuItemsCrawlway = [
    {
        id: 0,
        icon: <FaHome />,
        label: 'Dashboard',
        hashLink: 'Dashboard'
    },
    {
        id: 1,
        icon: <HiMiniWrenchScrewdriver />,
        label: 'UI Customizations',
        hashLink: 'UI%20Customizations'
    },
    {
        id: 2,
        icon: <TbSettingsSearch />,
        label: 'Search Settings',
        hashLink: 'Search%20Settings'
    },
    {
        id: 3,
        icon: <IoShirtSharp />,
        label: 'Merchandising',
        hashLink: 'Merchandising'
    },
    {
        id: 4,
        icon: <RiBrainFill />,
        label: 'AI Features',
        hashLink: 'AI%20Features'
    },
    {
        id: 5,
        icon: <AiTwotoneApi />,
        label: 'API',
        hashLink: 'API'
    },
    {
        id: 6,
        icon: <MdHelpCenter />,
        label: 'FAQs',
        hashLink: 'FAQs'
    }
]