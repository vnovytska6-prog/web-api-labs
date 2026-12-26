import Task from '../components/Task';
import AddTaskForm from '../components/Form';
import { useState, useEffect } from 'react';
import {
  getTasks,
  addTask,
  deleteTask,
  updateTask
} from '../api/tasky-api';

import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function TasksPage() {
  const [taskState, setTaskState] = useState({ tasks: [] });

  useEffect(() => {
    getTasks()
      .then(tasks => {
        setTaskState({ tasks });
      })
      .catch(error => {
        console.error('Could not load tasks:', error);
      });
  }, []);

  const [formState, setFormState] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: 'Medium'
  });

  // Mark task as done
  const doneHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];

    tasks[taskIndex] = {
      ...tasks[taskIndex],
      done: !tasks[taskIndex].done
    };

    updateTask(tasks[taskIndex]);
    setTaskState({ tasks });
  };

  // Delete task
  const deleteHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];

    const id = tasks[taskIndex]._id;

    tasks.splice(taskIndex, 1);

    deleteTask(id);
    setTaskState({ tasks });
  };

  // Handle form changes
  const formChangeHandler = (event) => {
    const form = { ...formState };

    switch (event.target.name) {
      case 'title':
        form.title = event.target.value;
        break;

      case 'description':
        form.description = event.target.value;
        break;

      case 'deadline':
        form.deadline = event.target.value;
        break;

      case 'priority':
      case 'priorityLevel':
        form.priority = event.target.value;
        break;

      default:
        break;
    }

    setFormState(form);
  };

  // Add new task
  const formSubmitHandler = async (event) => {
    event.preventDefault();

    const tasks = [...taskState.tasks];
    const form = { ...formState };

    const newTask = await addTask(form);

    tasks.push(newTask);
    setTaskState({ tasks });
  };

  return (
    <>
      {/* Task Cards */}
      <Container maxWidth="lg" component="main">
        <Grid
          container
          spacing={5}
          sx={{ justifyContent: 'center' }}
        >
          {taskState.tasks.map((task, index) => (
            <Task
              key={task._id}
              title={task.title}
              description={task.description}
              deadline={task.deadline}
              priority={task.priority}
              priorityLevel={task.priority}
              done={task.done}
              markDone={() => doneHandler(index)}
              deleteTask={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>

      {/* Add Task Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) =>
            `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6
        }}
      >
        <Grid
          container
          sx={{ justifyContent: 'center' }}
        >
          <AddTaskForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
    </>
  );
}

export default TasksPage;