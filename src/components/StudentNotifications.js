import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, List, ListItem, ListItemText } from '@mui/material';
import Header from './Header';

const mockNotifications = ['New timetable released', 'Exam venue changed for Math'];

function StudentNotifications() {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Notifications" role="Student" />
      <Container sx={{ mt: 4 }}>
        <List>
          {mockNotifications.map((notif, idx) => <ListItem key={idx}><ListItemText>{notif}</ListItemText></ListItem>)}
        </List>
      </Container>
    </>
  );
}

export default StudentNotifications;