package com.catrent.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class QRVerificationDTO {
    private Long id;
    private String verificationCode;
    private Long equipmentId;
    private Long rentalId;
    private Long verifiedByUserId;
    private LocalDateTime scanTimestamp;
    private Boolean isValid;
}
