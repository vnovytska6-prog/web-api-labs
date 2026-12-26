
import { useContext, useState } from 'react';
import { Navigate } from 'react-router';
import { AuthContext } from '../contexts/authContext';
import {
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  Alert
} from '@mui/material';

const SignUpPage = () => {
  const context = useContext(AuthContext);

  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState('');

  const register = async () => {
    setError('');

    const passwordRegEx =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!userName.trim()) {
      setError('Please enter a username.');
      return;
    }

    if (!passwordRegEx.test(password)) {
      setError(
        'Password must be at least 8 characters and contain uppercase, lowercase, a number and a special character.'
      );
      return;
    }

    if (password !== passwordAgain) {
      setError('Passwords do not match.');
      return;
    }

    try {
      const result = await context.register(userName, password);

      if (result) {
        setRegistered(true);
      } else {
        setError('Registration failed. Username may already exist.');
      }
    } catch (err) {
      console.error(err);
      setError('Unable to register. Please try again.');
    }
  };

  if (registered) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: 'center' }}>
      <Stack spacing={2}>
        <Typography variant="h4">
          SignUp page
        </Typography>

        <Typography>
          Register a username and password to log in.
          Passwords must contain at least 8 characters,
          including uppercase, lowercase, a number and a symbol.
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
          required
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <TextField
          label="Password again"
          type="password"
          value={passwordAgain}
          onChange={(e) => setPasswordAgain(e.target.value)}
          required
        />

        <Button
          variant="contained"
          onClick={register}
          sx={{ bgcolor: '#ba68c8' }}
        >
          Register
        </Button>
      </Stack>
    </Container>
  );
};

export default SignUpPage;
