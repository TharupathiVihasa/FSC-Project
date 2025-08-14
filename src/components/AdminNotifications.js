import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, TextField, Button } from '@mui/material';
import Header from './Header';

function AdminNotifications() {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Notifications" role="Admin" />
      <Container sx={{ mt: 4 }}>
        <TextField label="Announcement" multiline rows={4} fullWidth />
        <Button variant="contained" sx={{ mt: 2 }}>Send Email/SMS</Button>
      </Container>
    </>
  );
}

export default AdminNotifications;