import React from 'react';
import {
    Typography, Paper, Box, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Chip
} from '@mui/material';

// Przykladowe dane z monitoringu DNS
const dnsData = [
    { id: 1, server: 'Google DNS (8.8.8.8)', record: 'A', domain: 'google.com', status: 'OK', time: '14ms' },
    { id: 2, server: 'Cloudflare (1.1.1.1)', record: 'A', domain: 'facebook.com', status: 'OK', time: '8ms' },
    { id: 3, server: 'Local DNS (192.168.1.1)', record: 'MX', domain: 'poczta.pl', status: 'Error', time: '-' },
    { id: 4, server: 'OpenDNS (208.67.222.222)', record: 'AAAA', domain: 'ipv6.com', status: 'OK', time: '22ms' },
    { id: 5, server: 'Google DNS (8.8.4.4)', record: 'CNAME', domain: 'shop.pl', status: 'Warning', time: '120ms' },
];

export default function DnsPage() {
    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Monitoring DNS
            </Typography>

            <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#1a237e' }}>
                        <TableRow>
                            <TableCell sx={{ color: '#fff' }}>Serwer DNS</TableCell>
                            <TableCell sx={{ color: '#fff' }}>Typ</TableCell>
                            <TableCell sx={{ color: '#fff' }}>Domena</TableCell>
                            <TableCell sx={{ color: '#fff' }}>Status</TableCell>
                            <TableCell sx={{ color: '#fff' }}>Czas odpowiedzi</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {dnsData.map((row) => (
                            <TableRow key={row.id} hover>
                                <TableCell>{row.server}</TableCell>
                                <TableCell>{row.record}</TableCell>
                                <TableCell>{row.domain}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.status}
                                        color={row.status === 'OK' ? 'success' : row.status === 'Warning' ? 'warning' : 'error'}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>{row.time}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box sx={{ mt: 3, p: 2, bgcolor: '#fffde7', borderLeft: '5px solid #fbc02d' }}>
                <Typography variant="body2" color="textSecondary">
                    INFO: Dane odswiezane automatycznie co 60 sekund. Serwer lokalny wykazuje bledy w rozwiazywaniu rekordow MX.
                </Typography>
            </Box>
        </Box>
    );
}