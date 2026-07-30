package com.catrent.repository;

import com.catrent.entity.AIRecommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AIRecommendationRepository extends JpaRepository<AIRecommendation, Long> {
    List<AIRecommendation> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<AIRecommendation> findByEquipmentId(Long equipmentId);
}
