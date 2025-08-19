// components/Topbar.tsx
'use client';
import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import YouTubeIcon from '@mui/icons-material/YouTube';

export default function Topbar() {
  return (
    <AppBar position='static' color='default' elevation={1}>
      <Toolbar>
        <IconButton edge='start'>
          <MenuIcon />
        </IconButton>
        <YouTubeIcon sx={{ color: '#ff0000', mr: 1 }} />
        <Typography variant='h6' sx={{ flexGrow: 1 }}>
          YouTube Dashboard — Manage video
        </Typography>
        <Box>
          <Typography variant='body2'>Signed in as you</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
