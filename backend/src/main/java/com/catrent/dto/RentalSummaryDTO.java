package com.catrent.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class RentalSummaryDTO {
    private Long id;
    private Long rentalId;
    private Double totalHoursUsed;
    private Double totalFuelConsumed;
    private Double avgEfficiencyScore;
    private BigDecimal finalBillingAmount;
    private String summaryNotes;
    private LocalDateTime generatedAt;
}
