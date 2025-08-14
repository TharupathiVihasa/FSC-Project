import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import { Download } from '@mui/icons-material';
import Header from './Header';

function Reporting() {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Reports" role="Admin" />
      <Container sx={{ mt: 4 }}>
        <Button variant="contained"><Download /> Export PDF</Button>
        <Button variant="contained" sx={{ ml: 2 }}><Download /> Export Excel</Button>
        <Table sx={{ mt: 4 }}>
          <TableHead><TableRow><TableCell>Report Type</TableCell><TableCell>Details</TableCell></TableRow></TableHead>
          <TableBody><TableRow><TableCell>Full Timetable</TableCell><TableCell>By stream/subject/date</TableCell></TableRow></TableBody>
        </Table>
      </Container>
    </>
  );
}

export default Reporting;