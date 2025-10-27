import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskCard from './TaskCard';
import { Task } from '../types/Task';

describe('TaskCard', () => {
  const mockTask: Task = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  };

  const mockOnToggle = jest.fn();

  beforeEach(() => {
    mockOnToggle.mockClear();
  });

  it('renders task title and description', () => {
    render(<TaskCard task={mockTask} onToggle={mockOnToggle} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('renders Done button', () => {
    render(<TaskCard task={mockTask} onToggle={mockOnToggle} />);
    
    const doneButton = screen.getByRole('button', { name: 'Done' });
    expect(doneButton).toBeInTheDocument();
  });

  it('calls onToggle when Done button is clicked', () => {
    render(<TaskCard task={mockTask} onToggle={mockOnToggle} />);
    
    const doneButton = screen.getByRole('button', { name: 'Done' });
    fireEvent.click(doneButton);
    
    expect(mockOnToggle).toHaveBeenCalledTimes(1);
    expect(mockOnToggle).toHaveBeenCalledWith(1);
  });

  it('renders task with empty description', () => {
    const taskWithoutDescription = { ...mockTask, description: '' };
    const { container } = render(<TaskCard task={taskWithoutDescription} onToggle={mockOnToggle} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    const descriptionElement = container.querySelector('p');
    expect(descriptionElement).toBeInTheDocument();
    expect(descriptionElement).toHaveTextContent('');
  });

  it('has correct CSS classes', () => {
    const { container } = render(<TaskCard task={mockTask} onToggle={mockOnToggle} />);
    
    expect(container.querySelector('.task-card')).toBeInTheDocument();
    expect(container.querySelector('.task-content')).toBeInTheDocument();
    expect(container.querySelector('.done-btn')).toBeInTheDocument();
  });
});