package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.QRCodeGenerateRequest;
import com.catrent.dto.QRCodeResponse;
import com.catrent.dto.QRVerificationDTO;
import com.catrent.service.QRCodeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/qr")
@RequiredArgsConstructor
@Tag(name = "QR Code API", description = "ZXing QR Generation & Scan Verification Operations")
public class QRController {

    private final QRCodeService qrCodeService;

    @PostMapping("/generate")
    @Operation(summary = "Generate QR code for equipment check-in/out")
    public ResponseEntity<QRCodeResponse> generateQR(@RequestBody QRCodeGenerateRequest request) {
        return ResponseEntity.ok(qrCodeService.generateEquipmentQR(request));
    }

    @PostMapping("/verify")
    @Operation(summary = "Verify scanned QR code")
    public ResponseEntity<QRVerificationDTO> verifyQR(@RequestParam String code, @RequestParam Long userId) {
        return ResponseEntity.ok(qrCodeService.verifyQRCode(code, userId));
    }
}
