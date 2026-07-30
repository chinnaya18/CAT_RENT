package com.catrent.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class DemandForecastDTO {
    private Long id;
    private Long equipmentTypeId;
    private String categoryName;
    private String region;
    private LocalDate forecastDate;
    private Integer predictedDemandUnits;
    private String confidenceInterval;
    private LocalDateTime createdAt;
}
