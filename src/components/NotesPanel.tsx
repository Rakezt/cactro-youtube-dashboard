// components/NotesPanel.tsx
'use client';
import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  List,
  ListItem,
  Stack,
  Typography,
  Chip,
  Box,
} from '@mui/material';
import api from '../lib/api';

type Note = { _id: string; text: string; tags?: string[] };

export default function NotesPanel() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState('');
  const [q, setQ] = useState('');

  const load = async (query = '') => {
    try {
      const res = await api.get(
        `/api/notes${query ? `?q=${encodeURIComponent(query)}` : ''}`
      );
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    if (!text.trim()) return alert('Note required');
    try {
      const res = await api.post('/api/notes', { text });
      setNotes((s) => [res.data, ...s]);
      setText('');
    } catch (err) {
      console.error(err);
      alert('Failed to add note');
    }
  };

  const search = () => load(q);

  return (
    <Card>
      <CardContent>
        <Typography variant='h6'>Notes</Typography>
        <Stack spacing={1} mt={1}>
          <TextField
            label='New note'
            value={text}
            onChange={(e) => setText(e.target.value)}
            fullWidth
            multiline
            rows={3}
          />
          <Button onClick={add} variant='contained'>
            Add Note
          </Button>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <TextField
              size='small'
              label='Search notes'
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <Button variant='outlined' onClick={search}>
              Search
            </Button>
            <Button
              variant='text'
              onClick={() => {
                setQ('');
                load();
              }}
            >
              Clear
            </Button>
          </Box>

          <List>
            {notes.map((n) => (
              <ListItem key={n._id} sx={{ display: 'block' }}>
                <Typography variant='body2'>{n.text}</Typography>
                {n.tags && n.tags.length > 0 && (
                  <Box sx={{ mt: 1 }}>
                    {n.tags.map((t) => (
                      <Chip key={t} label={t} size='small' sx={{ mr: 0.5 }} />
                    ))}
                  </Box>
                )}
              </ListItem>
            ))}
            {notes.length === 0 && (
              <Typography variant='body2' color='text.secondary'>
                No notes yet.
              </Typography>
            )}
          </List>
        </Stack>
      </CardContent>
    </Card>
  );
}
