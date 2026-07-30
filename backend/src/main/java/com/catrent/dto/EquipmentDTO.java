package com.catrent.dto;

import com.catrent.enums.EquipmentStatus;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class EquipmentDTO {
    private Long id;
    private String serialNumber;
    private String modelName;
    private Long equipmentTypeId;
    private String equipmentCategoryName;
    private Long dealerId;
    private String dealershipName;
    private EquipmentStatus status;
    private Double currentLatitude;
    private Double currentLongitude;
    private Double totalHoursOperated;
    private Double fuelLevelPercent;
    private BigDecimal dailyRate;
}
