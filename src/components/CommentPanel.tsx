// components/CommentPanel.tsx
'use client';
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Typography,
} from '@mui/material';
import api from '../lib/api';

export default function CommentPanel({ videoId }: { videoId: string }) {
  const [comment, setComment] = useState('');
  const [replyText, setReplyText] = useState('');
  const [parentId, setParentId] = useState('');
  const [delId, setDelId] = useState('');

  const postComment = async () => {
    try {
      await api.post(`/api/comment/${videoId}`, { text: comment });
      alert('Comment posted');
      setComment('');
    } catch (err) {
      console.error(err);
      alert('Failed to post comment');
    }
  };

  const postReply = async () => {
    try {
      if (!parentId) {
        alert('Provide parent commentId to reply');
        return;
      }
      await api.post(`/api/reply/${parentId}`, { text: replyText });
      alert('Reply posted');
      setReplyText('');
    } catch (err) {
      console.error(err);
      alert('Failed to reply');
    }
  };

  const deleteComment = async () => {
    try {
      if (!delId) {
        alert('Provide commentId to delete');
        return;
      }
      await api.delete(`/api/comment/${delId}`);
      alert('Comment deleted');
      setDelId('');
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant='h6'>Comments</Typography>
        <Stack spacing={2} mt={1}>
          <TextField
            label='Write a comment'
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            fullWidth
          />
          <Button variant='contained' onClick={postComment}>
            Post Comment
          </Button>

          <Typography variant='subtitle1'>Reply to a comment</Typography>
          <TextField
            label='Parent comment ID'
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
            fullWidth
          />
          <TextField
            label='Reply text'
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            fullWidth
          />
          <Button variant='outlined' onClick={postReply}>
            Post reply
          </Button>

          <Typography variant='subtitle1'>Delete a comment</Typography>
          <TextField
            label='Comment ID to delete'
            value={delId}
            onChange={(e) => setDelId(e.target.value)}
            fullWidth
          />
          <Button color='error' variant='contained' onClick={deleteComment}>
            Delete comment
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
