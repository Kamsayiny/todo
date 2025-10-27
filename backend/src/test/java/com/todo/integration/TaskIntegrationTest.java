package com.todo.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.todo.dto.CreateTaskRequest;
import com.todo.model.Task;
import com.todo.repository.TaskRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureWebMvc
@ActiveProfiles("test")
@Transactional
class TaskIntegrationTest {

    @Autowired
    private WebApplicationContext webApplicationContext;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(webApplicationContext).build();
        taskRepository.deleteAll();
    }

    @Test
    void createTask_ShouldPersistTaskInDatabase() throws Exception {
        // Given
        CreateTaskRequest request = new CreateTaskRequest();
        request.setTitle("Integration Test Task");
        request.setDescription("Integration Test Description");

        // When
        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("Integration Test Task"));

        // Then
        assertThat(taskRepository.count()).isEqualTo(1);
        Task savedTask = taskRepository.findAll().get(0);
        assertThat(savedTask.getTitle()).isEqualTo("Integration Test Task");
        assertThat(savedTask.getDescription()).isEqualTo("Integration Test Description");
        assertThat(savedTask.getCompleted()).isFalse();
    }

    @Test
    void getAllTasks_ShouldReturnOnlyIncompleteTasksInDescendingOrder() throws Exception {
        // Given
        Task task1 = new Task(null, "Task 1", "Desc 1", false, LocalDateTime.now().minusHours(2), null);
        Task task2 = new Task(null, "Task 2", "Desc 2", true, LocalDateTime.now().minusHours(1), null);
        Task task3 = new Task(null, "Task 3", "Desc 3", false, LocalDateTime.now(), null);

        taskRepository.save(task1);
        taskRepository.save(task2);
        taskRepository.save(task3);

        // When & Then
        mockMvc.perform(get("/api/tasks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].title").value("Task 3")) // Most recent first
                .andExpect(jsonPath("$[1].title").value("Task 1"));
    }

    @Test
    void toggleTask_ShouldUpdateTaskCompletionStatus() throws Exception {
        // Given
        Task task = new Task(null, "Test Task", "Test Description", false, LocalDateTime.now(), null);
        Task savedTask = taskRepository.save(task);

        // When
        mockMvc.perform(put("/api/tasks/" + savedTask.getId() + "/toggle"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.completed").value(true));

        // Then
        Task updatedTask = taskRepository.findById(savedTask.getId()).orElseThrow();
        assertThat(updatedTask.getCompleted()).isTrue();
        assertThat(updatedTask.getUpdatedAt()).isNotNull();
    }

    @Test
    void deleteTask_ShouldRemoveTaskFromDatabase() throws Exception {
        // Given
        Task task = new Task(null, "Test Task", "Test Description", false, LocalDateTime.now(), null);
        Task savedTask = taskRepository.save(task);

        // When
        mockMvc.perform(delete("/api/tasks/" + savedTask.getId()))
                .andExpect(status().isNoContent());

        // Then
        assertThat(taskRepository.findById(savedTask.getId())).isEmpty();
    }

    @Test
    void getAllTasks_ShouldReturnMaximum5Tasks() throws Exception {
        // Given - Create 7 tasks
        for (int i = 1; i <= 7; i++) {
            Task task = new Task(null, "Task " + i, "Description " + i, false, LocalDateTime.now().plusMinutes(i), null);
            taskRepository.save(task);
        }

        // When & Then
        mockMvc.perform(get("/api/tasks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(5));
    }
}