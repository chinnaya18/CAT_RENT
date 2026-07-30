package com.catrent.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class MaintenanceLogDTO {
    private Long id;
    private Long equipmentId;
    private Long dealerId;
    private LocalDateTime serviceDate;
    private String serviceType;
    private String description;
    private BigDecimal cost;
    private String technicianName;
    private String status;
}
