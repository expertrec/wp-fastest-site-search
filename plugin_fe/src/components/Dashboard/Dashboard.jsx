import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './Dashboard.css';
import { MenuItemsDbway } from './MenuItems/MenuItemsDbway';
import { MenuItemsCrawlway } from './MenuItems/MenuItemsCrawlway';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Indexing from './Indexing/Indexing';
import Settings from './Settings/Settings';
import Help from './Help/Help';
import Field from './Field/Field';
import PluginSettings from './PluginSettings/PluginSettings';
import Tooltip from '@mui/material/Tooltip';
import WarningDialog from './WarningDialog/WarningDialog';
import DocTypeConfig from './DocTypeConfig/DocTypeConfig';
import DashboardHeader from './DashboardHeader/DashboardHeader';
import Loading from '../../utils/Loading';
import { InfoWidget } from './Indexing/InfoWidget/InfoWidget';
import { useExpertrecEngineState } from '../../context/ExpertrecEngineContext';
import { useAPIKeyState } from '../../context/APIKeyContext';
import { FeaturesCse } from './Features/FeaturesCse';
import { FeaturesEcom } from './Features/FeaturesEcom';
import FeatureMenuComponent from './FeatureMenuComponent/FeatureMenuComponent';
import Variants from './Variants/Variants';
import { useIsWoocommerceContextState } from '../../context/IsWoocommerceContext'; 
import CategoryPage from './CategoryPage/CategoryPage';

