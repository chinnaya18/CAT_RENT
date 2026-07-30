package com.catrent.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QRCodeResponse {
    private String verificationCode;
    private String qrCodeBase64;
    private Long equipmentId;
    private Long rentalId;
}
