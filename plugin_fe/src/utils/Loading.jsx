import React from 'react'
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

const Loading = () => {
    return (
        <Box sx={{ padding: '25px' }}>
            <CircularProgress sx={{ color: 'orange', height: '75px !important', width: '75px !important' }} />
        </Box>
    )
}

export default Loading