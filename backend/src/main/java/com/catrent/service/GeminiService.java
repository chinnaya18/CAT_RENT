package com.catrent.service;

import com.catrent.dto.GeminiChatRequest;
import com.catrent.dto.GeminiChatResponse;

public interface GeminiService {
    GeminiChatResponse generateRentalInsight(GeminiChatRequest request);
    GeminiChatResponse predictEquipmentMaintenance(Long equipmentId);
}
