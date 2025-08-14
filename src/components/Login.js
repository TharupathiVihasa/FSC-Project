import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, CardContent, Typography, TextField, Alert, Button } from '@mui/material';

function Login({ role, setCurrentUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  console.log('Login props:', { role, setCurrentUser });

  const handleLogin = () => {
    console.log('Login button clicked', { username, password, role });
    try {
      if (username && password) {
        setCurrentUser({ role, username });
        const targetRoute = `/${role.toLowerCase()}-dashboard`;
        console.log('Navigating to:', targetRoute);
        navigate(targetRoute);
      } else {
        setError('Invalid credentials');
        console.log('Login failed: Invalid credentials');
      }
    } catch (err) {
      console.error('Navigation error:', err);
      setError('An error occurred during login');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Card>
        <CardContent>
          <Typography variant="h5">{role} Login</Typography>
          <TextField
            label="Username/Student ID"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Button variant="contained" fullWidth onClick={handleLogin}>
            Login
          </Button>
          <Button variant="text" fullWidth>
            Forgot Password?
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
}

export default Login;