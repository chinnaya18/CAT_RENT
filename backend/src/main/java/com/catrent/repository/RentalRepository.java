package com.catrent.repository;

import com.catrent.entity.Rental;
import com.catrent.enums.RentalStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface RentalRepository extends JpaRepository<Rental, Long> {
    Optional<Rental> findByRentalCode(String rentalCode);
    List<Rental> findByCustomerId(Long customerId);
    List<Rental> findByEquipmentId(Long equipmentId);
    List<Rental> findByStatus(RentalStatus status);
}
