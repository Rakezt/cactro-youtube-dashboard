'use client';
import React, { useEffect, useState } from 'react';
import { Container, Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import Topbar from '../components/Topbar';
import VideoPanel from '../components/VideoPanel';
import EditVideoForm from '../components/EditVideoForm';
import CommentPanel from '../components/CommentPanel';
import NotesPanel from '../components/NotesPanel';
import api from '../lib/api';
import { YouTubeVideo } from '@/lib/types';

const VIDEO_ID = 'gqPtfNgJ560';

export default function Page() {
  const [video, setVideo] = useState<YouTubeVideo | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/api/video/${VIDEO_ID}`);
        setVideo(res.data as YouTubeVideo);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <>
      <Topbar />
      <Container maxWidth='lg' sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          <Box
            sx={{
              width: { xs: '100%', md: '58%' },
              display: 'inline-block',
              verticalAlign: 'top',
              pr: { md: 2 },
            }}
          >
            <VideoPanel video={video} />
            <Box sx={{ mt: 2 }}>
              <CommentPanel videoId={VIDEO_ID} />
            </Box>
          </Box>

          {/* right column: edit + notes */}
          <Box
            sx={{
              width: { xs: '100%', md: '58%' },
              display: 'inline-block',
              verticalAlign: 'top',
              pr: { md: 2 },
            }}
          >
            <EditVideoForm video={video} onUpdated={(v) => setVideo(v)} />
            <Box sx={{ mt: 2 }}>
              <NotesPanel />
            </Box>
          </Box>
        </Grid>
      </Container>
    </>
  );
}
