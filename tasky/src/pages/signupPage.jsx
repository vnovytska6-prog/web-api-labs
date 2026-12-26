import { useState } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Stack
} from '@mui/material';

const SignUpPage = () => {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: 'center' }}>
      <Stack spacing={2}>
        <Typography variant="h4">
          SignUp page
        </Typography>

        <Typography>
          You must register a username and password to log in.
          Passwords must contain at least 8 characters,
          including uppercase, lowercase, a number and a symbol.
        </Typography>

        <TextField
          label="User name"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <TextField
          label="Password again"
          type="password"
          value={passwordAgain}
          onChange={(event) => setPasswordAgain(event.target.value)}
        />

        <Button variant="contained">
          Register
        </Button>
      </Stack>
    </Container>
  );
};

export default SignUpPage;