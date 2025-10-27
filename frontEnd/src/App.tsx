import React, { useState, useEffect } from 'react';
import './App.css';
import { Task, CreateTaskRequest } from './types/Task';
import { taskService } from './services/taskService';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Buy books",
      description: "Buy books for the next school year",
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 2,
      title: "Clean home",
      description: "Need to clean the bed room",
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 3,
      title: "Takehome assignment",
      description: "Finish the mid-term assignment",
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 4,
      title: "Play Cricket",
      description: "Plan the soft ball cricket match on next Sunday",
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 5,
      title: "Help Saman",
      description: "Saman need help with his software project",
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // loadTasks(); // Commented out to use mock data
  }, []);

  const loadTasks = async () => {
    try {
      const fetchedTasks = await taskService.getTasks();
      setTasks(fetchedTasks);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: CreateTaskRequest) => {
    try {
      await taskService.createTask(taskData);
      loadTasks();
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleToggleTask = async (id: number) => {
    try {
      await taskService.toggleTask(id);
      loadTasks();
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <div className="container">
        <div className="main-layout">
          <div className="left-panel">
            <TaskForm onSubmit={handleCreateTask} />
          </div>
          <div className="right-panel">
            <div className="tasks-list">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
