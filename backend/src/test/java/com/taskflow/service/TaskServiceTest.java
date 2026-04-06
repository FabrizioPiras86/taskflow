package com.taskflow.service;

import com.taskflow.dto.TaskRequest;
import com.taskflow.dto.TaskResponse;
import com.taskflow.exception.TaskNotFoundException;
import com.taskflow.model.TaskPriority;
import com.taskflow.model.TaskStatus;
import com.taskflow.repository.TaskRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

class TaskServiceTest {

    private TaskService service;

    @BeforeEach
    void setUp() {
        service = new TaskService(new TaskRepository());
    }

    @Test
    void createTask_persistsAndReturnsId() {
        TaskRequest req = request("Write tests", TaskStatus.TODO, TaskPriority.MEDIUM);
        TaskResponse res = service.create(req);
        assertThat(res.getId()).isNotNull();
        assertThat(res.getTitle()).isEqualTo("Write tests");
    }

    @Test
    void getById_returnsCorrectTask() {
        TaskResponse created = service.create(request("Fix bug", TaskStatus.IN_PROGRESS, TaskPriority.HIGH));
        TaskResponse found = service.getById(created.getId());
        assertThat(found.getTitle()).isEqualTo("Fix bug");
    }

    @Test
    void getById_throwsWhenNotFound() {
        assertThatThrownBy(() -> service.getById(999L))
                .isInstanceOf(TaskNotFoundException.class);
    }

    @Test
    void updateTask_changesFields() {
        TaskResponse created = service.create(request("Old title", TaskStatus.TODO, TaskPriority.LOW));
        TaskRequest update = request("New title", TaskStatus.IN_PROGRESS, TaskPriority.HIGH);
        TaskResponse updated = service.update(created.getId(), update);
        assertThat(updated.getTitle()).isEqualTo("New title");
        assertThat(updated.getStatus()).isEqualTo(TaskStatus.IN_PROGRESS);
    }

    @Test
    void deleteTask_removesIt() {
        TaskResponse created = service.create(request("To delete", TaskStatus.TODO, TaskPriority.LOW));
        service.delete(created.getId());
        assertThatThrownBy(() -> service.getById(created.getId()))
                .isInstanceOf(TaskNotFoundException.class);
    }

    @Test
    void deleteTask_throwsWhenNotFound() {
        assertThatThrownBy(() -> service.delete(404L))
                .isInstanceOf(TaskNotFoundException.class);
    }

    @Test
    void updateStatus_changesStatus() {
        TaskResponse created = service.create(request("In progress task", TaskStatus.TODO, TaskPriority.MEDIUM));
        TaskResponse updated = service.updateStatus(created.getId(), TaskStatus.DONE);
        assertThat(updated.getStatus()).isEqualTo(TaskStatus.DONE);
        assertThat(updated.isCompleted()).isTrue();
    }

    @Test
    void getTasks_filterByStatus() {
        service.create(request("Task A", TaskStatus.TODO, TaskPriority.LOW));
        service.create(request("Task B", TaskStatus.DONE, TaskPriority.HIGH));
        List<TaskResponse> results = service.getTasks(TaskStatus.TODO, null, null, null, null);
        assertThat(results).allMatch(t -> t.getStatus() == TaskStatus.TODO);
    }

    @Test
    void getTasks_searchByTitle() {
        service.create(request("Refactor service layer", TaskStatus.TODO, TaskPriority.MEDIUM));
        service.create(request("Write documentation", TaskStatus.TODO, TaskPriority.LOW));
        List<TaskResponse> results = service.getTasks(null, null, "refactor", null, null);
        assertThat(results).hasSize(1);
        assertThat(results.get(0).getTitle()).containsIgnoringCase("refactor");
    }

    @Test
    void titleTrimmingOnCreate() {
        TaskRequest req = request("  padded title  ", TaskStatus.TODO, TaskPriority.LOW);
        TaskResponse res = service.create(req);
        assertThat(res.getTitle()).isEqualTo("padded title");
    }

    private TaskRequest request(String title, TaskStatus status, TaskPriority priority) {
        TaskRequest r = new TaskRequest();
        r.setTitle(title);
        r.setStatus(status);
        r.setPriority(priority);
        return r;
    }
}
