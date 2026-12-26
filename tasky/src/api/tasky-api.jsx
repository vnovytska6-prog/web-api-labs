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


// Login existing user
export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({
            username: username,
            password: password
        })
    });

    return response.json();
};

// Register new user
export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({
            username: username,
            password: password
        })
    });

    return response.json();
};
