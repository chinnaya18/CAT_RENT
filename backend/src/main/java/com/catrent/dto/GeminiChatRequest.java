package com.catrent.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GeminiChatRequest {
    private String prompt;
    private String context;
    private Long equipmentId;
}
