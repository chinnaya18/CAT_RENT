package com.catrent.service;

import com.catrent.dto.RentalDTO;
import java.util.List;

public interface RentalService {
    List<RentalDTO> getAllRentals();
    RentalDTO getRentalById(Long id);
    RentalDTO createRental(RentalDTO rentalDTO);
    RentalDTO updateRentalStatus(Long id, String status);
}
