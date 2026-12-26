import { useContext } from 'react';
import { useNavigate, Link } from 'react-router';
import { AuthContext } from '../contexts/authContext';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button
} from '@mui/material';

const Header = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: '#ba68c8',
        mb: '2em',
        borderRadius: '4px'
      }}
    >
      <Toolbar sx={{
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2,
        py: 1
      }}>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 3,
          flexWrap: 'wrap'
        }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{
              color: 'inherit',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            Tasky
          </Typography>

          <Box component="nav" sx={{
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap'
          }}>
            {context.isAuthenticated ? (
              <>
                <Button color="inherit" component={Link} to="/tasks">
                  Tasks
                </Button>

                <Button color="inherit" component={Link} to="/profile">
                  Profile
                </Button>
              </>
            ) : (
              <>
                <Button color="inherit" component={Link} to="/login">
                  Login
                </Button>

                <Button color="inherit" component={Link} to="/signup">
                  Signup
                </Button>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap'
        }}>
          {context.isAuthenticated ? (
            <>
              <Typography>
                Welcome {context.userName}!
              </Typography>

              <Button
                color="inherit"
                variant="outlined"
                onClick={() => {
                  context.signout();
                  navigate('/');
                }}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Typography>
                You are not logged in
              </Typography>

              <Button
                color="inherit"
                variant="outlined"
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;