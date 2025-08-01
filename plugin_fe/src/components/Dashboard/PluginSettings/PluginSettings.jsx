import React, { useState, useEffect } from 'react';
import './PluginSettings.css';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Loading from '../../../utils/Loading';
import { useAPIKeyState } from '../../../context/APIKeyContext';
import { useExpertrecEngineState } from '../../../context/ExpertrecEngineContext';
import { useSiteUrl } from '../../../context/GetSiteUrlContext';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';

function PluginSettings(props) {
  console.log('PluginSettings component loaded');

  const [debugMode, setDebugMode] = useState();
  const [sentryMode, setSentryMode] = useState();
  const [initMode, setInitMode] = useState();
  const [aiUiMode, setAiUiMode] = useState();
  const [readonlyMode, setReadonlyMode] = useState();
  const [loggingMode, setLoggingMode] = useState();
  const [sentryLabel, setSentryLabel] = useState();
  const [initLabel, setInitLabel] = useState();
  const [aiUiLabel, setAiUiLabel] = useState();
  const [readonlyLabel, setReadonlyLabel] = useState();
  const [loggingLabel, setLoggingLabel] = useState();
  const [loading, setLoading] = useState(false);
  const [label, setLabel] = useState(false);

  // Edit mode states
  const [isEditingApiKey, setIsEditingApiKey] = useState(false);
  const [isEditingSecretKey, setIsEditingSecretKey] = useState(false);
  const [editApiKey, setEditApiKey] = useState('');
  const [editSecretKey, setEditSecretKey] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);

  const { apiKey, secretKey, updateApiKey, updateSecretKey } = useAPIKeyState();
  const expertrecEngine = useExpertrecEngineState();
  const siteUrl = useSiteUrl();
  const API_URL = siteUrl.apiUrl;

  // Initialize edit values when apiKey/secretKey change
  useEffect(() => {
    setEditApiKey(apiKey || '');
    setEditSecretKey(secretKey || '');
  }, [apiKey, secretKey]);

  useEffect(() => {
    fetch(API_URL + 'get_debug')
      .then(response => response.json())
      .then(data => {
        console.debug('Sucessfully fetched debug mode', data);
        setDebugMode(data);
        if (data) {
          setLabel('Debug Mode On');
        } else {
          setLabel('Debug Mode Off');
        }
      })
      .catch(error => console.error('Error while fetching debug mode', error));
  }, []);

  useEffect(() => {
    fetch(API_URL + 'get_readonly_mode')
      .then(response => response.json())
      .then(data => {
        console.debug('Successfully fetched readonly mode', data);
        setReadonlyMode(data);
        if (data) {
          setReadonlyLabel('Readonly Mode On');
        } else {
          setReadonlyLabel('Readonly Mode Off');
        }
      })
      .catch(error => console.error('Error while fetching readonly mode', error));
  }, []);

  useEffect(() => {
    fetch(API_URL + 'get_logging_enabled')
      .then(response => response.json())
      .then(data => {
        console.debug('Successfully fetched logging mode', data);
        setLoggingMode(data);
        if (data) {
          setLoggingLabel('Logging Mode On');
        } else {
          setLoggingLabel('Logging Mode Off');
        }
      })
      .catch(error => console.error('Error while fetching logging mode', error));
  }, []);

  useEffect(() => {
    fetch(API_URL + 'get_sentry')
      .then(response => response.json())
      .then(data => {
        console.debug('Successfully fetched sentry mode', data);
        setSentryMode(data);
        if (data) {
          setSentryLabel('Sentry Mode On');
        } else {          
          setSentryLabel('Sentry Mode Off');
        }
      })
      .catch(error => console.error('Error while fetching sentry mode', error));
  }, []);

  useEffect(() => {
    fetch(API_URL + 'get_init')
      .then(response => response.json())
      .then(data => {
        console.debug('Sucessfully fetched init mode', data);
        setInitMode(data)
        if (data) {
          setInitLabel('Init Mode On');
        } else {
          setInitLabel('Init Mode Off');
        }
      })
      .catch(error => console.error('Error while fetching init mode', error));
  }, []);

  useEffect(() => {
    fetch(API_URL + 'get_ai_ui')
      .then(response => response.json())
      .then(data => {
        console.debug('Successfully fetched AI UI mode', data);
        setAiUiMode(data);
        if (data) {
          setAiUiLabel('AI Compatible UI On');
        } else {
          setAiUiLabel('AI Compatible UI Off');
        }
      })
      .catch(error => console.error('Error while fetching AI UI mode', error));
  }, []);

  // Edit functions for API Key and Secret Key
  const handleEditApiKey = () => {
    setIsEditingApiKey(true);
    setEditApiKey(apiKey || '');
  };

  const handleEditSecretKey = () => {
    setIsEditingSecretKey(true);
    setEditSecretKey(secretKey || '');
  };

  const handleCancelApiKey = () => {
    setIsEditingApiKey(false);
    setEditApiKey(apiKey || '');
  };

  const handleCancelSecretKey = () => {
    setIsEditingSecretKey(false);
    setEditSecretKey(secretKey || '');
  };

  const handleSaveApiKey = async () => {
    if (editApiKey.trim() === '') {
      alert('API Key cannot be empty');
      return;
    }
    
    setUpdateLoading(true);
    try {
      const response = await fetch(API_URL + 'expertrec_update_options', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          site_id: editApiKey
        })
      });
      
      if (response.ok) {
        setIsEditingApiKey(false);
        // Update the context state with the new API key
        updateApiKey(editApiKey);
      } else {
        alert('Failed to update API Key');
      }
    } catch (error) {
      console.error('Error updating API Key:', error);
      alert('Error updating API Key');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleSaveSecretKey = async () => {
    if (editSecretKey.trim() === '') {
      alert('Secret Key cannot be empty');
      return;
    }
    
    setUpdateLoading(true);
    try {
      const response = await fetch(API_URL + 'expertrec_update_options', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          write_api_key: editSecretKey
        })
      });
      
      if (response.ok) {
        setIsEditingSecretKey(false);
        // Update the context state with the new secret key
        updateSecretKey(editSecretKey);
      } else {
        alert('Failed to update Secret Key');
      }
    } catch (error) {
      console.error('Error updating Secret Key:', error);
      alert('Error updating Secret Key');
    } finally {
      setUpdateLoading(false);
    }
  };

  function handleCheckboxChange(event) {
    console.log("event", event)
    setDebugMode(event);
    handleChangeDebugMode(event);
  }

  function handleChangeDebugMode(isDebugMode) {
    setLoading(true);
    if (isDebugMode) {
      fetch(API_URL + 'set_debug')
        .then(response => response.json())
        .then(data => {
          console.debug('Sucessfully set debug mode', data);
          setDebugMode(data);
          setLabel('Debug Mode On');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while setting debug mode', error));
    } else {
      fetch(API_URL + 'reset_debug')
        .then(response => response.json())
        .then(data => {
          console.debug('Sucessfully unset debug mode', data);
          setDebugMode(data);
          setLabel('Debug Mode Off');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while unsetting debug mode', error));
    }
  }

  function handleInitCheckboxChange(event){
    console.log("event", event)
    setInitMode(event)
    handleChangeInitMode(event);
  }

  function handleAiUiCheckboxChange(event){
    console.log("event", event)
    setAiUiMode(event)
    handleChangeAiUiMode(event);
  }

  function handleReadonlyCheckboxChange(event){
    console.log("event", event)
    setReadonlyMode(event)
    handleChangeReadonlyMode(event);
  }

  function handleLoggingCheckboxChange(event){
    console.log("event", event)
    setLoggingMode(event)
    handleChangeLoggingMode(event);
  }

  function handleChangeInitMode(isInitMode){
    setLoading(true);
    if (isInitMode) {
      fetch(API_URL + 'set_init')
        .then(response => response.json())
        .then(data => {
          console.debug('Sucessfully set init mode', data);
          setInitMode(data);
          setInitLabel('Init Mode On');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while setting init mode', error));
    } else {
      fetch(API_URL + 'reset_init')
        .then(response => response.json())
        .then(data => {
          console.debug('Sucessfully unset init mode', data);
          setInitMode(data);
          setInitLabel('Init Mode Off');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while unsetting init mode', error));
    }
  }

  function handleChangeAiUiMode(isAiUiMode){
    setLoading(true);
    if (isAiUiMode) {
      fetch(API_URL + 'set_ai_ui')
        .then(response => response.json())
        .then(data => {
          console.debug('Successfully set AI UI mode', data);
          setAiUiMode(data);
          setAiUiLabel('AI Compatible UI On');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while setting AI UI mode', error));
    } else {
      fetch(API_URL + 'reset_ai_ui')
        .then(response => response.json())
        .then(data => {
          console.debug('Successfully unset AI UI mode', data);
          setAiUiMode(data);
          setAiUiLabel('AI Compatible UI Off');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while unsetting AI UI mode', error));
    }
  }

  function handleChangeReadonlyMode(isReadonlyMode){
    setLoading(true);
    if (isReadonlyMode) {
      fetch(API_URL + 'set_readonly_mode')
        .then(response => response.json())
        .then(data => {
          console.debug('Successfully set readonly mode', data);
          setReadonlyMode(data);
          setReadonlyLabel('Readonly Mode On');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while setting readonly mode', error));
    } else {
      fetch(API_URL + 'reset_readonly_mode')
        .then(response => response.json())
        .then(data => {
          console.debug('Successfully unset readonly mode', data);
          setReadonlyMode(data);
          setReadonlyLabel('Readonly Mode Off');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while unsetting readonly mode', error));
    }
  }

  function handleChangeLoggingMode(isLoggingMode){
    setLoading(true);
    if (isLoggingMode) {
      fetch(API_URL + 'set_logging_enabled')
        .then(response => response.json())
        .then(data => {
          console.debug('Successfully set logging mode', data);
          setLoggingMode(data);
          setLoggingLabel('Logging Mode On');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while setting logging mode', error));
    } else {
      fetch(API_URL + 'reset_logging_enabled')
        .then(response => response.json())
        .then(data => {
          console.debug('Successfully unset logging mode', data);
          setLoggingMode(data);
          setLoggingLabel('Logging Mode Off');
          setLoading(false);
        }
        )
        .catch(error => console.error('Error while unsetting logging mode', error));
    }
  }

  function handleSentryCheckboxChange(isChecked) {
    console.log("sentry toogle button event", isChecked)
    setLoading(true);
    if (isChecked) {
      trunOnSentryMode();
      setSentryMode(true);
    } else {
      turnOffSentryMode();
      setSentryMode(false);
    }
  }

  function trunOnSentryMode() {
    fetch(API_URL + 'set_sentry')
      .then(response => response.json())
      .then(data => {
        console.debug('Sucessfully set sentry mode', data);
        setLoading(false);
        setSentryLabel('Sentry Mode On');
      }
      )
      .catch(error => console.error('Error while setting sentry mode', error));
  }

  function turnOffSentryMode() {
    fetch(API_URL + 'reset_sentry')
      .then(response => response.json())
      .then(data => {
        console.debug('Sucessfully unset sentry mode', data);
        setLoading(false);
        setSentryLabel('Sentry Mode Off');
      }
      )
      .catch(error => console.error('Error while unsetting sentry mode', error));
  }

  if (debugMode === undefined || sentryMode === undefined || initMode === undefined || aiUiMode === undefined || readonlyMode === undefined || loggingMode === undefined) {
    return (
      <div className='show-loading-center' >
        <Loading />
      </div>
    );
  }

  return (
    <div className='plugin_settings' >
      <div className='plugin_settings_key'>
        <label htmlFor="api_key">API Key</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isEditingApiKey ? (
            <>
              <input 
                type="text" 
                id="api_key" 
                value={editApiKey} 
                onChange={(e) => setEditApiKey(e.target.value)}
                style={{ flex: 1 }}
              />
              <IconButton 
                size="small" 
                onClick={handleSaveApiKey}
                disabled={updateLoading}
                style={{ color: 'green' }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton 
                size="small" 
                onClick={handleCancelApiKey}
                disabled={updateLoading}
                style={{ color: 'red' }}
              >
                <CloseIcon />
              </IconButton>
            </>
          ) : (
            <>
              <input type="text" id="api_key" value={apiKey} readOnly style={{ flex: 1 }} />
              <IconButton 
                size="small" 
                onClick={handleEditApiKey}
                style={{ color: '#1976d2' }}
              >
                <EditIcon />
              </IconButton>
            </>
          )}
        </div>
      </div>
      {expertrecEngine === 'db' &&
        <div className='plugin_settings_key'>
          <label htmlFor="secret_key">Secret Key</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isEditingSecretKey ? (
              <>
                <input 
                  type="text" 
                  id="secret_key" 
                  value={editSecretKey} 
                  onChange={(e) => setEditSecretKey(e.target.value)}
                  style={{ flex: 1 }}
                />
                <IconButton 
                  size="small" 
                  onClick={handleSaveSecretKey}
                  disabled={updateLoading}
                  style={{ color: 'green' }}
                >
                  <CheckIcon />
                </IconButton>
                <IconButton 
                  size="small" 
                  onClick={handleCancelSecretKey}
                  disabled={updateLoading}
                  style={{ color: 'red' }}
                >
                  <CloseIcon />
                </IconButton>
              </>
            ) : (
              <>
                <input type="text" id="secret_key" value={secretKey} readOnly style={{ flex: 1 }} />
                <IconButton 
                  size="small" 
                  onClick={handleEditSecretKey}
                  style={{ color: '#1976d2' }}
                >
                  <EditIcon />
                </IconButton>
              </>
            )}
          </div>
        </div>
      }
      <div className='left-align-Control-switches'>
        <div className='mode-toggles-grid'>
          <div className='mode-toggle-item'>
            <FormControlLabel control={<Switch />} label={label} checked={debugMode} onChange={(event) => handleCheckboxChange(event.target.checked)} />
          </div>
          <div className='mode-toggle-item'>
            <FormControlLabel control={<Switch />} label={sentryLabel} checked={sentryMode} onChange={(event) => handleSentryCheckboxChange(event.target.checked)} />
          </div>
          <div className='mode-toggle-item'>
            <FormControlLabel control={<Switch />} label={initLabel} checked={initMode} onChange={(event) => handleInitCheckboxChange(event.target.checked)}/>
          </div>
          <div className='mode-toggle-item'>
            <FormControlLabel control={<Switch />} label={aiUiLabel} checked={aiUiMode} onChange={(event) => handleAiUiCheckboxChange(event.target.checked)}/>
          </div>
          <div className='mode-toggle-item'>
            <FormControlLabel control={<Switch />} label={readonlyLabel} checked={readonlyMode} onChange={(event) => handleReadonlyCheckboxChange(event.target.checked)}/>
          </div>
          <div className='mode-toggle-item'>
            <FormControlLabel control={<Switch />} label={loggingLabel} checked={loggingMode} onChange={(event) => handleLoggingCheckboxChange(event.target.checked)}/>
          </div>
        </div>
      </div>
      {(loading || updateLoading) && <Loading />}
    </div>
  )
}

export default PluginSettings;
