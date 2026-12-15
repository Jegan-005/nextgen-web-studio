
package com.nextgen.restaurant_backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.nextgen.restaurant_backend.entity.Reservation;
import com.nextgen.restaurant_backend.service.ReservationService;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(
    origins = "http://localhost:5174",
    allowCredentials = "true"
)
public class ReservationController {

    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    public record StatusRequest(String status) {}

    // Customer submits a reservation
    @PostMapping
    public ResponseEntity<Reservation> createReservation(
            @RequestBody Reservation reservation) {

        Reservation savedReservation =
                reservationService.createReservation(reservation);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedReservation);
    }

    // Admin views all reservations
    @GetMapping
    public ResponseEntity<List<Reservation>> getAllReservations() {

        return ResponseEntity.ok(
                reservationService.getAllReservations()
        );
    }

    // Admin updates reservation status
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateReservationStatus(
            @PathVariable Long id,
            @RequestBody StatusRequest request) {

        try {
            Reservation updatedReservation =
                    reservationService.updateReservationStatus(
                            id,
                            request.status()
                    );

            return ResponseEntity.ok(updatedReservation);

        } catch (IllegalArgumentException exception) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("error", exception.getMessage()));
        }
    }
}
