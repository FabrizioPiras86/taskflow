package com.taskflow.dto;

public class DashboardStats {

    private long total;
    private long todo;
    private long inProgress;
    private long done;
    private long highPriority;
    private long dueSoon;

    public DashboardStats(long total, long todo, long inProgress, long done, long highPriority, long dueSoon) {
        this.total = total;
        this.todo = todo;
        this.inProgress = inProgress;
        this.done = done;
        this.highPriority = highPriority;
        this.dueSoon = dueSoon;
    }

    public long getTotal() { return total; }
    public long getTodo() { return todo; }
    public long getInProgress() { return inProgress; }
    public long getDone() { return done; }
    public long getHighPriority() { return highPriority; }
    public long getDueSoon() { return dueSoon; }
}
