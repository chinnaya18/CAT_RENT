package com.catrent.repository;

import com.catrent.entity.LocationHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LocationHistoryRepository extends JpaRepository<LocationHistory, Long> {
    List<LocationHistory> findByEquipmentIdOrderByRecordedAtDesc(Long equipmentId);
}
