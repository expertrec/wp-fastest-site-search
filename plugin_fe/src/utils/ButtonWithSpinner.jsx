import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import { Button } from '@mui/material';

const ButtonWithSpinner = ({ variant, color, id, fullWidth, disabled, onClick, loadingPage, buttonText, startIcon, marginTop }) => {

    variant = variant || '';
    color = color || '';
    id = id || '';
    fullWidth = fullWidth === undefined ? false : fullWidth;
    disabled = disabled === undefined ? false : disabled;
    onClick = onClick || (() => { });
    loadingPage = loadingPage === undefined ? false : loadingPage;
    startIcon = startIcon || '';
    marginTop = marginTop || '0px';
    startIcon = startIcon || '';

    return (
        <div style={{ position: 'relative', marginTop: marginTop }}>
            <Button variant={variant} color={color} id={id} fullWidth={fullWidth}
                startIcon={startIcon} disabled={disabled} onClick={onClick}>{buttonText}</Button>
            {
                loadingPage &&
                <CircularProgress
                    size={25}
                    sx={{
                        color: 'orange',
                        position: 'absolute',
                        inset: 0,
                        margin: 'auto',
                        right: 0,
                    }}
                />
            }
        </div>
    )
}

export default ButtonWithSpinner
