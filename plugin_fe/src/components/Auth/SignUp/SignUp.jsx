import React, { useState, useEffect, useRef } from "react";
import { useIsWoocommerceContextState } from "../../../context/IsWoocommerceContext";
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'
import { validate, res } from 'react-email-validator';
import { useSnackbar } from 'notistack';
import { isValidPhoneNumber } from 'libphonenumber-js';
import { useSiteUrl } from "../../../context/GetSiteUrlContext";
import Backdrop from '@mui/material/Backdrop';
import Loading from "../../../utils/Loading";
import './SignUp.css';
import { isWebUri } from 'valid-url';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from '@mui/material/InputAdornment';
import Tooltip from '@mui/material/Tooltip';
import GoogleButton from 'react-google-button';
import Collapse from '@mui/material/Collapse';
import CheckoutSteps from "../CheckoutStep/CheckoutSteps";
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import { FcInfo } from "react-icons/fc";

function SignUp({ showForm, toggleForm, handleAuth }) {

    const isWooCommerceActive = useIsWoocommerceContextState();

    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    const [selectedIndexingWay, setSelectedIndexingWay] = useState("db");

    const [emailInput, setemailInput] = useState({
        email: '',
        emailError: ''
    });
    const [country, setcountry] = useState('')
    const [openBackDrop, setOpenBackDrop] = useState(false);
    const [UrlError, setUrlError] = useState('');
    const [phoneInput, setphoneInput] = useState({
        phoneNumber: '',
        phoneError: ''
    })
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [timer, setTimer] = useState(0);
    const [otp, setOtp] = useState('');
    const [count, setCount] = useState(0)
    const [requestOtpDisabledMessage, setrequestOtpDisabledMessage] = useState('')
    const [signupDisabledMessage, setSignupDisabledMessage] = useState('')
    const [googleDisabledMessage, setgoogleDisabledMessage] = useState('')
    const { email, emailError } = emailInput
    const { phoneNumber, phoneError } = phoneInput
    var crawlSiteUrlInput = useRef(null);
    var child_window_handle = useRef(null);
    const { enqueueSnackbar } = useSnackbar();

    useEffect(() => {
        window.addEventListener('message', handleMessageFromChild, false);
        return () => {
            window.removeEventListener('message', handleMessageFromChild, false);
        };
    }, [selectedIndexingWay]);

    useEffect(() => {
        //set the timer for resend otp
        let interval;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        }

        return () => clearInterval(interval);
    }, [timer]);

    useEffect(() => {
        //it will call the api and fetch the user location based on the ip address
        fetch('https://ipapi.co/json/')
            .then((response) => response.json())
            .then((data) => {
                console.log('got country code here', data.country_code)
                setcountry(data.country_code)
            })
            .catch((error) => {
                console.log('error while getting the country information', error)
            });
    }, []);

    useEffect(() => {
        //show the tooltip message when user hover the disabled request otp button
        // setrequestOtpDisabledMessage(`${emailError ? emailError + ', ' : email ? '' : 'Please enter a email address,'}${phoneError ? phoneError : phoneNumber ? '' : 'Please enter a phone number'}`);
        setrequestOtpDisabledMessage(`${emailError ? emailError + ', ' : email ? '' : 'Please enter a email address,'}`);

    }, [emailError, email, showForm]);

    useEffect(() => {
        //show the tooltip message when user hover the disabled signup button for otp
        // setSignupDisabledMessage(`${emailError ? emailError + ', ' : email ? '' : 'Please enter a email address,'}${phoneError ? phoneError + ', ' : phoneNumber ? '' : 'Please enter a phone number, '}${otp ? '' : 'Please enter a otp'}`)
        setSignupDisabledMessage(`${emailError ? emailError + ', ' : email ? '' : 'Please enter a email address,'}`)
    }, [emailError, email, showForm, otp])

    // useEffect(() => {
    //     //show the tooltip message when user hover the disabled gmail button
    //     setgoogleDisabledMessage(`${phoneError ? phoneError : phoneNumber ? '' : 'Please enter a phone number'}`)
    // }, [phoneError, phoneNumber, showForm])

    function handleChange(event) {
        setSelectedIndexingWay(event.target.value);
    }

    function handleMessageFromChild(e) {
        // e.data hold the message from child
        const message = e.data;
        console.debug("Parent received this message: ", message);
        if (message === 'send_data') {
            sendDataToChild();
        } else if (message && typeof message === 'object' && 'final_data' in message) {
            console.debug('final data from the child is ', message)
            console.debug('type is ', typeof (message))
            // construct data to send back to plugin backend
            var form_data = new FormData();
            let data = {
                site_id: message.final_data.site_id,
                ecom_id: message.final_data.ecom_id,
                cse_id: message.final_data.cse_id,
                write_api_key: message.final_data.write_api_key,
                expertrec_engine: message.final_data.expertrec_engine
            }
            for (let key in data) {
                form_data.append(key, data[key]);
            }
            console.debug('final data', data);
            fetch(API_URL + 'expertrec_login_response', {
                method: "POST",
                body: form_data,
            })
                .then(data => {
                    console.debug('final data', data);
                    child_window_handle.current.close();
                    window.location.hash = 'Dashboard';
                    // handleAuth will be called in App.js to set the user as authenticated
                    handleAuth();
                })
                .catch(error => console.error(error));
        }
    }

    function checkValidate(value, type) {
        if (type === 'url') {
            const isValidUrl = isWebUri(value);
            if (!value) {
                setUrlError('Url cannot be empty');
            } else if (!isValidUrl) {
                setUrlError('Please enter a valid url');
            } else {
                setUrlError('');
            }
        } else if (type === 'email') {
            setemailInput((prev) => (
                {
                    ...prev,
                    email: value
                }
            ))
            validate(value);
            if (!value) {
                setemailInput((prev) => (
                    {
                        ...prev,
                        emailError: 'Email cannot be empty'
                    }
                ))
            } else if (!res) {
                setemailInput((prev) => (
                    {
                        ...prev,
                        emailError: 'Please enter a valid email id'
                    }
                ))
            } else {
                setemailInput((prev) => (
                    {
                        ...prev,
                        emailError: ''
                    }
                ))
            }
        } else if (type === 'phone') {
            setphoneInput((prev) => (
                {
                    ...prev,
                    phoneNumber: value
                }
            ))
            // if (!value) {
            //     setphoneInput((prev) => (
            //         {
            //             ...prev,
            //             phoneError: 'Phone number cannot be empty'
            //         }
            //     ))
            // } else if (!isValidPhoneNumber(value)) {
            //     setphoneInput((prev) => (
            //         {
            //             ...prev,
            //             phoneError: 'Please enter a valid phone number'
            //         }
            //     ))

            // } else {
            //     setphoneInput((prev) => (
            //         {
            //             ...prev,
            //             phoneError: ''
            //         }
            //     ))

            // }
        }
    }

    function onContinue() {
        // check for empty phone number
        // if (!phoneNumber) {
        //     enqueueSnackbar('Please enter a Phone Number', { variant: 'error' });
        //     return;
        // }
        // if (!isValidPhoneNumber(phoneNumber)) {
        //     enqueueSnackbar('Please enter a valid Phone Number', { variant: 'error' });
        //     return;
        // }
        // show backdrop with loading
        // prevent user from clicking on continue button again
        setOpenBackDrop(true);
        // send contact details
        sendContactDetails();
    }

    function sendContactDetails() {
        const contactDetails = [email, phoneNumber]
        fetch(API_URL + 'expertrec_set_user_contactdetail',
            { method: "POST", body: JSON.stringify(contactDetails) })
            .then(response => response.json())
            .then(data => {
                console.log('Sucessfully updatedcontact details', data);
                // successfully sent contact details
                // now we open child window
                // expertrec_signup_clicked action will be called in backend
                onChildWindowOpen();
            })
            .catch(error => {
                console.error('Error while sending contact ', error);
                setOpenBackDrop(false);
                enqueueSnackbar('Reload the page and try again', { variant: 'error' });
            });
    }

    // on opening child window
    function onChildWindowOpen() {
        child_window_handle.current = window.open('https://wordpress.expertrec.com/createorg.html', '_blank');
        var form_data = new FormData();
        let data = {
            site_url: crawlSiteUrlInput.current.value,
            expertrec_engine: selectedIndexingWay
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        fetch(API_URL + 'expertrec_signup_clicked', {
            method: "POST",
            body: form_data,
        })
    }

    function sendDataToChild() {
        var form_data = new FormData();
        let data = {
            url: API_URL + 'site_info/',
            method: 'POST'
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        fetch(data.url, {
            method: data.method,
            body: form_data,
        })
            .then((response) => response.json())
            .then(response => {
                console.debug("last sync: ", response)
                let resp = response
                console.debug("Site info for login: ", resp)
                resp["site_url"] = crawlSiteUrlInput.current.value
                resp["expertrec_engine"] = selectedIndexingWay
                console.debug("Sending Data: ", resp)
                // this will post a message to the child
                child_window_handle.current.postMessage(resp, "*");
            })
            .catch(error => console.error(error));
    }

    function isdisable() {
        // check if any of the required field is empty then disable the continue button
        if (!crawlSiteUrlInput.current || !crawlSiteUrlInput.current.value) {
            return true;
        }

        // check if ay of the required field is not validated then disable the button
        if (UrlError) {
            return true;
        } else {
            return false;
        }
    }

    //check if request otp button is disabled or not
    function isDisableForOtp() {
        if (!email || emailError) {
            return true;
        } else {
            return false;
        }
    }

    //check if signup for otp  button is disabled or not
    function isDisableForLogin(otp) {
        if (!otp.trim() || !email || emailError) {
            return true;
        } else {
            return false;
        }
    }

    function loginOtp(wpData) {
        var form_data = new FormData();
        wpData = JSON.parse(wpData);
        setShowOtpInput(false)
        setTimer(0)
        let data = {
            site_id: wpData["site_id"],
            write_api_key: wpData["write_api_key"],
            expertrec_engine: wpData["expertrec_engine"]
        }

        for (let key in data) {
            form_data.append(key, data[key]);
        }
        console.debug('final data', data);
        fetch(API_URL + 'expertrec_login_response', {
            method: "POST",
            body: form_data,
        })
            .then(data => {
                console.log('final data', data);
                window.location.hash = 'Dashboard';
                // handleAuth will be called in App.js to set the user as authenticated
                handleAuth();
            })
            .catch(error => {
                console.error(error);
                setOpenBackDrop(false);
                enqueueSnackbar('Pls try again', { variant: 'error' });
            });
    }

    // this function trigger signup click event in backend
    function signupClickEvent() {
        var form_data = new FormData();
        let data = {
            site_url: crawlSiteUrlInput.current.value,
            expertrec_engine: selectedIndexingWay
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        fetch(API_URL + 'expertrec_signup_clicked', {
            method: "POST",
            body: form_data,
        })
    }

    function requestOtp() {
        sendcontactDetailsOtp();
        var form_data = new FormData();
        let data = {
            user_email: email
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        setOpenBackDrop(true);
        fetch(API_URL + 'expertrec_send_otp', {
            method: "POST",
            body: form_data,
        }).then((response) => response.json())
            .then((resp) => {
                setOpenBackDrop(false);
                if (resp) {
                    enqueueSnackbar('OTP sent successfully', { variant: 'success' });
                    setShowOtpInput(true);
                    setTimer(60);
                } else {
                    enqueueSnackbar('Pls try again', { variant: 'error' });
                }
            }).catch((error) => {
                console.log(error);
                setOpenBackDrop(false);
            })
    }

    function sendcontactDetailsOtp() {
        const contactDetails = [email, phoneNumber]
        fetch(API_URL + 'expertrec_set_user_contactdetail',
            { method: "POST", body: JSON.stringify(contactDetails) })
            .then(response => response.json())
            .then(data => {
                // successfully sent contact details
                console.log('Sucessfully updatedcontact details', data);
                signupClickEvent();
            })
            .catch(error => {
                console.error('Error while sending contact ', error);
                setOpenBackDrop(false);
                enqueueSnackbar('Reload the page and try again', { variant: 'error' });
            });
    }

    function resendOtp() {
        var form_data = new FormData();
        let data = {
            user_email: email
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        setOpenBackDrop(true);
        fetch(API_URL + 'expertrec_resend_otp', {
            method: "POST",
            body: form_data,
        }).then((response) => response.json())
            .then((resp) => {
                setOpenBackDrop(false);
                if (resp) {
                    setCount(count + 1); //increase the count of resend otp
                    enqueueSnackbar('OTP sent successfully', { variant: 'success' });
                    // Reset the timer to 60 seconds
                    setTimer(60);
                    setOtp(''); // Optional: Clear the OTP input
                } else {
                    enqueueSnackbar('Pls try again', { variant: 'error' });
                }
            }).catch((error) => {
                console.log(error);
                setOpenBackDrop(false);
                enqueueSnackbar('Pls try again', { variant: 'error' });
            })
    }
    // check if sign up with google button is disabled
    function isdisableForGmail() {
        // check if any of the required field is empty then disable the gmail button
        if (!crawlSiteUrlInput.current || !crawlSiteUrlInput.current.value) {
            return true
        }

        // check if ay of the required field is not validated then disable the gmail button
        if (UrlError) {
            return true;
        } else {
            return false;
        }
    }

    function signupWithOtp() {
        var form_data = new FormData();
        let data = {
            user_email: email,
            otp: otp,
            platform: 'wordpress',
            site_url: crawlSiteUrlInput.current.value,
            expertrec_engine: selectedIndexingWay
        }
        for (let key in data) {
            form_data.append(key, data[key]);
        }
        setOpenBackDrop(true);
        fetch(API_URL + 'expertrec_verify_otp', {
            method: "POST",
            body: form_data,
        }).then((response) => response.json())
            .then((resp) => {
                if (resp) {
                    loginOtp(resp);
                    enqueueSnackbar('OTP verified successfully', { variant: 'success' });
                } else {
                    setOpenBackDrop(false);
                    enqueueSnackbar('Please enter a Valid OTP', { variant: 'error' });
                }
            }).catch((error) => {
                console.log(error);
                setOpenBackDrop(false);
                enqueueSnackbar('Verification failed, pls try again', { variant: 'error' });
            })
    }

    return (
        <>
            <Collapse in={showForm}>
                <div className="signup-form" >
                    <div className="exp padding-top-30 auth-input">
                        <CheckoutSteps activeStep={0} />
                        <TextField
                            placeholder="Enter your WordPress site URL"
                            fullWidth
                            required
                            defaultValue={window.location.origin}
                            inputRef={crawlSiteUrlInput}
                            name="crawl_site_url"
                            error={UrlError}
                            onBlur={() => checkValidate(crawlSiteUrlInput.current?.value, 'url')}
                            onChange={(event) => checkValidate(event.target.value, 'url')}
                            InputProps={{
                                endAdornment: <InputAdornment position="end">
                                    <span className="input-required"> * </span>
                                </InputAdornment>,
                            }}
                        />
                        <FormHelperText error={true}>
                            {UrlError}
                        </FormHelperText>

                        {!isWooCommerceActive && <div className="exp-field padding-top-30">
                            <label className="exp" htmlFor="radio_btn">Select Indexing Option <a
                                href="https://blog.expertrec.com/which-indexing-to-use-in-expertrec/"
                                target="_blank" rel="noreferrer" className='font-bold'>  ⓘ</a></label>
                            <section type="radio_btn" className='choose-engine padding-top-10 d-flex'>
                                <div className="choose-engine-div">
                                    <input type="radio" className="expertrec-radio-btn" id="dbWay" name="indexingWay"
                                        value="db" checked={selectedIndexingWay === "db"} onChange={handleChange} />
                                    <label className="radio-label exp-font--12 height" htmlFor="dbWay" id="dbWay-label">
                                        <h2>Real-Time Data Sync</h2>
                                        <p className="exp-radio-p">Faster (Supports pdf)</p>
                                    </label>
                                    <h4 className="expertrec-recommended">Recommended</h4>
                                </div>
                                <div className="choose-engine-div">
                                    <input className="expertrec-radio-btn" type="radio" id="crawlWay" name="indexingWay"
                                        value="crawl" checked={selectedIndexingWay === "crawl"} onChange={handleChange} />
                                    <label className="radio-label exp-font--12 height" htmlFor="crawlWay" id="crawlWay-label">
                                        <h2>Periodic Data Sync</h2>
                                        <p className="exp-radio-p">(Supports pdf, doc, xlsx)</p>
                                    </label>
                                </div>
                            </section>
                        </div>}
                    </div>
                    {isWooCommerceActive && <div className="padding-top-30"></div>}
                    <p className="signup-instruction">Create your ExpertRec Account to manage your Search settings</p>
                    <div className="exp-field ">
                        <Button variant="contained" color="warning" id='expertrec-signUp-submit' fullWidth disabled={isdisable()} onClick={toggleForm}>Continue</Button>
                    </div>
                </div>
            </Collapse>
            <Collapse in={!showForm} sx={{ marginTop: '20px' }}>
                <div className="collapse-back">
                    <Button size="small" onClick={() => toggleForm()}>
                        <KeyboardArrowLeft />
                        Back
                    </Button>
                    <CheckoutSteps activeStep={1} />
                </div>
                {/* <div className="phone-number">
                    <PhoneInput
                        placeholder="Enter your communication phone number (optional)"
                        value={phoneNumber}
                        onChange={(value) => checkValidate(value, 'phone')}
                        // required
                        onBlur={() => checkValidate(phoneNumber, 'phone')}
                        defaultCountry={country}
                    />
                    <span className="input-required">
                        *
                    </span>
                </div>
                <FormHelperText error={true}>
                    {phoneError}
                </FormHelperText> */}

                <h2 className="login-heading">Sign up to your account</h2>
                <Tooltip title={googleDisabledMessage} arrow>
                    <div>
                        <GoogleButton
                            label="Continue with Google"
                            onClick={onContinue}
                            id='expertrec-google-signUp-submit'
                            style={{ width: '100%' }}
                            disabled={isdisableForGmail()}
                        />
                    </div>
                </Tooltip>
                <div class="login-container">

                    <hr class="line" />
                    <p className="login-with-email">or signup with email</p>
                    <hr class="line" />
                </div>
                <div className="otp-email-container auth-input">
                    <label className="email-for-otp">Email Address</label>
                    <TextField
                        fullWidth
                        placeholder="Enter your email"
                        name="communication_email"
                        id="communication_email"
                        type="email"
                        value={email}
                        required
                        onBlur={() => checkValidate(email, 'email')}
                        error={emailError}
                        onChange={(event) => checkValidate(event.target.value, 'email')}
                        InputProps={{
                            endAdornment: <InputAdornment position="end">
                                <span className="input-required"> * </span>
                            </InputAdornment>,
                        }}
                    />
                    <FormHelperText error={true}>
                        {emailError}
                    </FormHelperText>
                    {showOtpInput &&
                        <>
                            <div className="otp-input-div">
                                <TextField
                                    fullWidth
                                    placeholder="Enter your OTP"
                                    name="otp"
                                    id="standard-multiline-flexible"
                                    type="text"
                                    value={otp}
                                    required
                                    onChange={(e) => setOtp(e.target.value)}
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">
                                            <span className="input-required"> * </span>
                                        </InputAdornment>,
                                    }}
                                />
                            </div>
                            <div className="otp-info">
                                <div style={{ fontSize: '20px' }}>
                                    <FcInfo />
                                </div>
                                <div className="otp-info-text">
                                    Please check your junk and spam folders as well.
                                </div>
                            </div>
                        </>
                    }
                    {timer > 0 && count < 3 ? <p className="resend-otp">Resend OTP in {timer} seconds</p> : showOtpInput && count < 3 ? <p onClick={resendOtp} className="resend-otp resend-otp-button">
                        Resend OTP
                    </p> : ''}

                    {
                        showOtpInput ?
                            <Tooltip title={signupDisabledMessage} arrow>
                                <div>
                                    <Button variant="contained" color="warning" id='expertrec-signup-otp' fullWidth sx={{ marginTop: '10px', backgroundColor: '#4F44E0' }} disabled={isDisableForLogin(otp)} onClick={signupWithOtp} >SignUp</Button>
                                </div>
                            </Tooltip>
                            :
                            <Tooltip title={requestOtpDisabledMessage} arrow>
                                <div>
                                    <Button variant="contained" color="warning" fullWidth sx={{ marginTop: '10px' }} disabled={isDisableForOtp()} onClick={requestOtp} id="expertrec-request-otp">Request OTP</Button>
                                </div>
                            </Tooltip>
                    }
                </div>
                <Backdrop
                    open={openBackDrop}
                    id="login-backdrop"
                >
                    <Loading />
                </Backdrop>
            </Collapse>
        </>
    );
}

export default SignUp;
