import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {
    Box, Drawer, AppBar, Toolbar, List, Typography,
    Divider, ListItem, ListItemButton, ListItemIcon, ListItemText,
    CssBaseline
} from '@mui/material';
import {
    Dashboard, Language, Dns, Email, Storage, BarChart, Map, SignalCellularAlt
} from '@mui/icons-material';

// Importujemy Twoje nowe strony
import DashboardPage from './pages/DashboardPage';
import DnsPage from './pages/DnsPage';
import HttpPage from './pages/HttpPage';

const drawerWidth = 260;

export default function App() {
    // Menu z dodanymi œcie¿kami (path)
    const menuItems = [
        { text: 'Dashboard Glowny', icon: <Dashboard />, path: '/' },
        { text: 'Monitoring HTTP/HTTPS', icon: <Language />, path: '/http' },
        { text: 'Status DNS', icon: <Dns />, path: '/dns' },
        { text: 'SNMP i Siec', icon: <SignalCellularAlt />, path: '/snmp' },
        { text: 'Mapa Topologii', icon: <Map />, path: '/topology' },
        { text: 'Raporty SLA/SLO', icon: <BarChart />, path: '/sla' },
    ];

    return (
        <Router>
            <Box sx={{ display: 'flex' }}>
                <CssBaseline />

                <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: '#1a237e' }}>
                    <Toolbar>
                        <Typography variant="h6" noWrap>
                            NetQual | Zespol 3: Interfejs
                        </Typography>
                    </Toolbar>
                </AppBar>

                <Drawer
                    variant="permanent"
                    sx={{
                        width: drawerWidth,
                        flexShrink: 0,
                        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
                    }}
                >
                    <Toolbar />
                    <Box sx={{ overflow: 'auto', mt: 2 }}>
                        <List>
                            {menuItems.map((item) => (
                                <ListItem key={item.text} disablePadding>
                                    {/* Link sprawia, ze klikniecie zmienia adres URL */}
                                    <ListItemButton component={Link} to={item.path}>
                                        <ListItemIcon sx={{ color: '#1a237e' }}>{item.icon}</ListItemIcon>
                                        <ListItemText primary={item.text} />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                </Drawer>

                <Box component="main" sx={{ flexGrow: 1, p: 3, bgcolor: '#f4f6f8', minHeight: '100vh' }}>
                    <Toolbar />

                    {/* Tu dzieje sie magia - zaleznie od adresu wyswietla sie inna strona */}
                    <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/dns" element={<DnsPage />} />
                        <Route path="/http" element={<HttpPage />} />
                        <Route path="*" element={<Typography variant="h5">Strona w budowie...</Typography>} />
                    </Routes>
                </Box>
            </Box>
        </Router>
    );
}