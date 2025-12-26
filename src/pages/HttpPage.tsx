import React from 'react';
import { Typography, Paper } from '@mui/material';

const DnsPage = () => {
    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h5">Monitoring HTTP</Typography>
            <Typography>Status rekordow i czasow odpowiedzi HTTP.</Typography>
        </Paper>
    );
};

export default DnsPage;