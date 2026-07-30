package com.catrent.service.impl;

import com.catrent.dto.QRCodeGenerateRequest;
import com.catrent.dto.QRCodeResponse;
import com.catrent.dto.QRVerificationDTO;
import com.catrent.service.QRCodeService;
import com.catrent.util.QRCodeGenerator;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class QRCodeServiceImpl implements QRCodeService {

    @Override
    public QRCodeResponse generateEquipmentQR(QRCodeGenerateRequest request) {
        String verificationCode = "CAT-QR-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        String qrBase64 = "";
        try {
            qrBase64 = QRCodeGenerator.generateQRCodeBase64(verificationCode, 250, 250);
        } catch (Exception e) {
            qrBase64 = "ERROR_GENERATING_QR";
        }

        return QRCodeResponse.builder()
                .verificationCode(verificationCode)
                .qrCodeBase64(qrBase64)
                .equipmentId(request.getEquipmentId())
                .rentalId(request.getRentalId())
                .build();
    }

    @Override
    public QRVerificationDTO verifyQRCode(String verificationCode, Long userId) {
        QRVerificationDTO dto = new QRVerificationDTO();
        dto.setVerificationCode(verificationCode);
        dto.setScanTimestamp(LocalDateTime.now());
        dto.setIsValid(true);
        dto.setVerifiedByUserId(userId);
        return dto;
    }
}
