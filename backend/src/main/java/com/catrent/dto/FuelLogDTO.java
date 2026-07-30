package com.catrent.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class FuelLogDTO {
    private Long id;
    private Long equipmentId;
    private LocalDateTime logTime;
    private Double fuelAddedLiters;
    private Double currentFuelLevel;
    private BigDecimal cost;
    private String loggedBy;
}
