package com.catrent.dto;

import lombok.Data;

@Data
public class QRCodeGenerateRequest {
    private Long equipmentId;
    private Long rentalId;
    private String additionalInfo;
}
