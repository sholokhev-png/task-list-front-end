import TaskList from './components/TaskList.jsx';
import NewTaskForm from './components/NewTaskForm.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://task-list-api-qh33.onrender.com';

const App = () => {
  const [tasks, setTasks] = useState([]);

  // GET request
  // GET request
  useEffect(() => {
    axios.get(`${API_URL}/tasks`)
      .then((response) => {
        const formattedTasks = response.data.map((task) => {
          return {
            ...task,
            isComplete: task.is_complete,
          };
        });

        setTasks(formattedTasks);
      })
      .catch((error) => {
        console.log('Error retrieving tasks:', error);
      });
  }, []);

  // PATCH request - change task completion status
  const toggleTask = (id) => {
    const task = tasks.find((task) => task.id === id);

    if (task.isComplete) {
      axios.patch(`${API_URL}/tasks/${id}/mark_incomplete`)
        .then(() => {
          const updatedTasks = tasks.map((task) => {
            if (task.id === id) {
              return { ...task, isComplete: false };
            }
            return task;
          });
          setTasks(updatedTasks);
        })
        .catch((error) => {
          console.log('Error updating task:', error);
        });
    } else {
      axios.patch(`${API_URL}/tasks/${id}/mark_complete`)
        .then(() => {
          const updatedTasks = tasks.map((task) => {
            if (task.id === id) {
              return { ...task, isComplete: true };
            }
            return task;
          });
          setTasks(updatedTasks);
        })
        .catch((error) => {
          console.log('Error updating tasks:', error);
        });
    }
  };

  const deleteTask = (id) => {
    axios.delete(`${API_URL}/tasks/${id}`)
      .then(() => {
        const updatedTasks = tasks.filter((task) => task.id !== id);
        setTasks(updatedTasks);
      })
      .catch((error) => {
        console.log('Error deleting task:', error);
      });
  };

  const addTask = (title) => {
    axios.post(`${API_URL}/tasks`, {
        title: title,
        description: ''
    })
        .then((response) => {
            const updatedTasks = [...tasks, response.data];
            setTasks(updatedTasks);
        })
        .catch((error) => {
            console.log('Error adding task:', error);
        });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <NewTaskForm addTask={addTask} />

        <div>{<TaskList
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />}</div>
      </main>
    </div>
  );
};

export default App;
