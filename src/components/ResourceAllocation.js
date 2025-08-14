import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, FormControl, InputLabel, Select, MenuItem, Button, List, ListItem, ListItemText } from '@mui/material';
import Header from './Header';

const mockHalls = ['Hall A', 'Hall B'];
const mockInvigilators = ['Prof. X', 'Prof. Y'];

function ResourceAllocation() {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Resource Allocation" role="Admin" />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6">Assign Halls and Invigilators</Typography>
        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel>Hall</InputLabel>
          <Select>
            {mockHalls.map(hall => <MenuItem key={hall} value={hall}>{hall} (Capacity: 100)</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel>Invigilator</InputLabel>
          <Select>
            {mockInvigilators.map(inv => <MenuItem key={inv} value={inv}>{inv}</MenuItem>)}
          </Select>
        </FormControl>
        <Button variant="contained" sx={{ mt: 2 }}>Assign</Button>
        <Typography variant="h6" sx={{ mt: 4 }}>Resource Usage Report</Typography>
        <List>
          <ListItem><ListItemText>Hall A: 80% utilized</ListItemText></ListItem>
        </List>
      </Container>
    </>
  );
}

export default ResourceAllocation;