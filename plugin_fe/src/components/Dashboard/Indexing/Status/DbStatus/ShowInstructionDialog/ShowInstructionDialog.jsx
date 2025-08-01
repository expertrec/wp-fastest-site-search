import { useEffect, useState } from "react";
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { FcInfo } from "react-icons/fc";
import { DialogContentText } from "@mui/material";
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
        <DialogTitle sx={{ m: 0, p: 1 }} {...other}>
            {children}
        </DialogTitle>
    );
}

BootstrapDialogTitle.propTypes = {
    children: PropTypes.node,
    onClose: PropTypes.func.isRequired,
};

export default function ShowInstructionDialog(props) {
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
                sx={{width:400,display:'flex',alignItems:'center',padding:'16px 12px !important'}}
                >
                 <FcInfo style={{marginRight:'5px',fontSize:'30px'}}/> Information
                </BootstrapDialogTitle>
                <DialogContent>
                    <DialogContentText>
                    Refresh your site to verify our search integration   
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button variant="outlined" color="success" onClick={handleClose} id='show-instruction'>
                        Got it
                    </Button>
                </DialogActions>
            </BootstrapDialog>
        </div>
    );
}
