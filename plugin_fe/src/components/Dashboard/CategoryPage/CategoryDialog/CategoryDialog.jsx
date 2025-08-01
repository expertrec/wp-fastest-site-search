import { useEffect, useState } from "react";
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
import { Link } from 'react-router-dom';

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

export default function CategoryDialog(props) {
    const [open, setOpen] = useState(true);
   
    useEffect(() => {
        if (props.handleDialogOpen) {
            setOpen(true);
        } else {
            setOpen(false);
        }
    }, [props.handleDialogOpen]);

    const handleClose = () => {
        setOpen(false);
        props.handleDialogClose()
    };

    return (
        <div>
            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={open}
            >
                <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}
                sx={{width:400}}
                >
                    Information
                </BootstrapDialogTitle>
                <DialogContent dividers>
                    <Typography gutterBottom>
                        To enable this feature
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Link to="https://cloudinfra.freshdesk.com/support/tickets/new" target="_blank" rel="noopener" style={{ marginRight: 10 }}>
                        <Button autoFocus variant="contained" color="success" id='category-yes'>
                            Support
                        </Button>
                    </Link>
                    <Button variant="outlined" color="error" onClick={handleClose} id='category-no'>
                        Close
                    </Button>
                </DialogActions>
            </BootstrapDialog>
        </div>
    );
}