package com.catrent.repository;

import com.catrent.entity.Equipment;
import com.catrent.enums.EquipmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
    Optional<Equipment> findBySerialNumber(String serialNumber);
    List<Equipment> findByDealerId(Long dealerId);
    List<Equipment> findByStatus(EquipmentStatus status);
}
