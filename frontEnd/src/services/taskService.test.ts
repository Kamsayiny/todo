import { taskService } from './taskService';
import { Task, CreateTaskRequest } from '../types/Task';

// Mock fetch globally
global.fetch = jest.fn();

describe('taskService', () => {
  const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    mockFetch.mockClear();
  });

  describe('getTasks', () => {
    it('should fetch tasks successfully', async () => {
      const mockTasks: Task[] = [
        {
          id: 1,
          title: 'Task 1',
          description: 'Description 1',
          completed: false,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z'
        }
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTasks,
      } as Response);

      const result = await taskService.getTasks();

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:8080/api/tasks');
      expect(result).toEqual(mockTasks);
    });

    it('should throw error when fetch fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(taskService.getTasks()).rejects.toThrow('Failed to fetch tasks');
    });

    it('should throw error when network request fails', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(taskService.getTasks()).rejects.toThrow('Network error');
    });
  });

  describe('createTask', () => {
    it('should create task successfully', async () => {
      const newTask: CreateTaskRequest = {
        title: 'New Task',
        description: 'New Description'
      };

      const createdTask: Task = {
        id: 1,
        title: 'New Task',
        description: 'New Description',
        completed: false,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => createdTask,
      } as Response);

      const result = await taskService.createTask(newTask);

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:8080/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTask),
      });
      expect(result).toEqual(createdTask);
    });

    it('should throw error when creation fails', async () => {
      const newTask: CreateTaskRequest = {
        title: 'New Task',
        description: 'New Description'
      };

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
      } as Response);

      await expect(taskService.createTask(newTask)).rejects.toThrow('Failed to create task');
    });
  });

  describe('toggleTask', () => {
    it('should toggle task successfully', async () => {
      const toggledTask: Task = {
        id: 1,
        title: 'Task 1',
        description: 'Description 1',
        completed: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => toggledTask,
      } as Response);

      const result = await taskService.toggleTask(1);

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:8080/api/tasks/1/toggle', {
        method: 'PUT',
      });
      expect(result).toEqual(toggledTask);
    });

    it('should throw error when toggle fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(taskService.toggleTask(1)).rejects.toThrow('Failed to toggle task');
    });
  });

  describe('deleteTask', () => {
    it('should delete task successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
      } as Response);

      await taskService.deleteTask(1);

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:8080/api/tasks/1', {
        method: 'DELETE',
      });
    });

    it('should throw error when deletion fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(taskService.deleteTask(1)).rejects.toThrow('Failed to delete task');
    });
  });
});