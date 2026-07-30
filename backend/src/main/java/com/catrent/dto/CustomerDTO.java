package com.catrent.dto;

import lombok.Data;

@Data
public class CustomerDTO {
    private Long id;
    private Long userId;
    private String companyName;
    private String taxId;
    private String address;
    private String contactPerson;
}
