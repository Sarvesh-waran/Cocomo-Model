package com.cocomo.model;

import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Progress {
    private Long id;
    private Long projectId;
    private Long developerId;
    private String developerName;
    private Integer progressPercentage;
    private Integer hoursWorked;
    private Status status;
    private String notes;
    private LocalDate updateDate;
    private LocalDateTime createdAt;

    public enum Status {
        ON_TRACK, DELAYED, COMPLETED, GOING_AHEAD
    }
}
