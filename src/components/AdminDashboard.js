import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Grid, Card, CardContent, Typography, Button, List, ListItem, ListItemText } from '@mui/material';
import Header from './Header';

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Admin Dashboard" role="Admin" />
      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={4}><Card><CardContent><Typography>Exams: 10</Typography></CardContent></Card></Grid>
          <Grid item xs={4}><Card><CardContent><Typography>Students: 200</Typography></CardContent></Card></Grid>
          <Grid item xs={4}><Card><CardContent><Typography>Halls: 5</Typography></CardContent></Card></Grid>
        </Grid>
        <Typography variant="h6" sx={{ mt: 4 }}>Notifications</Typography>
        <List>
          <ListItem><ListItemText>Pending conflict in Math exam</ListItemText></ListItem>
        </List>
        <Button variant="contained" onClick={() => navigate('/admin-scheduling')}>Manage Scheduling</Button>
        <Button variant="contained" sx={{ ml: 2 }} onClick={() => navigate('/admin-resources')}>Resource Allocation</Button>
      </Container>
    </>
  );
}

export default AdminDashboard;