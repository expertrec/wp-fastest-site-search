import React, { useState, useEffect } from "react";
import Loading from "../../../../utils/Loading";
import { useSnackbar } from 'notistack';
import { useSiteUrl } from "../../../../context/GetSiteUrlContext";
import { FcInfo } from "react-icons/fc";


export const SearchBar = () => {

    const [activeTab, setActiveTab] = useState();
    const [processIng, setProcessIng] = useState(true);

    const { enqueueSnackbar } = useSnackbar();

    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    useEffect(() => {
        fetch(API_URL + 'expertrec_hook_existing_boxstatus')
            .then(response => response.json())
            .then(data => {
                console.debug("Successfully fetched search bar options", data)
                if (data.hook) {
                    setActiveTab("default");
                } else {
                    setActiveTab("install-search-bar");
                }
                setProcessIng(false);
            })
            .catch(error => console.error('Error while fetching search bar options', error));
    }, []);


    const handleTabChange = (e) => {
        setProcessIng(true)
        setActiveTab(e.target.id);
        update(e.target.id);
    };

    function update(hook) {
        console.debug('Update search bar option post API call');
        var hook_val = true
        if (hook === 'install-search-bar') {
            hook_val = false
        }
        var form_data = new FormData();
        form_data.append('data[hook_on_existing_input_box]', hook_val);
        form_data.append('data[org_status]', 'NA');
        form_data.append('update_type', 'install_mode');
        fetch(API_URL + 'expertrec_update_config', {
            method: "POST",
            body: form_data,
        })
            .then((response) => response.json())
            .then(data => {
                console.debug("Updated search bar options successfully", data)
                enqueueSnackbar('Updated Search Bar option successfully', { variant: 'success' });
                setProcessIng(false)
            }
            )
            .catch((error) => {
                console.debug("Error while updating search bar options", error);
                enqueueSnackbar('Failed to update Search Bar option', { variant: 'error' });
            }
            );
    }


    return (
        <>
            <div className="field-header">
                <div className="search_preview_icon">
                    <FcInfo />
                </div>
                <div className="field-text-Meta">
                    To enable Voice Search in your search bar, please contact the support team at <a href='mailto:support@expertrec.com'>support@expertrec.com</a>
                </div>
            </div>
            <div className='configurations'>
                <div className='configurations_widget configurations_widget_width'>
                    <div className="configurations_widget_header">
                        <h2>Search Bar Options</h2>
                    </div>
                    <div className="configurations_widget_container">
                        {processIng ?
                            <div className="show-loading-configurations">
                                <Loading />
                            </div>
                            :
                            <>
                                <div className="configurations_widget_container_div">
                                    <input type="radio" className="configurations_widget_input" id="default" name="searchHook"
                                        value="default" checked={activeTab === "default"}
                                        onChange={handleTabChange} />
                                    <label className="configurations_widget_label" htmlFor="default" id="default-label">
                                        <h2>Use the existing Search Bar</h2>
                                        <p>Put a faster, smarter search engine behind your search bar. Keep your Wordpress theme's search
                                            bar and use install-search-bar dropdown results</p>
                                    </label>
                                </div>
                                <div className="configurations_widget_container_div">
                                    <input type="radio" className="configurations_widget_input" id="install-search-bar" name="searchHook"
                                        value="install-search-bar" checked={activeTab === "install-search-bar"}
                                        onChange={handleTabChange} />
                                    <label className="configurations_widget_label" htmlFor="install-search-bar" id="install-search-bar-label">
                                        <h2>Install New Search Bar</h2>
                                        <p>Customize your search result navigation, layout, styles, and text. Enjoy your new powerful
                                            accessibility - conscious and mobile optimized search.</p>
                                    </label>
                                </div>
                            </>}
                    </div>
                </div>
            </div>
        </>
    )
}