const Dashboard = () => {

    const theme = useTheme();
    const [open, setOpen] = useState(true);
    const [menuList, setMenuList] = useState();

    const [hashPram, setHashPram] = useState();
    const location = useLocation();

    const [indexingStatus, setIndexingStatus] = useState('');

    const [menuItemsEcom, setMenuItemsEcom] = useState([]);

    const currMenuRef = useRef('Dashboard');
    const openWarningDialog = useRef(false);

    const expertrecEngine = useExpertrecEngineState();
    const apiKey = useAPIKeyState();
    const isWoocommerce = useIsWoocommerceContextState(); 

    // menuFeatureData data is used to display the features in the menu
    // menuFeatureData data is different for dbway and crawlway
    // menus are Search Settings, Merchandising, Al Features
    const menuFeatureData = expertrecEngine === 'db' ? FeaturesEcom : FeaturesCse;

    // for removing Variants in non-wocommerce
    useEffect(() => {
        setMenuItemsEcom(isWoocommerce ? MenuItemsDbway : MenuItemsDbway.filter(item => item.label !== 'Variants' && item.label !== 'Category Pages'))
    }, [isWoocommerce]);

    useEffect(() => {
        const checkAndCloseDrawer = () => {
            console.debug('Window Width:', window.innerWidth);
            if (window.innerWidth < 1250) {
                setOpen(false);
            } else {
                setOpen(true);
            }
        };

        // Call the function initially to handle the initial width
        checkAndCloseDrawer();

        // Add an event listener for window resize events
        window.addEventListener('resize', checkAndCloseDrawer);

        // Clean up the event listener when the component unmounts
        return () => {
            window.removeEventListener('resize', checkAndCloseDrawer);
        };
    }, []);

    useEffect(() => {
        // Only set default hash if no hash is present
        if (!window.location.hash) {
            window.location.hash = '#Dashboard';
        }
    }, []);

    useEffect(() => {
        console.debug("Location", location);
        setHashPram(location.hash);
        setMenuList(location.hash.replace('#', ''));
    }, [location]);

    useEffect(() => {
        const handleBeforeUnload = (event) => {
            if ((indexingStatus === 'In Progress' || indexingStatus === 'Not Started') && 
                indexingStatus !== 'Account Deleted') {
                event.returnValue = '';
            }
        };

        // Remove the event listener before adding it again
        window.removeEventListener('beforeunload', handleBeforeUnload);
        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [indexingStatus]);

    function renderComponentWithhashparam(hashparam) {
        window.location.hash = hashparam;
    }

    const handleMenuList = (menu) => {
        if (location.hash === '#Dashboard' && 
            (indexingStatus === 'In Progress' || indexingStatus === 'Not Started') &&
            indexingStatus !== 'Account Deleted') {
            currMenuRef.current = menu;
            openWarningDialog.current.updateValue(true);
        } else {
            renderComponentWithhashparam(menu);
        }
    }

    const handleMenuListState = (newState) => {
        setMenuList(newState);
        setHashPram('#Dashboard');
        window.location.hash = '#Dashboard';
    }

    // from DbStatus component
    const handleIndexingStatus = (status) => {
        console.debug("Indexing Status", status);
        setIndexingStatus(status);
    }

    const handleWarningDialog = (status, isChange) => {
        console.debug("Warning Dialog", status, currMenuRef.current);

        if (isChange === 'change') {
            renderComponentWithhashparam(currMenuRef.current);
        }
    }

    const handleDrawer = () => {
        if (open) {
            setOpen(false);
        } else {
            setOpen(true);
        }
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const drawerWidth = 215;

    const openedMixin = (theme) => ({
        width: drawerWidth,
        transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
        overflowX: 'hidden',
    });

    const closedMixin = (theme) => ({
        transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        overflowX: 'hidden',
        width: `calc(${theme.spacing(7)} + 1px)`,
        [theme.breakpoints.up('sm')]: {
            width: `calc(${theme.spacing(8)} + 1px)`,
        },
    });

    const DrawerHeader = styled('div')(({ theme }) => ({
        // display: 'flex',
        // alignItems: 'center',
        // justifyContent: 'flex-end',
        // padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
    }));

    const AppBar = styled(MuiAppBar, {
        shouldForwardProp: (prop) => prop !== 'open',
    })(({ theme, open }) => ({
        zIndex: theme.zIndex.drawer + 1,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        ...(open && {
            marginLeft: drawerWidth,
            width: `calc(100% - ${drawerWidth}px)`,
            transition: theme.transitions.create(['width', 'margin'], {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
            }),
        }),
    }));

    const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
        ({ theme, open }) => ({
            width: drawerWidth,
            flexShrink: 0,
            whiteSpace: 'nowrap',
            boxSizing: 'border-box',
            // position: 'relative',
            ...(open && {
                ...openedMixin(theme),
                '& .MuiDrawer-paper': openedMixin(theme),
            }),
            ...(!open && {
                ...closedMixin(theme),
                '& .MuiDrawer-paper': closedMixin(theme),
            }),
        }),
    );

    return (
        <div className='main-container-wp'>
            <Box sx={{ backgroundColor: '' }}>
                <CssBaseline />
                <AppBar position="static" >
                    <Toolbar sx={{ backgroundColor: 'white' }}>
                        <IconButton
                            //   color="inherit"
                            aria-label="open drawer"
                            onClick={handleDrawer}
                            edge="start"
                            id='open-drawer'
                        >
                            <MenuIcon />
                        </IconButton>
                        <DashboardHeader />
                    </Toolbar>
                </AppBar>
                <div className='d-flex'>
                    <Drawer variant="permanent" open={open} >
                        <div>
                            <DrawerHeader>
                                <IconButton onClick={handleDrawerClose}>
                                    {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                                </IconButton>
                            </DrawerHeader>
                            <Divider />
                            <List>
                                {(expertrecEngine === 'crawl' ? MenuItemsCrawlway : menuItemsEcom).map((item) => (
                                    <ListItem key={item.id} disablePadding sx={{
                                        display: 'block',
                                        ...(expertrecEngine === null && {
                                            opacity: '0.3',
                                            pointerEvents: 'none',
                                        }),
                                    }}
                                        onClick={() => handleMenuList(item.label)}
                                    >
                                        <Tooltip title={item.label} placement="right">
                                            <ListItemButton
                                                sx={{
                                                    minHeight: 48,
                                                    justifyContent: open ? 'initial' : 'center',
                                                    px: 2.5,
                                                }}
                                                id={item.label}
                                            >
                                                <ListItemIcon
                                                    sx={{
                                                        minWidth: 0,
                                                        mr: open ? 1.6 : 'auto',
                                                        justifyContent: 'center',
                                                        fontSize: '25px',
                                                    }}
                                                    className={menuList === item.hashLink ? 'active-list-item ' : ''}
                                                >
                                                    {item.icon}
                                                </ListItemIcon>
                                                <ListItemText className={menuList === item.hashLink ? 'active-list-item ' : ''} primary={item.label} sx={{ opacity: open ? 1 : 0 }} />
                                            </ListItemButton>
                                        </Tooltip>
                                    </ListItem>
                                ))}
                            </List>
                            {expertrecEngine === 'db' && window.location.hash !== '#Dashboard' && 
                             indexingStatus !== 'Account Deleted' &&
                                <List>
                                    <ListItem key='5' disablePadding sx={{ display: 'block' }} onClick={() => handleMenuList('Dashboard')}>
                                        <Tooltip title={'Status'} placement="right">
                                            <ListItemButton
                                                sx={{
                                                    minHeight: 48,
                                                    justifyContent: open ? 'initial' : 'center',
                                                    px: 2.5,
                                                }}
                                            >
                                                {console.log('indexingStatusindexingStatusindexingStatus', indexingStatus)}
                                                {(indexingStatus === 'Completed') ?
                                                    <ListItemText primary={'Indexing Completed'} sx={{
                                                        opacity: open ? 1 : 0,
                                                        color: 'white',
                                                        textAlign: 'center',
                                                        background: 'linear-gradient(to bottom right, green, #4BB543)',
                                                        padding: '10px',
                                                        borderRadius: '10px'
                                                    }} />
                                                    :
                                                    <ListItemText primary={'Indexing Pending'} sx={{
                                                        opacity: open ? 1 : 0,
                                                        color: 'white',
                                                        textAlign: 'center',
                                                        background: 'linear-gradient(to bottom right, blue, #36f)',
                                                        padding: '10px',
                                                        borderRadius: '10px',
                                                        animation: 'blink 1s infinite'
                                                    }} />
                                                }
                                            </ListItemButton>
                                        </Tooltip>
                                    </ListItem>
                                </List>
                            }
                        </div>
                    </Drawer>

                    <Box component="main" sx={{
                        flexGrow: 1, p: 3
                    }}>
                        {apiKey === null || expertrecEngine === null ?
                            <>
                                <div className='InfoWidget_container'>
                                    <Loading />
                                    <h2>Please wait while we load the data....</h2>
                                </div>
                                <InfoWidget />
                            </>
                            :
                            <>
                                {(hashPram === "#Dashboard" && menuList === "Dashboard") && <Indexing handleIndexingStatus={handleIndexingStatus} indexingStatus={indexingStatus} />}
                                {(hashPram === "#Custom%20Post%20Types" && menuList === "Custom%20Post%20Types") && <DocTypeConfig handleMenuListState={handleMenuListState} />}
                                {(hashPram === "#UI%20Customizations" && menuList === "UI%20Customizations") && <Settings />}
                                {(hashPram === "#Category%20Pages" && menuList === "Category%20Pages") && <CategoryPage/>}
                                {(hashPram === "#Variants" && menuList === "Variants") && <Variants handleMenuListState={handleMenuListState} />}
                                {(hashPram === "#Custom%20Attributes" && menuList === "Custom%20Attributes") && <Field handleMenuListState={handleMenuListState} />}
                                {(hashPram === "#Search%20Settings" && menuList === "Search%20Settings") && <FeatureMenuComponent data={menuFeatureData.searchSettings} header='Search Settings' />}
                                {(hashPram === "#Merchandising" && menuList === "Merchandising") && <FeatureMenuComponent data={menuFeatureData.merchandising} header='Merchandising' />}
                                {(hashPram === "#AI%20Features" && menuList === "AI%20Features") && <FeatureMenuComponent data={menuFeatureData.aiFeatures} header='AI Features' support={true} />}
                                {(hashPram === "#Plugin%20Settings" && menuList === "Plugin%20Settings") && <PluginSettings />}
                                {(hashPram === "#FAQs" && menuList === "FAQs") && <Help />} </>
                        }
                    </Box>
                </div>
            </Box >
            <WarningDialog ref={openWarningDialog} onChange={handleWarningDialog} />
        </div>
    );
};

export default Dashboard
