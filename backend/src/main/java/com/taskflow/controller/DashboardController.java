package com.taskflow.controller;

import com.taskflow.dto.DashboardStats;
import com.taskflow.service.TaskService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class DashboardController {

    private final TaskService service;

    public DashboardController(TaskService service) {
        this.service = service;
    }

    @GetMapping("/dashboard")
    public DashboardStats getDashboard() {
        return service.getDashboardStats();
    }
}
