package com.taskflow.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.taskflow.model.Task;
import com.taskflow.repository.TaskRepository;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    // Constructor injection
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // READ - Get all tasks
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // READ - Get task by ID
    public Task getTaskById(Long id) {

        return taskRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found with ID: " + id
                    )
                );
    }

    // CREATE - Add a new task
    public Task createTask(Task task) {

        validateTask(task);

        task.setId(null);

        return taskRepository.save(task);
    }

    // UPDATE - Modify an existing task
    public Task updateTask(Long id, Task updatedTask) {

        Task existingTask = getTaskById(id);

        validateTask(updatedTask);

        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(
            updatedTask.getDescription()
        );
        existingTask.setCompleted(
            updatedTask.isCompleted()
        );

        return taskRepository.save(existingTask);
    }

    // DELETE - Remove a task
    public void deleteTask(Long id) {

        Task existingTask = getTaskById(id);

        taskRepository.delete(existingTask);
    }

    // Validate incoming task data
    private void validateTask(Task task) {

        if (task.getTitle() == null ||
            task.getTitle().isBlank()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Task title is required"
            );
        }

        task.setTitle(task.getTitle().trim());

        if (task.getTitle().length() > 255) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Task title cannot exceed 255 characters"
            );
        }

        if (task.getDescription() != null &&
            task.getDescription().length() > 1000) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Description cannot exceed 1000 characters"
            );
        }
    }
}