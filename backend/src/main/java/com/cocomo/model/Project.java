package com.cocomo.model;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Project {
    private Long id;
    private String projectName;
    private ProjectType projectType;
    private Double kloc;
    private Double estimatedEffort;
    private Double estimatedTime;
    private Integer estimatedTeamSize;
    private Double estimatedCost;
    private String description;
    private Long createdBy;
    private Long assignedDeveloperId;
    private String assignedDeveloperName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum ProjectType {
        ORGANIC, SEMI_DETACHED, EMBEDDED
    }
}
