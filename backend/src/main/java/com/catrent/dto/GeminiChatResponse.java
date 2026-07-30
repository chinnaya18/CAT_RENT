package com.catrent.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GeminiChatResponse {
    private String responseText;
    private String modelUsed;
    private Double confidenceScore;
}
