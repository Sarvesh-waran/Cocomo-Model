package com.cocomo.controller;

import com.cocomo.model.Progress;
import com.cocomo.model.User;
import com.cocomo.repository.ProgressRepository;
import com.cocomo.repository.ProjectRepository;
import com.cocomo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ProjectRepository projectRepository;
    private final ProgressRepository progressRepository;
    private final UserRepository userRepository;

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary(@AuthenticationPrincipal User currentUser) {
        Map<String, Object> summary = new HashMap<>();

        boolean isDev = currentUser.getRole() == User.Role.DEVELOPER;
        Long devId = isDev ? currentUser.getId() : null;

        long totalProjects  = isDev ? projectRepository.countByAssignedDeveloperId(devId) : projectRepository.count();
        Double totalCost    = isDev ? projectRepository.sumTotalEstimatedCostByAssignedDeveloperId(devId) : projectRepository.sumTotalEstimatedCost();
        Double totalEffort  = isDev ? projectRepository.sumTotalEffortByAssignedDeveloperId(devId) : projectRepository.sumTotalEffort();
        
        Double avgProgress  = isDev ? progressRepository.averageProgressByDeveloperId(devId) : progressRepository.averageProgress();
        Integer totalHours  = isDev ? progressRepository.sumTotalHoursByDeveloperId(devId) : progressRepository.sumTotalHours();
        
        long onTrack        = isDev ? progressRepository.countByStatusAndDeveloperId(Progress.Status.ON_TRACK, devId) : progressRepository.countByStatus(Progress.Status.ON_TRACK);
        long delayed        = isDev ? progressRepository.countByStatusAndDeveloperId(Progress.Status.DELAYED, devId) : progressRepository.countByStatus(Progress.Status.DELAYED);
        long completed      = isDev ? progressRepository.countByStatusAndDeveloperId(Progress.Status.COMPLETED, devId) : progressRepository.countByStatus(Progress.Status.COMPLETED);
        long goingAhead     = isDev ? progressRepository.countByStatusAndDeveloperId(Progress.Status.GOING_AHEAD, devId) : progressRepository.countByStatus(Progress.Status.GOING_AHEAD);
        
        long totalUsers     = userRepository.count();

        summary.put("totalProjects",   totalProjects);
        summary.put("totalEstCost",    totalCost   != null ? totalCost   : 0.0);
        summary.put("totalEffort",     totalEffort != null ? totalEffort : 0.0);
        summary.put("avgProgress",     avgProgress != null ? Math.round(avgProgress) : 0);
        summary.put("totalHoursWorked",totalHours  != null ? totalHours  : 0);
        summary.put("onTrackCount",    onTrack);
        summary.put("delayedCount",    delayed);
        summary.put("completedCount",  completed);
        summary.put("goingAheadCount", goingAhead);
        summary.put("totalUsers",      totalUsers);

        return ResponseEntity.ok(summary);
    }

    @GetMapping("/projects-overview")
    public ResponseEntity<?> projectsOverview(@AuthenticationPrincipal User currentUser) {
        if (currentUser.getRole() == User.Role.DEVELOPER) {
            return ResponseEntity.ok(projectRepository.findAll().stream()
                .filter(p -> currentUser.getId().equals(p.getAssignedDeveloperId()))
                .toList());
        }
        return ResponseEntity.ok(projectRepository.findAll());
    }

    @GetMapping("/progress-overview")
    public ResponseEntity<?> progressOverview(@AuthenticationPrincipal User currentUser) {
        if (currentUser.getRole() == User.Role.DEVELOPER) {
            return ResponseEntity.ok(progressRepository.findAll().stream()
                .filter(p -> currentUser.getId().equals(p.getDeveloperId()))
                .toList());
        }
        return ResponseEntity.ok(progressRepository.findAll());
    }
}
