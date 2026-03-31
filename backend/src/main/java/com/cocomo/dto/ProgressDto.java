package com.cocomo.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

public class ProgressDto {

    @Data
    public static class Request {
        @NotNull
        private Long projectId;
        private Long developerId;
        private String developerName;
        @NotNull @Min(0) @Max(100)
        private Integer progressPercentage;
        private Integer hoursWorked;
        private String status;
        private String notes;
    }

    @Data
    public static class Response {
        private Long id;
        private Long projectId;
        private String projectName;
        private Long developerId;
        private String developerName;
        private Integer progressPercentage;
        private Integer hoursWorked;
        private String status;
        private String notes;
        private String updateDate;
        private String createdAt;
    }
}
