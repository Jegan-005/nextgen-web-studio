
package com.nextgen.restaurant_backend.service;

import java.util.List;
import java.util.Locale;
import java.util.Set;

import org.springframework.stereotype.Service;

import com.nextgen.restaurant_backend.entity.Reservation;
import com.nextgen.restaurant_backend.repository.ReservationRepository;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepository;

    public ReservationService(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    public Reservation createReservation(Reservation reservation) {
        return reservationRepository.save(reservation);
    }

    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    public Reservation updateReservationStatus(Long id, String status) {

        Set<String> allowedStatuses = Set.of(
                "PENDING",
                "CONFIRMED",
                "REJECTED",
                "COMPLETED"
        );

        if (status == null || !allowedStatuses.contains(
                status.trim().toUpperCase(Locale.ROOT))) {
            throw new IllegalArgumentException("Invalid reservation status.");
        }

        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Reservation not found."));

        reservation.setStatus(status.trim().toUpperCase(Locale.ROOT));

        return reservationRepository.save(reservation);
    }
}
