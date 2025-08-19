// components/EditVideoForm.tsx
'use client';
import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Typography,
} from '@mui/material';
import api from '../lib/api';
import { YouTubeVideo } from '@/lib/types';

export default function EditVideoForm({
  video,
  onUpdated,
}: {
  video: YouTubeVideo | null;
  onUpdated?: (v: YouTubeVideo) => void;
}) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const VIDEO_ID = 'gqPtfNgJ560';

  useEffect(() => {
    if (video?.snippet) {
      setTitle(video.snippet.title || '');
      setDesc(video.snippet.description || '');
    }
  }, [video]);

  const handleSave = async () => {
    try {
      const res = await api.put(`/api/video/${VIDEO_ID}`, {
        title,
        description: desc,
      });

      if (onUpdated) onUpdated(res.data as YouTubeVideo);
      alert('Video updated successfully');
    } catch (err) {
      console.error(err);
      alert('Failed to update video');
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant='h6' gutterBottom>
          Video Settings
        </Typography>
        <Stack spacing={2}>
          <TextField
            label='Title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />
          <TextField
            label='Description'
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            fullWidth
            multiline
            rows={4}
          />
          <Button variant='contained' onClick={handleSave}>
            Save changes
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
