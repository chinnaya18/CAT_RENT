package com.catrent.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "fuel_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FuelLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "equipment_id", nullable = false)
    private Equipment equipment;

    @Column(name = "log_time")
    private LocalDateTime logTime;

    @Column(name = "fuel_added_liters")
    private Double fuelAddedLiters;

    @Column(name = "current_fuel_level")
    private Double currentFuelLevel;

    private BigDecimal cost;

    @Column(name = "logged_by")
    private String loggedBy;

    @PrePersist
    protected void onCreate() {
        if (this.logTime == null) {
            this.logTime = LocalDateTime.now();
        }
    }
}
