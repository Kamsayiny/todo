package com.todo.service;

import com.todo.dto.CreateTaskRequest;
import com.todo.dto.TaskDTO;
import com.todo.model.Task;
import com.todo.repository.TaskRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @InjectMocks
    private TaskService taskService;

    private Task task1;
    private Task task2;

    @BeforeEach
    void setUp() {
        task1 = new Task(1L, "Task 1", "Description 1", false, LocalDateTime.now(), null);
        task2 = new Task(2L, "Task 2", "Description 2", false, LocalDateTime.now(), null);
    }

    @Test
    void getAllTasks_ShouldReturnTop5IncompleteTasks() {
        // Given
        List<Task> tasks = Arrays.asList(task1, task2);
        when(taskRepository.findTop5ByCompletedFalseOrderByCreatedAtDesc()).thenReturn(tasks);

        // When
        List<TaskDTO> result = taskService.getAllTasks();

        // Then
        assertThat(result).hasSize(2);
        assertThat(result.get(0).getTitle()).isEqualTo("Task 1");
        assertThat(result.get(1).getTitle()).isEqualTo("Task 2");
        verify(taskRepository).findTop5ByCompletedFalseOrderByCreatedAtDesc();
    }

    @Test
    void createTask_ShouldCreateAndReturnTask() {
        // Given
        CreateTaskRequest request = new CreateTaskRequest();
        request.setTitle("New Task");
        request.setDescription("New Description");

        Task savedTask = new Task(3L, "New Task", "New Description", false, LocalDateTime.now(), null);
        when(taskRepository.save(any(Task.class))).thenReturn(savedTask);

        // When
        TaskDTO result = taskService.createTask(request);

        // Then
        assertThat(result.getTitle()).isEqualTo("New Task");
        assertThat(result.getDescription()).isEqualTo("New Description");
        assertThat(result.getCompleted()).isFalse();
        verify(taskRepository).save(any(Task.class));
    }

    @Test
    void toggleTask_ShouldToggleTaskCompletion() {
        // Given
        when(taskRepository.findById(1L)).thenReturn(Optional.of(task1));
        when(taskRepository.save(any(Task.class))).thenReturn(task1);

        // When
        TaskDTO result = taskService.toggleTask(1L);

        // Then
        assertThat(result.getCompleted()).isTrue();
        verify(taskRepository).findById(1L);
        verify(taskRepository).save(task1);
    }

    @Test
    void toggleTask_ShouldThrowException_WhenTaskNotFound() {
        // Given
        when(taskRepository.findById(999L)).thenReturn(Optional.empty());

        // When & Then
        assertThatThrownBy(() -> taskService.toggleTask(999L))
                .isInstanceOf(RuntimeException.class)
                .hasMessage("Task not found");
    }

    @Test
    void deleteTask_ShouldDeleteTask() {
        // When
        taskService.deleteTask(1L);

        // Then
        verify(taskRepository).deleteById(1L);
    }
}