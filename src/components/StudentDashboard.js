import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Table, TableBody, TableCell, TableHead, TableRow, Button, Box } from '@mui/material';
import { Download, Print } from '@mui/icons-material';
import Header from './Header';

const mockExams = [
  { id: 1, subject: 'Math', stream: 'Science', hall: 'Hall A', date: '2025-09-01', time: '09:00', duration: '2h' },
  { id: 2, subject: 'Physics', stream: 'Science', hall: 'Hall B', date: '2025-09-03', time: '14:00', duration: '3h' },
];

function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Student Dashboard" role="Student" />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6">Your Timetable</Typography>
        <Table>
          <TableHead><TableRow><TableCell>Subject</TableCell><TableCell>Date</TableCell><TableCell>Time</TableCell><TableCell>Hall</TableCell></TableRow></TableHead>
          <TableBody>
            {mockExams.map(exam => (
              <TableRow key={exam.id} sx={{ backgroundColor: exam.date === '2025-09-01' ? 'lightblue' : 'inherit' }}>
                <TableCell>{exam.subject}</TableCell><TableCell>{exam.date}</TableCell><TableCell>{exam.time}</TableCell><TableCell>{exam.hall}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Box sx={{ mt: 2 }}>Countdown to next exam: 20 days</Box>
        <Button variant="contained" sx={{ mt: 2 }}><Download /> Download PDF</Button>
        <Button variant="contained" sx={{ ml: 2 }}><Print /> Print</Button>
      </Container>
    </>
  );
}

export default StudentDashboard;