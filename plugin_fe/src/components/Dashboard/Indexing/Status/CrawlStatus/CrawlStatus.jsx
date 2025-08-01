import React, { useState, useRef, useEffect } from 'react';
import './CrawlStatus.css';
import { safeJson } from '../../../../../utils/util';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Loading from '../../../../../utils/Loading';
import { Skeleton } from "@mui/material";
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { useSiteUrl } from '../../../../../context/GetSiteUrlContext';

const CrawlStatus = () => {

    const [crawlStatus, setCrawlStatus] = useState({});
    const [reCrawlDisabled, setreCrawlDisabled] = useState(false);
    const [stopCrawlDisabled, setstopCrawlDisabled] = useState(true);

    const interval = useRef(null);

    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    useEffect(() => {
        fetchCrawlStatus();
    }, [])

    useEffect(() => {
        // Check crawlStatus state changes and crawl_status is 'IN_PROGRESS'
        if (crawlStatus['crawl_status'] === 'IN_PROGRESS') {
            // Call the API initially when crawl_status is 'IN_PROGRESS'
            // fetchCrawlStatus();
            setreCrawlDisabled(true);
            setstopCrawlDisabled(false);

            // Set up the interval to call the API every 1 minute
            // const interval = setInterval(fetchCrawlStatus, 60000);
            interval.current = setInterval(fetchCrawlStatus, 60000);

            // Clean up the interval when the crawl_status changes to a different status or when the component unmounts
            return () => clearInterval(interval.current);
        } else if (crawlStatus['crawl_status'] === 'CRAWL_COMPLETE') {
            // Stop calling the API when crawl_status is 'Complete'
            clearInterval(interval.current);
            setreCrawlDisabled(false);
            setstopCrawlDisabled(true);
        } else if (crawlStatus['crawl_status'] === 'ADMIN_CREATED' || crawlStatus['crawl_status'] === '-1' || crawlStatus['crawl_status'] === 'NOT_STARTED') {
            reCrawl();
        }
    }, [crawlStatus]);


    function fetchCrawlStatus() {
        const form_data = new FormData();
        const data = {
            func_to_call: "crawl_status"
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        console.log("about to getting crawl status");
        fetch(API_URL + 'crawl_status', {
            method: "POST",
            body: form_data,
        })
            .then((response) => response.json())
            .then(jsonStr => JSON.parse(safeJson(jsonStr)))
            .then(data => {
                console.log("Crawl status", data)
                setCrawlStatus(data)
            })
            .catch((error) => {
                var failure = { "status": false, "message": "Error while fetching Crawl status", "crawl_status": "Click Re-Crawl" }
                if (error.response) {
                    failure["response_code"] = error.response.status;
                }
                console.log("fetching Crawl status failed");
                setCrawlStatus(failure);
            });
    }


    function reCrawl() {
        console.log("About to Re-crawl")
        setreCrawlDisabled(true);
        setstopCrawlDisabled(false);
        const newCrawlState = { ...crawlStatus, crawl_status: 'Going to Crawl' }
        setCrawlStatus(newCrawlState);
        var form_data = new FormData();
        let data = {
            func_to_call: "start_crawl"
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        console.debug("about to re-crawl ");
        fetch(API_URL + 'recrawl', {
            method: "POST",
            body: form_data,
        })
            .then((response) => response.json())
            .then(data => {
                console.log("Re-crawl Started", data)
                fetchCrawlStatus();
            })
            .catch((error) => {
                console.log("Error while re-Crawl", error);
                setreCrawlDisabled(false);
                setstopCrawlDisabled(true);
            });
    }

    function stopCrawl() {
        console.log("About to stop crawl")
        setreCrawlDisabled(false);
        setstopCrawlDisabled(true);
        const newCrawlState = { ...crawlStatus, crawl_status: 'Stopping Crawl' }
        setCrawlStatus(newCrawlState);
        var form_data = new FormData();
        let data = {
            func_to_call: "stop_crawl"
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        console.debug("about to stop crawl");
        fetch(API_URL + 'stopcrawl', {
            method: "POST",
            body: form_data,
        })
            .then((response) => response.json())
            .then(data => {
                console.log("Crawl stopped", data)
                const newCrawlState = { ...crawlStatus, crawl_status: 'Crawl Stopped' }
                setCrawlStatus(newCrawlState);
            })
            .catch((error) => {
                console.log("Error while stopping Crawl", error);
                setreCrawlDisabled(true);
                setstopCrawlDisabled(false);
            });
    }

    return (
        <>
            <div className={"indexing_container_header"}>
                <div id="index_head_child_one">Crawling Status: </div>
                <div id="index_head_child_two">
                    {JSON.stringify(crawlStatus) === '{}' ? <Skeleton variant="rounded" width={180} height={36} /> : <>
                        {(crawlStatus['crawl_status'] === 'CRAWL_COMPLETE') && 'Completed'}
                        {(crawlStatus['crawl_status'] === 'IN_PROGRESS') && 'In Progress'}
                        {(crawlStatus['crawl_status'] !== 'IN_PROGRESS' && crawlStatus['crawl_status'] !== 'CRAWL_COMPLETE') && crawlStatus['crawl_status']} </>}
                </div>
            </div>
            {JSON.stringify(crawlStatus) === '{}' ?
                <div className="show-loading-indexing">
                    <h2>Loading Crawling Data... Please wait</h2>
                    <Loading />
                </div>
                :
                <div className='crawl-body'>
                    <div className={"pages-crawled"}>
                        Total Pages Crawled
                    </div>
                    <div className="pages-crawled-count">

                        {crawlStatus["pages_crawled"]}
                    </div>

                    {(crawlStatus['crawl_status'] === 'IN_PROGRESS') && <Box sx={{
                        width: '50%', marginLeft: '25%',
                        marginTop: '25px', marginBottom: '25px',
                    }}>
                        <LinearProgress />
                    </Box>}

                    {(crawlStatus['crawl_status'] === 'CRAWL_COMPLETE') && <hr className='success_bar'></hr>}

                    {((crawlStatus['crawl_status'] !== 'CRAWL_COMPLETE') && (crawlStatus['crawl_status'] !== 'IN_PROGRESS')
                        && (crawlStatus['crawl_status'] !== 'Stopping Crawl') && (crawlStatus['crawl_status'] !== 'Crawl Stopped'))
                        && <hr className='wait_bar'></hr>}

                    {((crawlStatus['crawl_status'] === 'Stopping Crawl') || (crawlStatus['crawl_status'] === 'Crawl Stopped'))
                        && <hr className='stop_bar'></hr>}

                    <div className='padding-bottom--25  mar-top--35'>
                        <Stack direction="row" justifyContent="center" spacing={2}>
                            <Button variant="contained" color="warning" size="large" disabled={reCrawlDisabled} onClick={reCrawl}>Re-Crawl</Button>
                            <Button variant="contained" color="warning" size="large" disabled={stopCrawlDisabled} onClick={stopCrawl}>Stop Crawl</Button>
                        </Stack>
                    </div>
                </div>
            }
        </>
    )
}

export default CrawlStatus
