package com.cocomo.repository;

import com.cocomo.model.Project;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Repository
public class ProjectRepository {
    private final Map<Long, Project> projects = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public List<Project> findByCreatedByOrderByCreatedAtDesc(Long createdBy) {
        return projects.values().stream()
            .filter(p -> p.getCreatedBy().equals(createdBy))
            .sorted(Comparator.comparing(Project::getCreatedAt).reversed())
            .collect(Collectors.toList());
    }

    public Double sumTotalEstimatedCost() {
        return projects.values().stream()
            .mapToDouble(p -> p.getEstimatedCost() != null ? p.getEstimatedCost() : 0.0)
            .sum();
    }

    public Double sumTotalEffort() {
        return projects.values().stream()
            .mapToDouble(p -> p.getEstimatedEffort() != null ? p.getEstimatedEffort() : 0.0)
            .sum();
    }

    public List<Project> findAll() {
        return new ArrayList<>(projects.values());
    }

    public Optional<Project> findById(Long id) {
        return Optional.ofNullable(projects.get(id));
    }

    public Project save(Project project) {
        if (project.getId() == null) {
            project.setId(idGenerator.getAndIncrement());
            project.setCreatedAt(LocalDateTime.now());
        }
        project.setUpdatedAt(LocalDateTime.now());
        projects.put(project.getId(), project);
        return project;
    }

    public void deleteById(Long id) {
        projects.remove(id);
    }

    public long count() {
        return projects.size();
    }

    public long countByAssignedDeveloperId(Long devId) {
        return projects.values().stream()
            .filter(p -> devId.equals(p.getAssignedDeveloperId()))
            .count();
    }

    public Double sumTotalEstimatedCostByAssignedDeveloperId(Long devId) {
        return projects.values().stream()
            .filter(p -> devId.equals(p.getAssignedDeveloperId()))
            .mapToDouble(p -> p.getEstimatedCost() != null ? p.getEstimatedCost() : 0.0)
            .sum();
    }

    public Double sumTotalEffortByAssignedDeveloperId(Long devId) {
        return projects.values().stream()
            .filter(p -> devId.equals(p.getAssignedDeveloperId()))
            .mapToDouble(p -> p.getEstimatedEffort() != null ? p.getEstimatedEffort() : 0.0)
            .sum();
    }
}
