import React, { useState, useEffect } from "react";
import Loading from "../../../../utils/Loading";
import { useSnackbar } from 'notistack';
import { useSiteUrl } from "../../../../context/GetSiteUrlContext";
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import ButtonWithSpinner from "../../../../utils/ButtonWithSpinner";
import IosShareIcon from '@mui/icons-material/IosShare';
import { FcInfo } from "react-icons/fc";
import './Layout.css';

export const Layout = () => {

    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    const [pageLayout, setPageLayout] = useState('');
    const [searchPath, setSearchPath] = useState('');
    const [queryParameter, setQueryParameter] = useState('');
    const [searchPageTitle, setSearchPageTitle] = useState('');
    const [serachResultsUrl, setSearchResultsUrl] = useState('');


    const [buttonDisable, setButtonDisable] = useState(false);
    const [buttonLoading, setButtonLoading] = useState(false);

    const { enqueueSnackbar } = useSnackbar();

    useEffect(() => {

        fetch(API_URL + 'get_layout')
            .then(response => response.json())
            .then(data => {
                console.debug("Successfully fetched search page info", data)
                setPageLayout(data.template);
                setSearchPath(data.search_path);
                setQueryParameter(data.query_parameter);
                setSearchPageTitle(data.search_page_title);
            })
            .catch(error =>
                console.error('Error while fetching search page info', error)
            );

    }, []);

    useEffect(() => {

        console.log('searchPath in useEffect', searchPath);
        console.log('queryParameter in useEffect', queryParameter);

        // remove white spaces and slashes from the search path
        let searchPathFinal = removeSlashesAndWhiteSpaces(searchPath);

        // remove white spaces from the query parameter
        let queryParameterFinal = queryParameter.replace(/\s+/g, '');

        // create the search results url
        let searchResultsUrl = `${siteUrl.baseUrl}/${searchPathFinal}/?${queryParameterFinal}=*`;

        // set the search results url
        setSearchResultsUrl(searchResultsUrl);

    }, [searchPath, queryParameter]);


    function createPage() {
        // if queryParameter contains special characters
        // show error message
        if (containsSpecialCharacters(queryParameter)) {
            enqueueSnackbar('Query parameter cannot contain special characters', { variant: 'error' });
            return;
        }

        // if any of queryParameter, searchPath, searchPageTitle is empty 
        // show error message
        if ((pageLayout === 'separate') && (!queryParameter || !searchPath || !searchPageTitle)) {
            enqueueSnackbar('Fields cannot be empty', { variant: 'error' });
            return;
        }

        // disable the button and show loading inside the button
        setButtonDisable(true);
        setButtonLoading(true);

        // create the data to be sent to the backend php
        const createPageData = {
            'search_path': removeSlashesAndWhiteSpaces(searchPath),
            'search_page_title': searchPageTitle.trim(),
            'query_parameter': queryParameter.replace(/\s+/g, ''),
            'template': pageLayout
        }


        console.log('createPageData before sendind to php', createPageData);

        // send the data to the backend php
        fetch(API_URL + 'update_layout', {
            method: "POST",
            body: JSON.stringify(createPageData),
        })
            .then((response) => response.json())
            .then(data => {
                console.debug("Updated Page layout successfully", data);
                enqueueSnackbar('Updated search page details successfully', { variant: 'success' });
                setButtonDisable(false);
                setButtonLoading(false);
                setPageLayout(data.template);
                setSearchPath(data.search_path);
                setQueryParameter(data.query_parameter);
                setSearchPageTitle(data.search_page_title);
            }
            )
            .catch((error) => {
                console.debug("Error while updating Page layout", error);
                enqueueSnackbar('Error while updating search page details', { variant: 'error' });
            });
    }

    // Function to handle the change in layout
    const handleChange = (event) => {
        console.log(event.target.value);
        setPageLayout(event.target.value);
    };

    // Function to handle the change in search page title
    const handleTitleChange = (event) => {
        setSearchPageTitle(event.target.value);
    }

    // Function to handle the change in search path
    const handleSearchPathChange = (event) => {
        setSearchPath(event.target.value);
    }

    // Function to handle the change in query parameter
    const handleQueryParameterChange = (event) => {
        setQueryParameter(event.target.value);
    }

    // Function to check if the string contains any special characters
    const containsSpecialCharacters = (str) => {
        // Regular expression to match any special character
        const regex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]+/;
        return regex.test(str);
    }

    //function to remove leading and trailing slashes with all white spaces
    const removeSlashesAndWhiteSpaces = (str) => {
        return str.replace(/\s+/g, '').replace(/^\/+/g, "").replace(/\.*\/+$/g, "");
    }

    // Show loading if the layout is empty
    // wait for the layout to be fetched
    if (pageLayout === '') {
        return (
            <div className="show-loading-center">
                <Loading />
            </div>
        )
    }

    return (
        <div id='search-page'>
            <div className='search-page-info'>
                <Box sx={{ minWidth: 120 }}>
                    <FormControl fullWidth>
                        <InputLabel id="search-page-select-label">Choose Layout</InputLabel>
                        <Select
                            labelId="search-page-select-label"
                            id="search-page-select"
                            value={pageLayout}
                            label="Choose layout"
                            onChange={handleChange}
                        >
                            <MenuItem value={'overlay'} id='exp-overlay'>Overlay</MenuItem>
                            <MenuItem value={'separate'} id='exp-separate'>Search results on a different page</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
                {pageLayout === 'separate' ?
                    <div>
                        <div className='search-page-menu-info'>
                            <FcInfo className='search-page-menu-info-icon' />
                            Search results will appear on a different page, configured under the Search result path.
                        </div>
                        <div className='search-page-text-fields-wrapper'>
                            <TextField label="Search page title" id="exp-search-page-title" value={searchPageTitle} variant="standard" error={!searchPageTitle} onChange={handleTitleChange} required />
                            <TextField label="Search result path" id="exp-search-page-path" value={searchPath} variant="standard" error={!searchPath} onChange={handleSearchPathChange} required />
                            <TextField label="Query parameter" id="exp-search-page-query-parameter" value={queryParameter} variant="standard" error={!queryParameter || containsSpecialCharacters(queryParameter)} onChange={handleQueryParameterChange} required />
                            <div className='search-page-url'>
                                <b>Note:</b> Results will be shown on:&nbsp;
                                <a id="serach-result-url" href={serachResultsUrl} target="_blank" rel="noreferrer">{serachResultsUrl}</a>
                            </div>
                        </div>
                    </div>
                    :
                    <div className='search-page-menu-info'>
                        <FcInfo className='search-page-menu-info-icon' />
                        The Search results will be displayed in a full-screen overlay popup on the same page.
                    </div>

                }

                <ButtonWithSpinner id='search-page-update' variant="contained" color="warning"
                    size="large" onClick={createPage} disabled={buttonDisable} loadingPage={buttonLoading} buttonText={'Update'}
                    startIcon={<IosShareIcon />} marginTop={'50px'} />
            </div>
        </div>
    )
}
