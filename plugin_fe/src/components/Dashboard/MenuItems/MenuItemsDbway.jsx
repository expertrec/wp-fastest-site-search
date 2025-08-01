import React from 'react';
import { RiBrainFill } from "react-icons/ri";
import { IoShirtSharp } from 'react-icons/io5';
import { HiMiniWrenchScrewdriver } from "react-icons/hi2";
import { TbSettingsSearch } from 'react-icons/tb';
import { BiSelectMultiple } from 'react-icons/bi';
import { FaHome } from 'react-icons/fa';
import { AiTwotoneApi } from 'react-icons/ai';
import { MdFeed } from 'react-icons/md';
import { MdHelpCenter } from 'react-icons/md';
import { IoMdColorPalette } from "react-icons/io";
import { FaStore } from "react-icons/fa";
import { TbSettings } from 'react-icons/tb';

export const MenuItemsDbway = [
    {
        id: 0,
        icon: <FaHome />,
        label: 'Dashboard',
        hashLink: 'Dashboard'
    },
    {
        id: 1,
        icon: <BiSelectMultiple />,
        label: 'Custom Post Types',
        hashLink: 'Custom%20Post%20Types'
    },
    {
        id: 2,
        icon: <MdFeed />,
        label: 'Custom Attributes',
        hashLink: 'Custom%20Attributes'
    },
    {
        id: 3,
        icon: <FaStore />,
        label: 'Category Pages',
        hashLink: 'Category%20Pages'
    },
    {
        id: 4,
        icon: <IoMdColorPalette />,
        label: 'Variants',
        hashLink: 'Variants'
    },
    {
        id: 5,
        icon: <HiMiniWrenchScrewdriver />,
        label: 'UI Customizations',
        hashLink: 'UI%20Customizations'
    },
    {
        id: 6,
        icon: <TbSettingsSearch />,
        label: 'Search Settings',
        hashLink: 'Search%20Settings'
    },
    {
        id: 7,
        icon: <IoShirtSharp />,
        label: 'Merchandising',
        hashLink: 'Merchandising'
    },
    {
        id: 8,
        icon: <RiBrainFill />,
        label: 'AI Features',
        hashLink: 'AI%20Features'
    },
    {
        id: 9,
        icon: <TbSettings />,
        label: 'Plugin Settings',
        hashLink: 'Plugin%20Settings'
    },
    {
        id: 10,
        icon: <MdHelpCenter />,
        label: 'FAQs',
        hashLink: 'FAQs'
    }
]