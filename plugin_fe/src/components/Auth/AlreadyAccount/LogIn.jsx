import React, { useState } from "react";
import './Login.css';
import { useSiteUrl } from "../../../context/GetSiteUrlContext";
import TextField from '@mui/material/TextField';
import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from '@mui/material/InputAdornment';
import ButtonWithSpinner from "../../../utils/ButtonWithSpinner";

function LogIn({ handleAuth }) {

    const [isEcomSevice, setIsEcomSevice] = useState(false);
    const [loadingPage, setLoadingPage] = useState(false);
    const [inputApiKey, setinputApiKey] = useState({
        expertrecApiKey: '',
        errorApiKey: ''
    })
    const [inputSecretKey, setinputSecretKey] = useState({
        expertrecSecretKey: '',
        errorSecretKey: ''
    })
    const [isDisable, setIsDisable] = useState(true)
    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    function alreadyAccount() {
        setLoadingPage(true);
        setIsDisable(true);
        var org_id = inputApiKey.expertrecApiKey
        console.debug("org id ---->", org_id)
        var base_url = "https://cseb.expertrec.com/api/7e70731cfb3a6fc453847f952906c82c";
        var url = base_url + "/organisation/" + org_id + "/mid_status_type"
        console.log("Taking status from ", url)

        fetch(url)
            .then(response => response.text())
            .then(jsonStr => JSON.parse(safeJson(jsonStr)))
            .then(data => {
                console.log(data)
                logIn(data)
            })
            .catch(error => console.error(error));
    }

    function logIn(data) {
        // if service is null
        if (data.service == null) {
            alert("The API key provided is invalid. Please enter a valid API key.")
            console.log("Not a valid service")
            setLoadingPage(false);
            setIsDisable(true);
            return;
        }
        // decide service
        if (data.service.includes("CSE")) {
            // call backend
            var form_data = new FormData();
            let data = {
                site_id: inputApiKey.expertrecApiKey,
                ecom_id: null,
                cse_id: inputApiKey.expertrecApiKey,
                write_api_key: null,
                expertrec_engine: "crawl"
            }
            for (let key in data) {
                form_data.append(key, data[key]);
            }
            // valid data to send to plugin.
            console.log("Sending to plugin backend ", data)
            fetch(API_URL + 'expertrec_login_response', {
                method: "POST",
                body: form_data
            })
                .then(response => {
                    console.debug(response)
                    window.location.hash = 'Dashboard';
                    // handleAuth will be called in App.js to set the user as authenticated
                    handleAuth();
                })
                .catch(error => console.error(error));

        } else if (data.service.includes("ECOM")) {
            // we should display a new input box to get writekey from client.
            setIsEcomSevice(true);
            setLoadingPage(false);
            setIsDisable(false);
        }
    }

    function ecomLogIn() {
        if (inputSecretKey.expertrecSecretKey) {
            setLoadingPage(true);
            setIsDisable(true);
            var secret_key = inputSecretKey.expertrecSecretKey
            console.debug("secret key ---->", secret_key)
            var org_id = inputApiKey.expertrecApiKey;
            var form_data = new FormData();
            let data = {
                site_id: org_id,
                ecom_id: org_id,
                cse_id: null,
                write_api_key: secret_key,
                expertrec_engine: "db"
            }
            for (let key in data) {
                form_data.append(key, data[key]);
            }
            // valid data to send to plugin.
            console.log("Sending to plugin backend ", data)
            fetch(API_URL + 'expertrec_login_response', {
                method: "POST",
                body: form_data,
            })
                .then(response => {
                    console.debug(response)
                    setLoadingPage(false);
                    window.location.hash = 'Dashboard';
                    // handleAuth will be called in App.js to set the user as authenticated
                    handleAuth();
                })
                .catch(error => console.error(error));
        } else {
            alert("Please enter the secret key")
        }
    }

    function safeJson(response) {
        console.log("response of safeJson" + response);
        const si = response.indexOf('{');
        if (si !== -1) {
            let junk = response.substring(0, si);
            console.log("junk response " + junk);
            response = response.substring(si);
        }
        return response;
    }

    function handleChangeExpertrecApi(value) {
        // if input field has value make the errorKey false
        setinputApiKey({
            expertrecApiKey: value,
            errorApiKey: value ? '' : 'API key cannot be empty',
        });

        if (value) {
            setIsDisable(false);
        }
    }

    function handleChangeSecretApi(value) {
        //if input field has value make the errorApiKey false
        setinputSecretKey({
            expertrecSecretKey: value,
            errorSecretKey: value ? '' : 'Secret key cannot be empty',
        });
        if (value) {
            setIsDisable(false);
        }
    }

    return (
        <div className="login-form">
            <form className="padding-top-30">
                <div className="exp-field auth-input">
                    <TextField
                        fullWidth
                        placeholder="Enter your ExpertRec API key"
                        id="existing_org_id"
                        onBlur={() => handleChangeExpertrecApi(inputApiKey.expertrecApiKey)}
                        onChange={(event) => handleChangeExpertrecApi(event.target.value)}
                        error={inputApiKey.errorApiKey}
                        value={inputApiKey.expertrecApiKey}
                        required
                        InputProps={{
                            endAdornment: <InputAdornment position="end">
                                <span className="input-required"> * </span>
                            </InputAdornment>,
                        }}
                    />

                    <FormHelperText error={true}>
                        {inputApiKey.errorApiKey}
                    </FormHelperText>
                </div>

                {isEcomSevice &&
                    <div className='padding-top-30'>
                        <div className="exp-field auth-input" id="ecomblock">
                            <TextField
                                fullWidth
                                placeholder="Enter your secret API key"
                                id="existing_secret_id"
                                onBlur={() => handleChangeSecretApi(inputSecretKey.expertrecSecretKey)}
                                onChange={(event) => handleChangeSecretApi(event.target.value)}
                                value={inputSecretKey.expertrecSecretKey}
                                error={inputSecretKey.errorSecretKey}
                                required
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">
                                        <span className="input-required"> * </span>
                                    </InputAdornment>,
                                }}
                            />
                            <FormHelperText error={true}>
                                {inputSecretKey.errorSecretKey}
                            </FormHelperText>
                        </div>
                    </div>
                }
            </form>
            <div className="exp-field margin-top-30 position-relative">
                {isEcomSevice ?
                    <ButtonWithSpinner variant="contained" color="warning" id="expertrec-logIn-ECOM" fullWidth disabled={(inputSecretKey.expertrecSecretKey && inputApiKey.expertrecApiKey && !isDisable) ? false : true} onClick={ecomLogIn} loadingPage={loadingPage} buttonText="Continue" />
                    :
                    <ButtonWithSpinner variant="contained" color="warning" id="expertrec-logIn-CSE" fullWidth disabled={(inputApiKey.expertrecApiKey && !isDisable) ? false : true} onClick={alreadyAccount} loadingPage={loadingPage} buttonText="Continue" />
                }
            </div>

        </div>
    );
}

export default LogIn;
