package com.todo.service;

import com.todo.dto.CreateTaskRequest;
import com.todo.dto.TaskDTO;
import com.todo.model.Task;
import com.todo.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {
    
    private final TaskRepository taskRepository;
    
    public List<TaskDTO> getAllTasks() {
        return taskRepository.findTop5ByCompletedFalseOrderByCreatedAtDesc().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public TaskDTO createTask(CreateTaskRequest request) {
        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        
        Task savedTask = taskRepository.save(task);
        return convertToDTO(savedTask);
    }
    
    public TaskDTO toggleTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        task.setCompleted(!task.getCompleted());
        Task savedTask = taskRepository.save(task);
        return convertToDTO(savedTask);
    }
    
    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }
    
    private TaskDTO convertToDTO(Task task) {
        TaskDTO dto = new TaskDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setCompleted(task.getCompleted());
        dto.setCreatedAt(task.getCreatedAt());
        dto.setUpdatedAt(task.getUpdatedAt());
        return dto;
    }
}