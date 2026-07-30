package com.catrent.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "equipment_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EquipmentLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "equipment_id", nullable = false)
    private Equipment equipment;

    @Column(name = "log_time")
    private LocalDateTime logTime;

    @Column(name = "engine_temp")
    private Double engineTemp;

    @Column(name = "oil_pressure")
    private Double oilPressure;

    @Column(name = "hydraulic_pressure")
    private Double hydraulicPressure;

    @Column(name = "battery_voltage")
    private Double batteryVoltage;

    @Column(name = "error_codes")
    private String errorCodes;

    @PrePersist
    protected void onCreate() {
        if (this.logTime == null) {
            this.logTime = LocalDateTime.now();
        }
    }
}
