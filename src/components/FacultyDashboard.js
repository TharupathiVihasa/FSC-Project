import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Table, TableBody, TableCell, TableHead, TableRow, Button } from '@mui/material';
import Header from './Header';

const mockExams = [
  { id: 1, subject: 'Math', stream: 'Science', hall: 'Hall A', date: '2025-09-01', time: '09:00', duration: '2h' },
  { id: 2, subject: 'Physics', stream: 'Science', hall: 'Hall B', date: '2025-09-03', time: '14:00', duration: '3h' },
];

function FacultyDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Faculty Dashboard" role="Faculty" />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6">Timetable View</Typography>
        <Table>
          <TableHead><TableRow><TableCell>Subject</TableCell><TableCell>Stream</TableCell><TableCell>Date</TableCell><TableCell>Hall</TableCell></TableRow></TableHead>
          <TableBody>
            {mockExams.map(exam => <TableRow key={exam.id}><TableCell>{exam.subject}</TableCell><TableCell>{exam.stream}</TableCell><TableCell>{exam.date}</TableCell><TableCell>{exam.hall}</TableCell></TableRow>)}
          </TableBody>
        </Table>
        <Button variant="contained" sx={{ mt: 2 }}>Generate Summary Report</Button>
      </Container>
    </>
  );
}

export default FacultyDashboard;