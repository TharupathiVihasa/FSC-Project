import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Table, TableBody, TableCell, TableHead, TableRow, Button, Chip, IconButton } from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import Header from './Header';

const mockStudents = [
  { id: 'ST001', name: 'John Doe', stream: 'Science', subjects: ['Math', 'Physics'] },
];

function StudentManagement() {
  const [students] = useState(mockStudents);
  const navigate = useNavigate();

  return (
    <>
      <Header title="Student Management" role="Admin" />
      <Container sx={{ mt: 4 }}>
        <Table>
          <TableHead><TableRow><TableCell>ID</TableCell><TableCell>Name</TableCell><TableCell>Stream</TableCell><TableCell>Subjects</TableCell><TableCell>Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {students.map(student => (
              <TableRow key={student.id}>
                <TableCell>{student.id}</TableCell><TableCell>{student.name}</TableCell><TableCell>{student.stream}</TableCell>
                <TableCell>{student.subjects.map(sub => <Chip key={sub} label={sub} sx={{ m: 0.5 }} />)}</TableCell>
                <TableCell><IconButton><Edit /></IconButton><IconButton><Delete /></IconButton></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Button variant="contained" sx={{ mt: 2 }}>Import from FOSMIS</Button>
      </Container>
    </>
  );
}

export default StudentManagement;