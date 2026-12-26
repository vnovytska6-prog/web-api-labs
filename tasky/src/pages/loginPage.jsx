import { useContext, useState } from 'react';
import { Navigate, useLocation, Link } from 'react-router';
import { AuthContext } from '../contexts/authContext';
import {
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  Alert
} from '@mui/material';

const LoginPage = () => {
  const context = useContext(AuthContext);

  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const location = useLocation();
  const from = location.state?.from?.pathname || '/tasks';

  const handleLogin = async () => {
    try {
      setError('');

      const success = await context.authenticate(
        userName,
        password
      );

      if (!success) {
        setError('Incorrect username or password.');
      }
    } catch (err) {
      console.error(err);
      setError('Unable to log in. Please try again.');
    }
  };

  if (context.isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: 'center' }}>
      <Stack spacing={2}>
        <Typography variant="h4">
          Login page
        </Typography>

        <Typography>
          You must log in to view the protected pages.
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          label="User name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleLogin();
          }}
        />

        <Button
          variant="contained"
          onClick={handleLogin}
        >
          Log in
        </Button>

        <Typography>
          Not Registered?{' '}
          <Link to="/signup">Sign Up!</Link>
        </Typography>
      </Stack>
    </Container>
  );
};

export default LoginPage;