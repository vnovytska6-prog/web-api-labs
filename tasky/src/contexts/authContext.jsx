
import { useState, createContext } from 'react';
import { login, signup } from '../api/tasky-api';

export const AuthContext = createContext(null);

const AuthContextProvider = (props) => {
  // Restore saved token and username after refreshing the page
  const [authToken, setAuthToken] = useState(
    () => localStorage.getItem('token')
  );

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem('token'))
  );

  const [userName, setUserName] = useState(
    () => localStorage.getItem('username') || ''
  );

  // Save JWT token in local storage
  const setToken = (token) => {
    localStorage.setItem('token', token);
    setAuthToken(token);
  };

  // Login user through the Tasky API
  const authenticate = async (username, password) => {
    const result = await login(username, password);

    if (result.token) {
      setToken(result.token);

      localStorage.setItem('username', username);
      setIsAuthenticated(true);
      setUserName(username);

      return true;
    }

    return false;
  };

  // Register a new user through the Tasky API
  const register = async (username, password) => {
    const result = await signup(username, password);

    return result.success;
  };

  // Sign out and remove saved user details
  const signout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');

    setAuthToken(null);
    setIsAuthenticated(false);
    setUserName('');
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        authToken,
        authenticate,
        register,
        signout,
        userName
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
