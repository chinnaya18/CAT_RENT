package com.catrent.dto;

import com.catrent.enums.RentalStatus;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class RentalDTO {
    private Long id;
    private String rentalCode;
    private Long customerId;
    private String customerCompanyName;
    private Long equipmentId;
    private String equipmentModelName;
    private Long siteId;
    private String siteName;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private RentalStatus status;
    private BigDecimal totalCost;
}
