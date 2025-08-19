// app/layout.tsx
'use client';
import React from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { Box } from '@mui/system';

const theme = createTheme({
  palette: { mode: 'light', primary: { main: '#ff0000' } },
  typography: { fontFamily: 'Roboto, Arial, sans-serif' },
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <head />
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Box sx={{ minHeight: '100vh', bgcolor: '#f6f8fa' }}>{children}</Box>
        </ThemeProvider>
      </body>
    </html>
  );
}
