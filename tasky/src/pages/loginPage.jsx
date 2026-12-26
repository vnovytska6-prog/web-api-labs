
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
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const from = location.state?.from?.pathname || '/tasks';

  const handleLogin = async () => {
    if (!userName.trim() || !password) {
      setError('Please enter your username and password.');
      return;
    }

    try {
      setError('');
      setLoading(true);

      const success = await context.authenticate(
        userName,
        password
      );

      if (!success) {
        setError('Incorrect username or password.');
      }
    } catch (err) {
      console.error('Login error:', err);

      // Display the actual API error message
      setError(
        err.message || 'Unable to log in. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (context.isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return (
    <Container
      maxWidth="xs"
      sx={{ mt: 4, textAlign: 'center' }}
    >
      <Stack spacing={2}>
        <Typography variant="h4">
          Login page
        </Typography>

        <Typography>
          You must log in to view the protected pages.
        </Typography>

        {error && (
          <Alert severity="error">
            {error}
          </Alert>
        )}

        <TextField
          label="User name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          disabled={loading}
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !loading) {
              handleLogin();
            }
          }}
          disabled={loading}
        />

        <Button
          variant="contained"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Log in'}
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
