package com.cocomo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

public class ProjectDto {

    @Data
    public static class Request {
        @NotBlank
        private String projectName;
        @NotBlank
        private String projectType;
        @NotNull @Positive
        private Double kloc;
        private String description;
        private Long assignedDeveloperId;
    }

    @Data
    public static class Response {
        private Long id;
        private String projectName;
        private String projectType;
        private Double kloc;
        private Double estimatedEffort;
        private Double estimatedTime;
        private Integer estimatedTeamSize;
        private Double estimatedCost;
        private String description;
        private Long createdBy;
        private Long assignedDeveloperId;
        private String assignedDeveloperName;
        private String createdAt;
    }
}
