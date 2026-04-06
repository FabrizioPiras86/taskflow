package com.taskflow.config;

import com.taskflow.model.Task;
import com.taskflow.model.TaskPriority;
import com.taskflow.model.TaskStatus;
import com.taskflow.repository.TaskRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataSeeder implements CommandLineRunner {

    private final TaskRepository repository;

    public DataSeeder(TaskRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        repository.save(new Task(null, "Prepare course slides", "Prepare slides for the Java module, covering collections and streams.", TaskStatus.IN_PROGRESS, TaskPriority.HIGH, LocalDate.now().plusDays(3)));
        repository.save(new Task(null, "Review Java exercises", "Go through submitted exercises and leave feedback on GitHub.", TaskStatus.TODO, TaskPriority.MEDIUM, LocalDate.now().plusDays(5)));
        repository.save(new Task(null, "Update project README", "Revise the README with updated setup instructions and endpoint list.", TaskStatus.TODO, TaskPriority.LOW, null));
        repository.save(new Task(null, "Test booking endpoints", "Run manual and automated tests on the reservations API before release.", TaskStatus.IN_PROGRESS, TaskPriority.HIGH, LocalDate.now().plusDays(1)));
        repository.save(new Task(null, "Fix dashboard layout", "Adjust card spacing and fix alignment issues on smaller screens.", TaskStatus.TODO, TaskPriority.MEDIUM, LocalDate.now().plusDays(4)));
        repository.save(new Task(null, "Write API documentation", "Document all REST endpoints with parameters, request bodies and response examples.", TaskStatus.TODO, TaskPriority.MEDIUM, null));
        repository.save(new Task(null, "Refine form validation", "Add missing client-side checks and align error messages with backend responses.", TaskStatus.DONE, TaskPriority.HIGH, null));
        repository.save(new Task(null, "Publish GitHub repository", "Clean up the repo, add .gitignore, and make it public.", TaskStatus.DONE, TaskPriority.LOW, null));
        repository.save(new Task(null, "Set up CI pipeline", "Configure a basic GitHub Actions workflow for build and test on push.", TaskStatus.TODO, TaskPriority.MEDIUM, LocalDate.now().plusDays(10)));
        repository.save(new Task(null, "Write unit tests for service layer", "Cover the main use cases and edge cases in TaskService.", TaskStatus.IN_PROGRESS, TaskPriority.HIGH, LocalDate.now().plusDays(2)));
        repository.save(new Task(null, "Migrate config to environment variables", "Move hardcoded values in application.properties to environment-specific config.", TaskStatus.TODO, TaskPriority.LOW, null));
        repository.save(new Task(null, "Review dependencies", "Check for outdated or unnecessary dependencies in pom.xml and package.json.", TaskStatus.DONE, TaskPriority.LOW, LocalDate.now().minusDays(2)));
    }
}
