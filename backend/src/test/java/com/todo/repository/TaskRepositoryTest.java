package com.todo.repository;

import com.todo.model.Task;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
class TaskRepositoryTest {

    @Autowired
    private TaskRepository taskRepository;

    @Test
    void findByCompleted_ShouldReturnTasksWithSpecifiedCompletionStatus() {
        // Given
        Task completedTask = new Task(null, "Completed Task", "Description", true, LocalDateTime.now(), null);
        Task incompleteTask = new Task(null, "Incomplete Task", "Description", false, LocalDateTime.now(), null);
        
        taskRepository.save(completedTask);
        taskRepository.save(incompleteTask);

        // When
        List<Task> completedTasks = taskRepository.findByCompleted(true);
        List<Task> incompleteTasks = taskRepository.findByCompleted(false);

        // Then
        assertThat(completedTasks).hasSize(1);
        assertThat(completedTasks.get(0).getTitle()).isEqualTo("Completed Task");
        
        assertThat(incompleteTasks).hasSize(1);
        assertThat(incompleteTasks.get(0).getTitle()).isEqualTo("Incomplete Task");
    }

    @Test
    void findTop5ByCompletedFalseOrderByCreatedAtDesc_ShouldReturnMax5IncompleteTasks() {
        // Given - Create 7 incomplete tasks
        for (int i = 1; i <= 7; i++) {
            Task task = new Task(null, "Task " + i, "Description " + i, false, 
                    LocalDateTime.now().plusMinutes(i), null);
            taskRepository.save(task);
        }
        
        // Create completed tasks (should be excluded)
        Task completedTask = new Task(null, "Completed Task", "Description", true, LocalDateTime.now(), null);
        taskRepository.save(completedTask);

        // When
        List<Task> result = taskRepository.findTop5ByCompletedFalseOrderByCreatedAtDesc();

        // Then
        assertThat(result).hasSize(5);
        assertThat(result.get(0).getTitle()).isEqualTo("Task 7"); // Most recent first
        assertThat(result.get(4).getTitle()).isEqualTo("Task 3"); // 5th most recent
        
        // Verify all returned tasks are incomplete
        assertThat(result).allMatch(task -> !task.getCompleted());
    }

    @Test
    void findTop5ByCompletedFalseOrderByCreatedAtDesc_ShouldReturnEmptyList_WhenNoIncompleteTasks() {
        // Given - Only completed tasks
        Task completedTask1 = new Task(null, "Completed Task 1", "Description", true, LocalDateTime.now(), null);
        Task completedTask2 = new Task(null, "Completed Task 2", "Description", true, LocalDateTime.now(), null);
        
        taskRepository.save(completedTask1);
        taskRepository.save(completedTask2);

        // When
        List<Task> result = taskRepository.findTop5ByCompletedFalseOrderByCreatedAtDesc();

        // Then
        assertThat(result).isEmpty();
    }
}