package com.catrent.service;

import com.catrent.dto.QRCodeGenerateRequest;
import com.catrent.dto.QRCodeResponse;
import com.catrent.dto.QRVerificationDTO;

public interface QRCodeService {
    QRCodeResponse generateEquipmentQR(QRCodeGenerateRequest request);
    QRVerificationDTO verifyQRCode(String verificationCode, Long userId);
}
