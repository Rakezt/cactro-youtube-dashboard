'use client';
import React from 'react';
import { Card, CardContent, Typography, Box, Grid } from '@mui/material';
import { YouTubeVideo } from '@/lib/types';

export default function VideoPanel({ video }: { video: YouTubeVideo | null }) {
  if (!video) {
    return (
      <Card>
        <CardContent>
          <Typography>Loading video...</Typography>
        </CardContent>
      </Card>
    );
  }

  const { snippet, statistics } = video;
  const thumbnail = snippet?.thumbnails?.high?.url;

  return (
    <Card>
      <CardContent>
        <Grid container spacing={2}>
          <Box
            sx={{
              width: { xs: '100%', md: '58%' },
              display: 'inline-block',
              verticalAlign: 'top',
              pr: { md: 2 },
            }}
          >
            <Box
              sx={{
                height: 200,
                backgroundImage: `url(${thumbnail})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: 1,
                boxShadow: 1,
              }}
            />
          </Box>

          <Box
            sx={{
              width: { xs: '100%', md: '58%' },
              display: 'inline-block',
              verticalAlign: 'top',
              pr: { md: 2 },
            }}
          >
            <Typography variant='h6' gutterBottom>
              {snippet.title}
            </Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
              {snippet.description || 'No description'}
            </Typography>

            <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
              <Typography variant='subtitle2'>
                Views: {statistics?.viewCount || 0}
              </Typography>
              {/* Add more stats if you like */}
            </Box>
          </Box>
        </Grid>
      </CardContent>
    </Card>
  );
}
