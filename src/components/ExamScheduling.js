import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Grid, TextField, Button, Table, TableBody, TableCell, TableHead, TableRow, Select, MenuItem, FormControl, InputLabel, Alert, IconButton } from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import Header from './Header';

const mockExams = [
  { id: 1, subject: 'Math', stream: 'Science', hall: 'Hall A', date: '2025-09-01', time: '09:00', duration: '2h' },
  { id: 2, subject: 'Physics', stream: 'Science', hall: 'Hall B', date: '2025-09-03', time: '14:00', duration: '3h' },
];
const mockHalls = ['Hall A', 'Hall B'];

function ExamScheduling() {
  const [exams, setExams] = useState(mockExams);
  const [newExam, setNewExam] = useState({ subject: '', stream: '', hall: '', date: '', time: '', duration: '' });
  const navigate = useNavigate();

  const addExam = () => {
    setExams([...exams, { id: exams.length + 1, ...newExam }]);
    setNewExam({ subject: '', stream: '', hall: '', date: '', time: '', duration: '' });
  };

  const deleteExam = (id) => {
    setExams(exams.filter(exam => exam.id !== id));
  };

  return (
    <>
      <Header title="Exam Scheduling" role="Admin" />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6">Add/Edit Exam</Typography>
        <Grid container spacing={2}>
          <Grid item xs={6}><TextField label="Subject" fullWidth value={newExam.subject} onChange={(e) => setNewExam({ ...newExam, subject: e.target.value })} /></Grid>
          <Grid item xs={6}><TextField label="Stream" fullWidth value={newExam.stream} onChange={(e) => setNewExam({ ...newExam, stream: e.target.value })} /></Grid>
          <Grid item xs={6}>
            <FormControl fullWidth>
              <InputLabel>Hall</InputLabel>
              <Select value={newExam.hall} onChange={(e) => setNewExam({ ...newExam, hall: e.target.value })}>
                {mockHalls.map(hall => <MenuItem key={hall} value={hall}>{hall}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6}><TextField label="Date" type="date" fullWidth value={newExam.date} onChange={(e) => setNewExam({ ...newExam, date: e.target.value })} /></Grid>
          <Grid item xs={6}><TextField label="Time" type="time" fullWidth value={newExam.time} onChange={(e) => setNewExam({ ...newExam, time: e.target.value })} /></Grid>
          <Grid item xs={6}><TextField label="Duration" fullWidth value={newExam.duration} onChange={(e) => setNewExam({ ...newExam, duration: e.target.value })} /></Grid>
        </Grid>
        <Button variant="contained" sx={{ mt: 2 }} onClick={addExam}><Add /> Add Exam</Button>
        <Typography variant="h6" sx={{ mt: 4 }}>Exam List</Typography>
        <Table>
          <TableHead><TableRow><TableCell>Subject</TableCell><TableCell>Stream</TableCell><TableCell>Hall</TableCell><TableCell>Date</TableCell><TableCell>Time</TableCell><TableCell>Duration</TableCell><TableCell>Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {exams.map(exam => (
              <TableRow key={exam.id}>
                <TableCell>{exam.subject}</TableCell><TableCell>{exam.stream}</TableCell><TableCell>{exam.hall}</TableCell><TableCell>{exam.date}</TableCell><TableCell>{exam.time}</TableCell><TableCell>{exam.duration}</TableCell>
                <TableCell>
                  <IconButton><Edit /></IconButton>
                  <IconButton onClick={() => deleteExam(exam.id)}><Delete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Alert severity="warning" sx={{ mt: 2 }}>No conflicts detected</Alert>
      </Container>
    </>
  );
}

export default ExamScheduling;