package com.catrent.repository;

import com.catrent.entity.RentalSummary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface RentalSummaryRepository extends JpaRepository<RentalSummary, Long> {
    Optional<RentalSummary> findByRentalId(Long rentalId);
}
