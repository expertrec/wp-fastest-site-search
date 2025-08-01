import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
}));

function BootstrapDialogTitle(props) {
    const { children, onClose, ...other } = props;

    return (
        <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
            {children}
            {onClose ? (
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500],
                    }}
                >
                    <CloseIcon />
                </IconButton>
            ) : null}
        </DialogTitle>
    );
}

BootstrapDialogTitle.propTypes = {
    children: PropTypes.node,
    onClose: PropTypes.func.isRequired,
};

export default function DialogField(props) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (props.handleClickOpen) {
            setOpen(true);
        }
        else {
            setOpen(false);
        }
    }, [props.handleClickOpen]);

    const gotoIndexing = () => {
        const newState = 'Dashboard';
        props.handleMenuListState(newState);
        props.onChange(false);
        setOpen(false);
    };

    const handleClose = () => {
        setOpen(false);
        props.onChange(false)
    };

    return (
        <div>
            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={open}
            >
                <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
                    {props.title}
                </BootstrapDialogTitle>
                <DialogContent dividers>
                    <Typography gutterBottom>
                        Selected fields have been successfully updated.
                    </Typography>
                    <Typography gutterBottom>
                        Now, you need to initiate the indexing process from the Dashboard page to include the selected fields. Would you like to initiate it now?
                    </Typography>
                    <Typography gutterBottom>
                        Please click 'Yes' to proceed. If you prefer to do it later, click 'No'.
                    </Typography>
                    {/* <Typography gutterBottom>
                        Click Yes will take the user to Dashboard page.
                    </Typography> */}
                </DialogContent>
                <DialogActions>
                    <Button autoFocus variant="contained" color="success" onClick={gotoIndexing} id='field-yes'>
                        Yes
                    </Button>
                    <Button variant="outlined" color="error" onClick={handleClose} id='field-no'>
                        No
                    </Button>
                </DialogActions>
            </BootstrapDialog>
        </div>
    );
}
