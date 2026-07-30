package com.catrent.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class LocationHistoryDTO {
    private Long id;
    private Long equipmentId;
    private LocalDateTime recordedAt;
    private Double latitude;
    private Double longitude;
    private Double speed;
}
