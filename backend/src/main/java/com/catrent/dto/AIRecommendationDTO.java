package com.catrent.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AIRecommendationDTO {
    private Long id;
    private Long userId;
    private Long equipmentId;
    private String recommendationType;
    private String insightText;
    private Double confidenceScore;
    private LocalDateTime createdAt;
}
