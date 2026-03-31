package com.cocomo.service;

import com.cocomo.dto.ProgressDto;
import com.cocomo.model.Progress;
import com.cocomo.model.User;
import com.cocomo.repository.ProgressRepository;
import com.cocomo.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProgressService {

    private final ProgressRepository progressRepository;
    private final ProjectRepository projectRepository;

    public Progress submit(ProgressDto.Request req, User currentUser) {
        com.cocomo.model.Project project = projectRepository.findById(req.getProjectId())
            .orElseThrow(() -> new RuntimeException("Project not found"));

        Progress.Status status = calculateStatus(project, req.getProgressPercentage(), req.getHoursWorked());

        Progress progress = Progress.builder()
            .projectId(req.getProjectId())
            .developerId(currentUser.getId())
            .developerName(currentUser.getName())
            .progressPercentage(req.getProgressPercentage())
            .hoursWorked(req.getHoursWorked())
            .status(status)
            .notes(req.getNotes())
            .updateDate(LocalDate.now())
            .build();

        return progressRepository.save(progress);
    }

    public List<Progress> getAll(User currentUser) {
        List<Progress> progress = progressRepository.findAll();
        if (currentUser.getRole() == User.Role.DEVELOPER) {
            return progress.stream()
                .filter(p -> currentUser.getId().equals(p.getDeveloperId()))
                .collect(java.util.stream.Collectors.toList());
        }
        return progress;
    }

    public List<Progress> getByProject(Long projectId) {
        return progressRepository.findByProjectIdOrderByCreatedAtDesc(projectId);
    }

    public List<Progress> getByDeveloper(Long developerId) {
        return progressRepository.findByDeveloperIdOrderByCreatedAtDesc(developerId);
    }

    public Progress update(Long id, ProgressDto.Request req) {
        Progress progress = progressRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Progress not found: " + id));

        com.cocomo.model.Project project = projectRepository.findById(req.getProjectId())
            .orElseThrow(() -> new RuntimeException("Project not found"));

        Progress.Status status = calculateStatus(project, req.getProgressPercentage(), req.getHoursWorked());

        progress.setProgressPercentage(req.getProgressPercentage());
        progress.setHoursWorked(req.getHoursWorked());
        progress.setStatus(status);
        progress.setNotes(req.getNotes());
        progress.setUpdateDate(LocalDate.now());

        return progressRepository.save(progress);
    }

    public void delete(Long id) {
        progressRepository.deleteById(id);
    }

    private Progress.Status calculateStatus(com.cocomo.model.Project project, Integer pct, Integer hours) {
        if (pct != null && pct >= 100) return Progress.Status.COMPLETED;
        
        Double effort = project.getEstimatedEffort();
        if (effort == null || effort <= 0 || pct == null || hours == null) return Progress.Status.ON_TRACK;

        double totalHours = effort * 160; 
        double expectedHours = totalHours * (pct / 100.0);

        if (Math.abs(hours - expectedHours) < 0.1) return Progress.Status.ON_TRACK;
        if (hours < expectedHours) return Progress.Status.DELAYED;
        return Progress.Status.GOING_AHEAD;
    }
}
