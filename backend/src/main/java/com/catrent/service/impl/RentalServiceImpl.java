package com.catrent.service.impl;

import com.catrent.dto.RentalDTO;
import com.catrent.service.RentalService;
import org.springframework.stereotype.Service;
import java.util.Collections;
import java.util.List;

@Service
public class RentalServiceImpl implements RentalService {

    @Override
    public List<RentalDTO> getAllRentals() {
        return Collections.emptyList();
    }

    @Override
    public RentalDTO getRentalById(Long id) {
        return new RentalDTO();
    }

    @Override
    public RentalDTO createRental(RentalDTO rentalDTO) {
        return rentalDTO;
    }

    @Override
    public RentalDTO updateRentalStatus(Long id, String status) {
        return new RentalDTO();
    }
}
