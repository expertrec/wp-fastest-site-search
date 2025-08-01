import React, { useState, useEffect, useRef } from "react";
import "./Subscription.css";
import Button from '@mui/material/Button';
import { useExpertrecEngineState } from "../../../../context/ExpertrecEngineContext";
import { useSubscriptionStatusContextState } from "../../../../context/SubscriptionStatusContext";
import Loading from "../../../../utils/Loading";
import PaidIcon from "../../../../utils/PaidIcon";

function Subscription() {

    const expertrecEngine = useExpertrecEngineState();
    const { subsStatusDays, subsStatusIsSubscribed } = useSubscriptionStatusContextState();

    const [trialStatus, setTrialStatus] = useState('');

    const baseClassName = 'status';
    const statusShow = useRef('');


    useEffect(() => {

        if (subsStatusDays <= 0 && subsStatusDays >= -500) {
            statusShow.current = `${baseClassName} status-over`;
            setTrialStatus('Trial Period Over');
        } else if (subsStatusDays <= -500) {
            statusShow.current = `${baseClassName} status-over`;
            setTrialStatus('Account Deleted');
        } else {
            statusShow.current = baseClassName;
            setTrialStatus('Trial Period')
        }

    }, [subsStatusDays])


    return (
        <>
            <div className='indexing_container_header'>Subscription Status</div>
            {subsStatusDays === null ?
                <Loading />
                :
                <>
                    {subsStatusIsSubscribed ?
                        <div className="indexing_container_content">
                            <div className="paid_icon" >
                                <PaidIcon />
                            </div>
                            {expertrecEngine === 'crawl' && <a href='https://cse.expertrec.com/csedashboard/pricing?fr=wp_plugin' target='_blank' rel="noreferrer" className='feature-link payment-link'>View Payment Plans</a>}
                            {expertrecEngine === 'db' && <a href='https://cse.expertrec.com/ecom/payment?fr=wp_plugin' target='_blank' rel="noreferrer" className='feature-link payment-link'>View Payment Plans</a>}
                            <div className="status paid">Subscribed</div>
                        </div>
                        :
                        <div>
                            <div className={statusShow.current}>{trialStatus}</div>
                            {subsStatusDays > 0 && <div className="trial-days"> {subsStatusDays} Days left in Trial</div>}
                            {(subsStatusDays <= 0 && subsStatusDays >= -500) && <div className="trial-days">Click on 'Subscribe' button to continue ExpertRec Search</div>}
                            {/* {subsStatusDays <= -500 && <div className="trial-days"><div>Contact Support</div></div>} */}
                            {expertrecEngine === 'crawl' && <a href='https://cse.expertrec.com/csedashboard/pricing?fr=wp_plugin' target='_blank' rel="noreferrer" className='feature-link payment-link'>View Payment Plans</a>}
                            {expertrecEngine === 'db' && <a href='https://cse.expertrec.com/ecom/payment?fr=wp_plugin' target='_blank' rel="noreferrer" className='feature-link payment-link'>View Payment Plans</a>}
                            <div className='mar-top--35'>                     
                                {expertrecEngine === 'crawl' && subsStatusDays >= -500 &&
                                    <a href="https://cse.expertrec.com/csedashboard/pricing?fr=wp_plugin" target="_blank" rel="noreferrer">
                                        <Button variant="contained" color="warning">Subscribe</Button>
                                    </a>
                                }
                                {expertrecEngine === 'db' && subsStatusDays >= -500 &&
                                    <a href="https://cse.expertrec.com/ecom/payment?fr=wp_plugin" target="_blank" rel="noreferrer">
                                        <Button variant="contained" size="large" color="warning">Subscribe</Button>
                                    </a>
                                }
                                {subsStatusDays <= -500 &&
                                    <a href="https://cloudinfra.freshdesk.com/support/tickets/new" target="_blank" rel="noreferrer">
                                        <Button variant="contained" color="warning">CONTACT SUPPORT</Button>
                                    </a>
                                }
                            </div>
                        </div>}
                </>
            }
        </>
    );
}
export default Subscription; 
