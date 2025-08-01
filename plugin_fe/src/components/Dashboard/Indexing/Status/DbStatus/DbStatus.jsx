import React, { useState, useEffect, useRef } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import 'react-circular-progressbar/dist/styles.css';
import { safeJson } from '../../../../../utils/util';
import isEqual from 'lodash/isEqual';
import Loading from '../../../../../utils/Loading';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import TimeAgo from 'react-timeago';
import { useSubscriptionStatusContextState } from '../../../../../context/SubscriptionStatusContext';
import { formatNumber } from '../../../../../utils/util';
import StartIndexConfirmDialog from "./StartIndexConfirmDialog/StartIndexConfirmDialog";
import { Skeleton } from "@mui/material";
import { useSiteUrl } from "../../../../../context/GetSiteUrlContext";
import ShowInstructionDialog from "./ShowInstructionDialog/ShowInstructionDialog";
import axios from 'axios';
import './DbStatus.css';

// design explained in
// the below mind mup
// https://drive.mindmup.com/map/17W0eGwgj8-FKXqoJYVie1-47pRCe08Ws
const DbStatus = (props) => {

    const { subsStatusDays, subsStatusIsSubscribed } = useSubscriptionStatusContextState();

    const [indexingState, setIndexingState] = useState({});
    // const [indexingSpeed, setIndexingSpeed] = useState(5);
    const [batchSizeMultiplier, setBatchSizeMultiplier] = useState(-10);
    // const [skip, setSkip] = useState(0);

    // const [scorer, setScorer] = useState({});
    const [stepinfo, setStepinfo] = useState({});
    const [stopIndexing, setStopIndexing] = useState(false);
    // const isFirstRender = useRef(true);
    const [displayAggregation, setDisplayAggregation] = useState([]);

    const [startDisabled, setStartDisabled] = useState(false);
    const [pauseDisabled, setPauseDisabled] = useState(true);
    const [resumedisabled, setResumedisabled] = useState(true);

    const prevStepInfo = useRef();

    const selectedDocType = useRef([]);

    // used to prevent update of batchSizeMultiplier for first render
    const isFirstRender = useRef(true);

    const [lastSuccessfulSync, setLastSuccessfulSync] = useState(0);
    const [fullIndexSync, setFullIndexSync] = useState(0);
    const [subsequentIndexSync, setSubsequentIndexSync] = useState(0);
    const [Dialog, setShowDialog] = useState(false);
    const [localDateTime, setLocalDateTime] = useState('');

    const openStartIndexDialog = useRef(false);
    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    // used for retry indexing
    // if status code is 404
    // rest_no_route
    const retryContinueIndexing = useRef(3);

    const showMes = Object.freeze({
        IN_PROGRESS: 'In Progress',
        PAUSED: 'Paused',
        COMPLETED: 'Completed',
        GOING_TO_START: 'Going to Start',
        GOING_TO_PAUSE: 'Going to Pause',
        GOING_TO_RESUME: 'Going to Resume',
        ERROR_GET_INDEX_STATUS: 'Click on Start',
        ERROR_START_INDEX: 'Click on Start',
        ERROR_CONTINUE_INDEX: 'Click on Resume',
        ERROR_END_INDEX: 'Click on Resume',
    });

    // set default values of batchSizeBaseValue product to 5
    const batchSizeBaseValue = Object.freeze({
        'product': 20
    });

    useEffect(() => {
        fetch(API_URL + 'get_cpanel_config')
            .then(response => response.json())
            .then(data => {
                console.log('Sucessfully fetched Selected Doc type', data);
                //assingin the selected doc type to the ref
                selectedDocType.current = data.doc_type;
                // assgin the batch size multiplier
                setBatchSizeMultiplier(data.speed);
                // get the indexing status
                // trigger indexing for new installations
                getIndexingStatus();
                // get the last successful sync
                getLastSuccessfulSync();
            })
            .catch(error => {
                console.error('Error while fetching doc type', error);
            });
    }, []);

    function closeInstrucDialog() {
        setShowDialog(false);
    }

    function openInstrucDialog() {
        setShowDialog(true);
    }

    // get the indexing status
    // trigger indexing for new installations
    function getIndexingStatus() {
        fetch(API_URL + 'get_index_status')
            .then(response => response.text())
            .then(jsonStr => JSON.parse(safeJson(jsonStr)))
            .then(data => {
                console.log("expertrec_get_index_status", data);
                data["status"] = true;
                if (data["indexing_complete"] === true) {
                    data["showM"] = showMes.COMPLETED;
                }
                else {
                    data["showM"] = showMes.PAUSED;
                }
                // trigger indexing for new installations
                if (data["first_time_index"] === true) {
                    startIndexing();
                    openInstrucDialog()
                    data["showM"] = showMes.IN_PROGRESS;
                }
                props.handleIndexingStatus(data["showM"])
                setIndexingState(data)
                setComponentState(data["showM"])
            })
            .catch((error) => {
                var failure = { "status": false, "message": "Error while fetching indexing status", "showM": showMes.ERROR_GET_INDEX_STATUS };
                if (error.response) {
                    failure["response_code"] = error.response.status;
                }
                console.log("getting status failed");
                setIndexingState(failure);
                setComponentState(showMes.ERROR_GET_INDEX_STATUS);
            });
    }

    useEffect(() => {
        // call the function formatDate epoch time to local time
        const formattedFullIndexSync = formatDateTime(fullIndexSync);
        const formattedSubsequentIndexSync = subsequentIndexSync > 0 ? formatDateTime(subsequentIndexSync) : null;

        const tooltipData = formattedSubsequentIndexSync
            ? <>
                Last Successful Full Index Sync: {formattedFullIndexSync} <br /> <br />
                Last Successful Update Index Sync: {formattedSubsequentIndexSync}
            </>
            : `Last Successful Full Index Sync: ${formattedFullIndexSync}`;

        setLocalDateTime(tooltipData);

    }, [fullIndexSync, subsequentIndexSync]);

    // Use useEffect for changes in batchSizeMultiplier
    useEffect(() => {

        // prevent update of batchSizeMultiplier for first render
        // check also for -10, as it is the default value
        if (batchSizeMultiplier === -10) {
            return;
        }

        // update speed in CP
        if (!isFirstRender.current && batchSizeMultiplier > 0) {
            console.log("batchSizeMultiplier changed is greater than 0, so updating speed in CP");
            updateSpeedinCP();
        } else {
            isFirstRender.current = false;
        }
    }, [batchSizeMultiplier]);


    useEffect(() => {
        console.log("trigger on stepinfo and stopindexing change");
        console.log("triggering to continue indexing.  reason for the trigger is change of any of the below");
        console.log("stepinfo", stepinfo);
        console.log("stopIndexing", stopIndexing);
        console.log("continueindex", continueindex);
        console.log("endindex", endindex);

        if (isEqual(stepinfo, prevStepInfo.current)) {
            console.log("Duplicate step info, so not continuing");
            return;
        } else {
            console.log("step info changed, so indexing");
            prevStepInfo.current = stepinfo;
        }

        if (JSON.stringify(stepinfo) === "{}") {
            console.log("No index in progress, doing nothing")
            return;
        }
        if (stepinfo["stopIndex"] === true) {
            console.log("all batches COMPLETED, end indexing")
            endindex();
            return;
        }
        if (stopIndexing) {
            const newIndexingState = { ...indexingState, indexing: false, showM: showMes.PAUSED }
            props.handleIndexingStatus(newIndexingState["showM"]);
            setIndexingState(newIndexingState);
            setComponentState(showMes.PAUSED);
            console.log("stop indexing is set, stopping")
            return;
        }


        // till stepinfo changes, continue to index.
        // this will trigger a indexing state change with indexing=true
        // triggering the below useEffect

        continueindex();
    }, [stepinfo])

    useEffect(() => {
        console.log("trigger on indexing state change");
        if (indexingState["status"] === false) {
            return;
        }
        if (indexingState["indexing"] === true) {
            // this will trigger a stepinfo change.
            // triggering the above useEffect
            prepareBatch();
        }

        // creating the progress bar display data.
        let presentationData = [];
        const namemapping = { "product": "Products", "post": "Posts", "page": "Pages", "category": "Categories",
            "pdf": "PDFs"};
        const otherDocTypes = { "name": "Others", "indexed": 0, "total": 0 }

        // add the common of selected doc types and indexable_data to presentationData
        // update indexed and total in otherDocTypes
        // if the key is not in the namemapping
        // add others to presentationData
        selectedDocType.current.forEach(key => {
            if (key in indexingState?.indexable_data) {
                // check if the key is in the namemapping
                if (key in namemapping) {
                    const docTypeData = {
                        "name": namemapping[key],
                        "indexed": indexingState?.indexed_data[key],
                        "total": indexingState?.indexable_data[key]
                    };
                    presentationData.push(docTypeData);
                } else {
                    // update indexed and total in otherDocTypes
                    otherDocTypes.indexed += indexingState?.indexed_data[key];
                    otherDocTypes.total += indexingState?.indexable_data[key];
                }
            }
        });

        // add others to presentationData
        presentationData.push(otherDocTypes);

        // order the presentationData by Products, Posts, Pages, Others
        presentationData.sort((a, b) => {
            let order = ["Products", "Posts", "Pages", "Categories", "PDFs", "Others"];
            return order.indexOf(a.name) - order.indexOf(b.name);
        });

        // add percentage to each entry.
        presentationData = presentationData.map(item => {
            item["percentage"] = Math.round(item.indexed / item.total * 100);
            return item;
        });

        // set the display aggregation
        // used to display the circlular progress in UI
        setDisplayAggregation(presentationData);


    }, [indexingState])

    useEffect(() => {
        props.handleIndexingStatus('Not Started');
    }, [])

    function setComponentState(status) {

        if (status === showMes.COMPLETED || status === showMes.ERROR_GET_INDEX_STATUS
            || status === showMes.ERROR_START_INDEX) {
            setStartDisabled(false);
            setPauseDisabled(true);
            setResumedisabled(true);
        } else if (status === showMes.PAUSED) {
            setStartDisabled(false);
            setPauseDisabled(true);
            setResumedisabled(false);
        } else if (status === showMes.GOING_TO_PAUSE || status === showMes.ERROR_CONTINUE_INDEX
            || status === showMes.ERROR_END_INDEX) {
            setStartDisabled(true);
            setPauseDisabled(true);
            setResumedisabled(false);
        } else if (status === showMes.GOING_TO_START || status === showMes.GOING_TO_RESUME
            || status === showMes.IN_PROGRESS) {
            setStartDisabled(true);
            setPauseDisabled(false);
            setResumedisabled(true);
        }

    };

    function startIndexing() {
        // set batch size multiplier to 5 if not set
        if (!batchSizeMultiplier) {
            setBatchSizeMultiplier(5);
        }
        const newIndexingState = { ...indexingState, showM: showMes.GOING_TO_START }
        setIndexingState(newIndexingState);
        setComponentState(showMes.GOING_TO_START);

        prevStepInfo.current = null;
        setStopIndexing(false);

        console.log("about to start indexing");
        fetch(API_URL + 'startindex')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(jsonStr => JSON.parse(safeJson(jsonStr)))
            .then(data => {
                data["status"] = true;
                data["indexing"] = true;
                data["showM"] = showMes.IN_PROGRESS;
                props.handleIndexingStatus(data["showM"])
                setIndexingState(data)
                setComponentState(showMes.IN_PROGRESS);
                console.log("start indexing success")
            })
            .catch((error) => {
                const failure = { 
                    ...indexingState,  // Preserve existing state
                    status: false, 
                    indexing: false,
                    message: "Error while starting indexing", 
                    showM: showMes.ERROR_START_INDEX,
                    code: error.response?.status || 500
                };
                console.log("start indexing failed:", error);
                setIndexingState(failure);
                setComponentState(showMes.ERROR_START_INDEX);
                // Re-enable start button
                setStartDisabled(false);
                setPauseDisabled(true);
                setResumedisabled(true);
            });
    }

    function score(toindex, indexed, boost) {
        console.log("scoring inputs " + toindex + " " + indexed + " " + boost)
        // completed should have a score of 0, lowest.
        if (indexed === toindex) {
            return 0;
        }
        // if nothing to index, place it at last.
        if (toindex === 0) {
            return 0;
        }

        let completedratio = indexed / toindex;
        // larger the toindex, prioritize it.
        // lower completedration is better
        // let boosedfraction = Math.min(completedratio - boost, 0);
        // let remaining = toindex - indexed;
        // more remaining, higher the score.
        return 1 - completedratio;
    }

    function prepareBatch() {
        console.log("about to prepare")

        const { scorer, max } = currentStatus(indexingState, score);

        let req = { "stopIndex": true }
        if (scorer[max] !== 0) {
            req = {
                "post_type": max,
                "batch_size": speed(max),
                "batch_id": indexingState.batch_id,
                "offset": indexingState["indexed_data"][max]
            };
        }
        console.log("created the next step as " + JSON.stringify(req));
        setStepinfo(req);
    }

    function continueindex() {
        console.log("about to continue indexing with stepinfo", stepinfo)

        axios.post(API_URL + 'continueindex', stepinfo)
            .then(response => {
                console.log("continue indexing success", response.data);
                const data = response.data;
                data["status"] = true;
                data["indexing"] = true;
                data["showM"] = showMes.IN_PROGRESS;
                props.handleIndexingStatus(data["showM"]);
                setIndexingState(data);
                // assign 3 to retryContinueIndexing
                // retries for 404 error
                retryContinueIndexing.current = 3;
            })
            .catch(error => {
                console.log("Continue indexing failed", error);
                
                // if status is 500 and post_type is pdf
                // then retry with batch_size 1 
                // and offset increased by 1 if batch_size is 1
                // happens when Allowed memory size exhausted, check php code
                if( error.response && error.response.status === 500 &&  stepinfo.post_type === 'pdf') {
                    console.log("500 error, retrying continue indexing when post_type is pdf", stepinfo);
                    if(stepinfo.batch_size === 1) {
                        setStepinfo(prev => ({ ...prev, offset: prev.offset + 1 }));
                        return;
                    }
                    setBatchSizeMultiplier(1);
                    setStepinfo(prev => ({ ...prev, batch_size: 1 }));
                    return;
                }

                // if status is 404 and retryContinueIndexing is greater than 0
                // call continueindex again, with the same stepinfo.
                // retryContinueIndexing is decreased by 1.
                if (error.response && (error.response.status === 404 || error.response.status === 502) && retryContinueIndexing.current > 0) {
                    console.log("hello continue indexing 404 error, calling continueindex again");
                    retryContinueIndexing.current--;
                    continueindex();
                    return;
                }

                // if error.response.status === 524, it is a timeout error.
                // decrease the batch size by 1 and try again.
                // till the batch size is 1.
                if (error.response && error.response.status === 524 && batchSizeMultiplier > 1) {
                    console.log("timeout error, reducing batch size by 1");
                    setBatchSizeMultiplier(prev => prev - 1);
                    // set the batch size to the new value
                    // update the stepinfo with the new batch size
                    // the continueindex is called again.
                    const newBatchSize = (batchSizeBaseValue[stepinfo.post_type] || 1) * (batchSizeMultiplier - 1);
                    setStepinfo(prev => ({ ...prev, batch_size: newBatchSize }));
                    return;
                }

                // only replace 'showM' in indexingState
                setIndexingState({ ...indexingState, showM: showMes.ERROR_CONTINUE_INDEX });
                setComponentState(showMes.ERROR_CONTINUE_INDEX);

            });
    }

    function endindex() {
        console.log("Ending the indexing session");

        fetch(API_URL + 'endindex',
            { method: "POST", body: JSON.stringify({ "batch_id": indexingState.batch_id }) })
            .then(() => {
                console.log("end indexing success");
                const newIndexingState = { ...indexingState, indexing: false, showM: showMes.COMPLETED }
                props.handleIndexingStatus(newIndexingState.showM);
                setIndexingState(newIndexingState);
                setComponentState(showMes.COMPLETED);
                getLastSuccessfulSync();
            })
            .catch((error) => {
                var failure = { "status": false, "message": "Error while ending this indexing session", "showM": showMes.ERROR_END_INDEX }
                if (error.response) {
                    failure["response_code"] = error.response.status;
                }
                console.log("end indexing failed");
                setIndexingState({ ...indexingState, showM: showMes.ERROR_END_INDEX });
                setComponentState(showMes.ERROR_END_INDEX);
            });
        console.log("ending the indexing session - COMPLETED");
    }

    function pauseindex() {
        console.log("pausing indexing");
        const newIndexingState = { ...indexingState, indexing: false, showM: showMes.GOING_TO_PAUSE }
        setIndexingState(newIndexingState);
        setComponentState(showMes.GOING_TO_PAUSE);
        setStopIndexing(true);
    }

    function resumeindex() {
        console.log("resuming indexing");

        const newIndexingState = { ...indexingState, indexing: true, showM: showMes.GOING_TO_RESUME }
        setIndexingState(newIndexingState);
        setComponentState(showMes.GOING_TO_RESUME);

        prevStepInfo.current = null;

        console.log("indexing state set to");
        console.log(indexingState);
        console.log("resetting the stop index flag");
        setStopIndexing(false);
        // prepareBatch();
    }

    function currentStatus(indexingState, score) {
        const priority = { "product": 10, "post": 1, "pages": 1, "category": 12 };
        const scorer = {};
        selectedDocType.current.forEach(function (key) {
            // defaulting the priority to 0;
            console.log("scoreing for " + key);
            if (indexingState.indexable_data[key]) {
                scorer[key] = score(indexingState.indexable_data[key], indexingState.indexed_data[key], priority[key] || 0);
                console.log("score for " + key + " is " + scorer[key]);
            }
        });
        // setScorer(scorer);
        // find the key in scorer that has the maximum value.
        const max = Object.keys(scorer).reduce((a, b) => scorer[a] > scorer[b] ? a : b);
        return { scorer, max };
    }

    function speed(type) {
        //Per Batch size for Products = 20, Pages & Posts & others = 1
        //batchSizeMultiplier Range = 1 to 50. Default value = 5
        // Batch size for Products = 20 * batchSizeMultiplier, Pages & Posts & others = 1 * batchSizeMultiplier
        return (batchSizeBaseValue[type] || 1) * batchSizeMultiplier;
    }

    function updateSpeedinCP() {
        console.log("updating speed in CP");
        fetch(API_URL + 'update_speed_cp', {
            method: 'POST',
            body: JSON.stringify(parseInt(batchSizeMultiplier, 10))
        })
            .then(response => response.json())
            .then(data => {
                console.log('Successfully updated speed in CP', data);
            })
            .catch(error => {
                console.error('Error while updating speed in CP', error);
            });
    }

    function getLastSuccessfulSync() {
        console.log("getting last successful sync");
        fetch(API_URL + 'get_last_successfull_sync', {
            method: 'GET'
        })
            .then(response => response.json())
            .then(epochTimes => {
                console.log('Successfully got last successful sync times', epochTimes);
                // for first time, epochTime will be false
                // epochTime * 1000 will be 0 if epochTime is false
                const fullIndexSync = epochTimes.last_successful_sync * 1000;
                const subsequentIndexSync = epochTimes.subsequent_updates * 1000;
                // find the latest time
                const lastSuccessfulSync = Math.max(fullIndexSync, subsequentIndexSync);
                setLastSuccessfulSync(lastSuccessfulSync);
                setFullIndexSync(fullIndexSync);
                setSubsequentIndexSync(subsequentIndexSync);
            })
            .catch(error => {
                console.error('Error while getting last successful sync times', error);
            });
    }

    function formatDateTime(timestamp) {
        // Create a new Date object by passing the Unix timestamp (in milliseconds)
        const date = new Date(timestamp);
        return date.toString();
    }

    function navtoDocMenu() {
        window.location.hash = 'Custom Post Types';
    }

    function handleStartIndex() {
        openStartIndexDialog.current.updateValue(true);
    }

    const handleStartIndexing = (status, isStart) => {

        console.debug("handleStartIndexing", status, isStart);

        if (status) {
            startIndexing();
        }
    }


    if (subsStatusDays === -1000 && subsStatusIsSubscribed === false) {
        // Reset indexing status to prevent warnings for deleted accounts
        props.handleIndexingStatus('Account Deleted');
        
        return (
            <div className="account-deleted">
                <h2 className="account-deleted-message">Your account has been deleted.</h2>
                <h2 className="account-deleted-message">
                    To change the linked account, please go to{' '}
                    <a 
                        href="#Plugin%20Settings" 
                        className="plugin-settings-link"
                        onClick={(e) => {
                            e.preventDefault();
                            window.location.hash = '#Plugin%20Settings';
                        }}
                    >
                        Plugin Settings
                    </a>
                    {' '}and update your API credentials.
                </h2>
            </div>
        )
    }

    return (
        <>
            <div className={"indexing_container_header"}>
                <div id="index_head_child_one">Indexing Status:</div>
                <div id="index_head_child_two">{!indexingState["showM"] ? <Skeleton variant="rounded" width={180} height={36} /> : indexingState["showM"]}</div>
            </div>
            {JSON.stringify(indexingState) === '{}' ?
                <div className="show-loading-indexing">
                    <h2>Loading Indexing Data... Please wait</h2>
                    <Loading />
                </div>
                :
                <>
                    {indexingState["indexing"] && <p className="progress_mes">Please do not navigate to a different page</p>}
                    <div className="indexing_container_content">
                        <div className={"progresscirle-container"}>
                            {displayAggregation.map((item, index) => (
                                item.total !== 0 &&
                                <div className={"progresscirle"} key={index} >
                                    <CircularProgressbar value={item.percentage} text={`${item.percentage}%`} styles={buildStyles({
                                        textColor: "#36f",
                                        pathColor: "limegreen",
                                        trailColor: "gold"
                                    })} />
                                    <div className="circle-text">
                                        <Tooltip title={item.indexed} arrow placement="left">
                                            <div>{formatNumber(item.indexed)}</div>
                                        </Tooltip>
                                        /
                                        <Tooltip title={item.total} arrow placement="right">
                                            <div>{formatNumber(item.total)}</div>
                                        </Tooltip>
                                    </div>
                                    <div className="circle-name">{item.name}</div>
                                </div>
                            ))
                            }
                        </div>
                        <div id="select-doc-type">
                            <Button className="select-doc-type-button" variant="contained" color="warning" size="large" onClick={navtoDocMenu}>Click to control what gets indexed</Button>
                        </div>
                        <div>
                            <span className='batch-size'>Indexing Speed: </span>
                            <input
                                className='batch-input'
                                type="number"
                                value={batchSizeMultiplier}
                                onChange={e => {
                                    const value = e.target.value;
                                    setBatchSizeMultiplier(value);
                                }}
                            />
                            <span className='batch-size-info'> (Recommended Values 1 to 50)</span>
                        </div>
                        {lastSuccessfulSync !== 0 &&
                            <div id="last-sync">
                                <Tooltip title={localDateTime} arrow>
                                    <div className="mar-top">
                                        <span className='last-sync-text'>Last Successful Sync: </span>
                                        <span className='last-sync-date'><TimeAgo date={lastSuccessfulSync} /></span>
                                    </div>
                                </Tooltip>
                            </div>
                        }
                        <div className='mar-top--35'>
                            <Stack direction="row" justifyContent="center" spacing={2}>
                                <Button id='start-index' variant="contained" color="warning" size="large" disabled={startDisabled} onClick={handleStartIndex}>
                                    {indexingState["showM"] === showMes.PAUSED ? "Restart" : "Start"}
                                </Button>
                                <Button variant="contained" color="warning" size="large" disabled={pauseDisabled} onClick={pauseindex}>Pause</Button>
                                <Button variant="contained" color="warning" size="large" disabled={resumedisabled} onClick={resumeindex}>Resume</Button>
                            </Stack>
                        </div>
                    </div>
                    <StartIndexConfirmDialog ref={openStartIndexDialog} buttonState={indexingState["showM"] === showMes.PAUSED ? "Restart" : "Start"} onChange={handleStartIndexing} />
                    {Dialog && <ShowInstructionDialog handleDialogOpen={Dialog} handleDialogClose={closeInstrucDialog} />}
                </>
            }
        </>
    )
}

export default DbStatus
