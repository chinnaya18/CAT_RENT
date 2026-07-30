package com.catrent.repository;

import com.catrent.entity.QRVerification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface QRVerificationRepository extends JpaRepository<QRVerification, Long> {
    Optional<QRVerification> findByVerificationCode(String verificationCode);
}
