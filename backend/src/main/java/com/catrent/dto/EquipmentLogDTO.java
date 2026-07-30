package com.catrent.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class EquipmentLogDTO {
    private Long id;
    private Long equipmentId;
    private LocalDateTime logTime;
    private Double engineTemp;
    private Double oilPressure;
    private Double hydraulicPressure;
    private Double batteryVoltage;
    private String errorCodes;
}
