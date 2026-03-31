package com.cocomo.controller;

import com.cocomo.dto.ProgressDto;
import com.cocomo.model.Progress;
import com.cocomo.model.User;
import com.cocomo.service.ProgressService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final ProgressService progressService;

    @GetMapping
    public ResponseEntity<List<Progress>> getAll(@AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(progressService.getAll(currentUser));
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<Progress>> getByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(progressService.getByProject(projectId));
    }

    @GetMapping("/developer/{developerId}")
    public ResponseEntity<List<Progress>> getByDeveloper(@PathVariable Long developerId) {
        return ResponseEntity.ok(progressService.getByDeveloper(developerId));
    }

    @PostMapping
    public ResponseEntity<?> submit(@Valid @RequestBody ProgressDto.Request req,
                                    @AuthenticationPrincipal User currentUser) {
        try {
            Progress progress = progressService.submit(req, currentUser);
            return ResponseEntity.status(HttpStatus.CREATED).body(progress);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id,
                                    @Valid @RequestBody ProgressDto.Request req,
                                    @AuthenticationPrincipal User currentUser) {
        try {
            return ResponseEntity.ok(progressService.update(id, req));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        try {
            progressService.delete(id);
            return ResponseEntity.ok(Map.of("message", "Progress deleted"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
