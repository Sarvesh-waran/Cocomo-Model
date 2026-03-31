package com.cocomo.repository;

import com.cocomo.model.Progress;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Repository
public class ProgressRepository {
    private final Map<Long, Progress> progressMap = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public List<Progress> findByProjectIdOrderByCreatedAtDesc(Long projectId) {
        return progressMap.values().stream()
            .filter(p -> p.getProjectId().equals(projectId))
            .sorted(Comparator.comparing(Progress::getCreatedAt).reversed())
            .collect(Collectors.toList());
    }

    public List<Progress> findByDeveloperIdOrderByCreatedAtDesc(Long developerId) {
        return progressMap.values().stream()
            .filter(p -> p.getDeveloperId().equals(developerId))
            .sorted(Comparator.comparing(Progress::getCreatedAt).reversed())
            .collect(Collectors.toList());
    }

    public Double averageProgress() {
        return progressMap.values().stream()
            .mapToInt(Progress::getProgressPercentage)
            .average()
            .orElse(0.0);
    }

    public Integer sumTotalHours() {
        return progressMap.values().stream()
            .mapToInt(p -> p.getHoursWorked() != null ? p.getHoursWorked() : 0)
            .sum();
    }

    public long countByStatus(Progress.Status status) {
        return progressMap.values().stream()
            .filter(p -> p.getStatus() == status)
            .count();
    }

    public Double averageProgressByDeveloperId(Long devId) {
        return progressMap.values().stream()
            .filter(p -> devId.equals(p.getDeveloperId()))
            .mapToInt(Progress::getProgressPercentage)
            .average()
            .orElse(0.0);
    }

    public Integer sumTotalHoursByDeveloperId(Long devId) {
        return progressMap.values().stream()
            .filter(p -> devId.equals(p.getDeveloperId()))
            .mapToInt(p -> p.getHoursWorked() != null ? p.getHoursWorked() : 0)
            .sum();
    }

    public long countByStatusAndDeveloperId(Progress.Status status, Long devId) {
        return progressMap.values().stream()
            .filter(p -> p.getStatus() == status && devId.equals(p.getDeveloperId()))
            .count();
    }

    public List<Progress> findAll() {
        return new ArrayList<>(progressMap.values());
    }

    public Optional<Progress> findById(Long id) {
        return Optional.ofNullable(progressMap.get(id));
    }

    public Progress save(Progress progress) {
        if (progress.getId() == null) {
            progress.setId(idGenerator.getAndIncrement());
            progress.setCreatedAt(LocalDateTime.now());
        }
        progressMap.put(progress.getId(), progress);
        return progress;
    }

    public void deleteById(Long id) {
        progressMap.remove(id);
    }
}
