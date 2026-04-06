package com.taskflow.service;

import com.taskflow.dto.DashboardStats;
import com.taskflow.dto.TaskRequest;
import com.taskflow.dto.TaskResponse;
import com.taskflow.exception.TaskNotFoundException;
import com.taskflow.model.Task;
import com.taskflow.model.TaskPriority;
import com.taskflow.model.TaskStatus;
import com.taskflow.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskService {

    private final TaskRepository repository;

    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    public List<TaskResponse> getTasks(TaskStatus status, TaskPriority priority, String search, String sortBy, String direction) {
        List<Task> tasks;

        if (search != null && !search.isBlank()) {
            tasks = repository.search(search.trim());
        } else if (status != null && priority != null) {
            tasks = repository.findAll().stream()
                    .filter(t -> t.getStatus() == status && t.getPriority() == priority)
                    .collect(Collectors.toList());
        } else if (status != null) {
            tasks = repository.findByStatus(status);
        } else if (priority != null) {
            tasks = repository.findByPriority(priority);
        } else {
            tasks = repository.findAll();
        }

        tasks = sort(tasks, sortBy, direction);
        return tasks.stream().map(TaskResponse::from).collect(Collectors.toList());
    }

    public TaskResponse getById(Long id) {
        Task task = repository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException(id));
        return TaskResponse.from(task);
    }

    public TaskResponse create(TaskRequest request) {
        Task task = new Task(
                null,
                request.getTitle().trim(),
                request.getDescription(),
                request.getStatus(),
                request.getPriority(),
                request.getDueDate()
        );
        return TaskResponse.from(repository.save(task));
    }

    public TaskResponse update(Long id, TaskRequest request) {
        Task task = repository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException(id));

        task.setTitle(request.getTitle().trim());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());
        task.setPriority(request.getPriority());
        task.setDueDate(request.getDueDate());
        task.setUpdatedAt(LocalDateTime.now());

        return TaskResponse.from(repository.save(task));
    }

    public TaskResponse updateStatus(Long id, TaskStatus newStatus) {
        Task task = repository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException(id));

        task.setStatus(newStatus);
        task.setUpdatedAt(LocalDateTime.now());
        return TaskResponse.from(repository.save(task));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new TaskNotFoundException(id);
        }
        repository.deleteById(id);
    }

    public DashboardStats getDashboardStats() {
        long total = repository.count();
        long todo = repository.countByStatus(TaskStatus.TODO);
        long inProgress = repository.countByStatus(TaskStatus.IN_PROGRESS);
        long done = repository.countByStatus(TaskStatus.DONE);
        long highPriority = repository.countByPriority(TaskPriority.HIGH);
        long dueSoon = repository.findAll().stream()
                .filter(t -> t.getDueDate() != null)
                .filter(t -> !t.isCompleted())
                .filter(t -> !t.getDueDate().isBefore(LocalDate.now()))
                .filter(t -> t.getDueDate().isBefore(LocalDate.now().plusDays(7)))
                .count();

        return new DashboardStats(total, todo, inProgress, done, highPriority, dueSoon);
    }

    private List<Task> sort(List<Task> tasks, String sortBy, String direction) {
        Comparator<Task> comparator = switch (sortBy != null ? sortBy : "createdAt") {
            case "dueDate" -> Comparator.comparing(Task::getDueDate, Comparator.nullsLast(Comparator.naturalOrder()));
            case "priority" -> Comparator.comparing(Task::getPriority);
            case "title" -> Comparator.comparing(Task::getTitle, String.CASE_INSENSITIVE_ORDER);
            default -> Comparator.comparing(Task::getCreatedAt);
        };

        if ("desc".equalsIgnoreCase(direction)) {
            comparator = comparator.reversed();
        }

        return tasks.stream().sorted(comparator).collect(Collectors.toList());
    }
}
