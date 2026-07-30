package com.catrent.dto;

import lombok.Data;

@Data
public class DealerDTO {
    private Long id;
    private Long userId;
    private String dealerCode;
    private String dealershipName;
    private String region;
    private Double latitude;
    private Double longitude;
    private String address;
}
