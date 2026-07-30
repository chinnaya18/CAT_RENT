package com.catrent.mapper;

import com.catrent.dto.*;
import com.catrent.entity.*;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class EntityMapper {

    public UserDTO toUserDTO(User user) {
        if (user == null) return null;
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setPhone(user.getPhone());
        dto.setIsEnabled(user.getIsEnabled());
        dto.setCreatedAt(user.getCreatedAt());
        if (user.getRoles() != null) {
            dto.setRoles(user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet()));
        }
        return dto;
    }

    public EquipmentDTO toEquipmentDTO(Equipment equipment) {
        if (equipment == null) return null;
        EquipmentDTO dto = new EquipmentDTO();
        dto.setId(equipment.getId());
        dto.setSerialNumber(equipment.getSerialNumber());
        dto.setModelName(equipment.getModelName());
        if (equipment.getEquipmentType() != null) {
            dto.setEquipmentTypeId(equipment.getEquipmentType().getId());
            dto.setEquipmentCategoryName(equipment.getEquipmentType().getCategoryName());
            dto.setDailyRate(equipment.getEquipmentType().getDailyRate());
        }
        if (equipment.getDealer() != null) {
            dto.setDealerId(equipment.getDealer().getId());
            dto.setDealershipName(equipment.getDealer().getDealershipName());
        }
        dto.setStatus(equipment.getStatus());
        dto.setCurrentLatitude(equipment.getCurrentLatitude());
        dto.setCurrentLongitude(equipment.getCurrentLongitude());
        dto.setTotalHoursOperated(equipment.getTotalHoursOperated());
        dto.setFuelLevelPercent(equipment.getFuelLevelPercent());
        return dto;
    }

    public RentalDTO toRentalDTO(Rental rental) {
        if (rental == null) return null;
        RentalDTO dto = new RentalDTO();
        dto.setId(rental.getId());
        dto.setRentalCode(rental.getRentalCode());
        if (rental.getCustomer() != null) {
            dto.setCustomerId(rental.getCustomer().getId());
            dto.setCustomerCompanyName(rental.getCustomer().getCompanyName());
        }
        if (rental.getEquipment() != null) {
            dto.setEquipmentId(rental.getEquipment().getId());
            dto.setEquipmentModelName(rental.getEquipment().getModelName());
        }
        if (rental.getSite() != null) {
            dto.setSiteId(rental.getSite().getId());
            dto.setSiteName(rental.getSite().getSiteName());
        }
        dto.setStartDate(rental.getStartDate());
        dto.setEndDate(rental.getEndDate());
        dto.setStatus(rental.getStatus());
        dto.setTotalCost(rental.getTotalCost());
        return dto;
    }
}
