package com.catrent.repository;

import com.catrent.entity.Dealer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface DealerRepository extends JpaRepository<Dealer, Long> {
    Optional<Dealer> findByUserId(Long userId);
    Optional<Dealer> findByDealerCode(String dealerCode);
}
