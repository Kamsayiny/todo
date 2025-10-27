package com.todo.repository;

import com.todo.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByCompleted(Boolean completed);
    
    @Query("SELECT t FROM Task t WHERE t.completed = false ORDER BY t.createdAt DESC LIMIT 5")
    List<Task> findTop5ByCompletedFalseOrderByCreatedAtDesc();
}