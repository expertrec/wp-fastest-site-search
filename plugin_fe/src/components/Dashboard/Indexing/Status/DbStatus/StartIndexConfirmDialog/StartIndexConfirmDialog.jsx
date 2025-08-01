import React, { useState, useImperativeHandle, forwardRef } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

const StartIndexConfirmDialog = forwardRef((props, ref) => {
    const [open, setOpen] = useState(false);

    const startIndex = () => {
        props.onChange(true, 'Start Indexing');
        setOpen(false);
    };

    const handleClose = () => {
        props.onChange(false, 'Cancel Indexing');
        setOpen(false);
    };

    useImperativeHandle(ref, () => ({
        updateValue: (newValue) => {
            setOpen(newValue);
        }
    }));

    return (
        <div>
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    Confirm
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        Are you sure want to <b>{props.buttonState}</b> the indexing process?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button variant="contained" color="success" autoFocus onClick={startIndex} id='start-index-yes'>
                        Yes
                    </Button>
                    <Button variant="outlined" color="error" onClick={handleClose} id='start-index-no'>No</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
});

export default StartIndexConfirmDialog;