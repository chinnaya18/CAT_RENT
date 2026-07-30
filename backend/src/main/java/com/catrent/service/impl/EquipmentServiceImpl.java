package com.catrent.service.impl;

import com.catrent.dto.EquipmentDTO;
import com.catrent.service.EquipmentService;
import org.springframework.stereotype.Service;
import java.util.Collections;
import java.util.List;

@Service
public class EquipmentServiceImpl implements EquipmentService {

    @Override
    public List<EquipmentDTO> getAllEquipment() {
        return Collections.emptyList();
    }

    @Override
    public EquipmentDTO getEquipmentById(Long id) {
        return new EquipmentDTO();
    }

    @Override
    public EquipmentDTO createEquipment(EquipmentDTO equipmentDTO) {
        return equipmentDTO;
    }

    @Override
    public EquipmentDTO updateEquipment(Long id, EquipmentDTO equipmentDTO) {
        return equipmentDTO;
    }

    @Override
    public void deleteEquipment(Long id) {
        // Boilerplate placeholder
    }
}
