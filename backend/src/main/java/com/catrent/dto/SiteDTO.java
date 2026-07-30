package com.catrent.dto;

import lombok.Data;

@Data
public class SiteDTO {
    private Long id;
    private Long customerId;
    private String siteName;
    private String locationAddress;
    private Double latitude;
    private Double longitude;
    private String status;
}
