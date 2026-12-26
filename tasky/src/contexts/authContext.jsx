import { useState, createContext } from 'react';
import { login, signup } from '../api/tasky-api';

export const AuthContext = createContext(null);

const AuthContextProvider = (props) => {
  const [authToken, setAuthToken] = useState(
    () => localStorage.getItem('token')
  );

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem('token'))
  );

  const [userName, setUserName] = useState(
    () => localStorage.getItem('username') || ''
  );

  const setToken = (data) => {
    localStorage.setItem('token', data);
    setAuthToken(data);
  };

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

  const register = async (username, password) => {
    const result = await signup(username, password);
    return result.success;
  };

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