package com.catrent.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class EquipmentTypeDTO {
    private Long id;
    private String categoryName;
    private String description;
    private BigDecimal dailyRate;
    private BigDecimal hourlyRate;
    private String specifications;
}
