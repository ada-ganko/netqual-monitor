import React from 'react';
import { Typography, Grid, Paper, Box } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// Sztuczne dane o opoznieniach (np. ping w ms)
const data = [
    { time: '10:00', ping: 12, uptime: 100 },
    { time: '10:05', ping: 15, uptime: 100 },
    { time: '10:10', ping: 45, uptime: 98 },
    { time: '10:15', ping: 18, uptime: 100 },
    { time: '10:20', ping: 14, uptime: 100 },
    { time: '10:25', ping: 11, uptime: 100 },
    { time: '10:30', ping: 19, uptime: 100 },
];

export default function DashboardPage() {
    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Dashboard Glowny
            </Typography>

            <Grid container spacing={3}>
                {/* Karta: Sredni Czas Odpowiedzi */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#e3f2fd' }}>
                        <Typography variant="h6" color="textSecondary">Sredni Ping</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#1976d2' }}>18 ms</Typography>
                    </Paper>
                </Grid>

                {/* Karta: Ogolny Uptime */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#f1f8e9' }}>
                        <Typography variant="h6" color="textSecondary">Uptime Systemu</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#388e3c' }}>99.9%</Typography>
                    </Paper>
                </Grid>

                {/* Karta: Aktywne Alerty */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#fff3e0' }}>
                        <Typography variant="h6" color="textSecondary">Aktywne Alerty</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#f57c00' }}>2</Typography>
                    </Paper>
                </Grid>

                {/* Wykres Opoznien (Latency) */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3, height: 400 }}>
                        <Typography variant="h6" sx={{ mb: 2 }}>Opoznienie Sieciowe (Latency) - Ostatnia godzina</Typography>
                        <ResponsiveContainer width="100%" height="90%">
                            <AreaChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="time" />
                                <YAxis unit="ms" />
                                <Tooltip />
                                <Area type="monotone" dataKey="ping" stroke="#1976d2" fill="#bbdefb" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}