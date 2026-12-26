const getAuthHeader = () => {
  const token = window.localStorage.getItem('token');

  if (!token) {
    return {};
  }

  return {
    Authorization: /^Bearer\s+/i.test(token)
      ? token
      : `Bearer ${token}`
  };
};

// GET all tasks
export const getTasks = async () => {
  const response = await fetch('http://localhost:8080/api/tasks', {
    headers: {
      ...getAuthHeader()
    }
  });

  return response.json();
};

// POST add a new task
export const addTask = async (data) => {
  const response = await fetch('http://localhost:8080/api/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader()
    },
    body: JSON.stringify(data)
  });

  return response.json();
};

// DELETE task
export const deleteTask = async (id) => {
  const response = await fetch(
    `http://localhost:8080/api/tasks/${id}`,
    {
      method: 'DELETE',
      headers: {
        ...getAuthHeader()
      }
    }
  );

  return response;
};

// PUT update a task
export const updateTask = async (data) => {
  const response = await fetch(
    `http://localhost:8080/api/tasks/${data._id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()
      },
      body: JSON.stringify(data)
    }
  );

  return response.json();
};


// Read response and show errors returned by Express API
const readAuthResponse = async (response) => {
  const text = await response.text();

  let result;

  try {
    result = JSON.parse(text);
  } catch {
    result = { message: text };
  }

  if (!response.ok) {
    throw new Error(
      result.message ||
      result.error ||
      result.msg ||
      `API error: ${response.status}`
    );
  }

  return result;
};

// Login
export const login = async (username, password) => {
  const response = await fetch('http://localhost:8080/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });

  const result = await readAuthResponse(response);

  if (!result.token) {
    throw new Error(
      result.message ||
      result.error ||
      result.msg ||
      'Login failed. Please check your username and password.'
    );
  }

  return result;
};

// Signup
export const signup = async (username, password) => {
  const response = await fetch(
    'http://localhost:8080/api/users?action=register',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    }
  );

  const result = await readAuthResponse(response);

  if (result.success === false) {
    throw new Error(
      result.message ||
      result.error ||
      result.msg ||
      'Registration failed.'
    );
  }

  return result;
};
