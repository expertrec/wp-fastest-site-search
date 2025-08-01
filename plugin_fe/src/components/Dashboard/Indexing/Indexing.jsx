import React from "react";
import Subscription from "./Subscription/Subscription";
import './Indexing.css';
import DbStatus from "./Status/DbStatus/DbStatus";
import CrawlStatus from "./Status/CrawlStatus/CrawlStatus";
import { FcInfo } from "react-icons/fc";
import Button from '@mui/material/Button';
import { useAPIKeyState } from "../../../context/APIKeyContext";
import { useExpertrecEngineState } from "../../../context/ExpertrecEngineContext";
import { InfoWidget } from "./InfoWidget/InfoWidget.jsx";
import { FeaturesEcom } from "../Features/FeaturesEcom";
import { FeaturesCse } from "../Features/FeaturesCse";

function Indexing(props) {

    const apiKey = useAPIKeyState();
    const expertrecEngine = useExpertrecEngineState();

    const demoUrlWithFlush = `https://cse-demo.expertrec.com/demo/gcs.html?mid=${apiKey.apiKey}&flush=true&q=*`;
    const demoUrlWithoutFlush = `https://cse-demo.expertrec.com/demo/gcs.html?mid=${apiKey.apiKey}&q=*`;

    const openDemo = () => {
        console.log("indexingStatus", props.indexingStatus);
        if (props.indexingStatus === 'Completed') {
            window.open(demoUrlWithoutFlush, '_blank');
        } else {
            window.open(demoUrlWithFlush, '_blank');
        }
    }

    // link to analytics
    // based on expertrecEngine, the link will be different
    const analyticsData = expertrecEngine === 'db' ? FeaturesEcom.analytics : FeaturesCse.analytics;

    return (
        <>
            <div className="search_preview">
                <div className="d-flex align-center">
                    <div className="search_preview_icon">
                        <FcInfo />
                    </div>
                    <div className="search_preview_text">
                        Expertrec Search Live on <a href={window.location.origin} rel="nofollow noreferrer" target='_blank'>{window.location.host}</a>
                    </div>
                </div>
                <div className="search_preview_link">
                    <Button variant="contained" color="warning" size="small" onClick={openDemo}>Search Preview</Button>
                </div>
            </div>
            <div className="indexing">
                <div className='indexing_container width-indexing'>
                    {(expertrecEngine === 'db') && <DbStatus handleIndexingStatus={props.handleIndexingStatus} />}
                    {(expertrecEngine === 'crawl') && <CrawlStatus />}
                </div>
                <div className="indexing_container_second_warpper">
                    <div className='indexing_container'>
                        <Subscription />
                    </div>
                    <div className='indexing_container'>
                        <div className='indexing_container_header'>{analyticsData.title}</div>
                        <div className="indexing_container_content">
                            <div className="analytics-icon">
                                {analyticsData.icon}
                            </div>
                            <p className="analytics-desc">{analyticsData.description}</p>
                            <a href={analyticsData.link} target='blank' rel="noreferrer" className='feature-link analytics-link'>Take me there</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="info_widget">
                <InfoWidget />
            </div>
        </>
    );
}

export default Indexing;
