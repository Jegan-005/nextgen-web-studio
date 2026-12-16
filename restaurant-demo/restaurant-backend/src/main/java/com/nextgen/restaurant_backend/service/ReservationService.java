
package com.nextgen.restaurant_backend.service;

import java.util.List;
import java.util.Locale;
import java.util.Set;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.nextgen.restaurant_backend.entity.Reservation;
import com.nextgen.restaurant_backend.repository.ReservationRepository;

@Service
public class ReservationService {

    private static final Logger logger =
            LoggerFactory.getLogger(ReservationService.class);

    private final ReservationRepository reservationRepository;
    private final EmailService emailService;

    public ReservationService(
            ReservationRepository reservationRepository,
            EmailService emailService) {

        this.reservationRepository = reservationRepository;
        this.emailService = emailService;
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

        String newStatus = status.trim().toUpperCase(Locale.ROOT);
        String oldStatus = reservation.getStatus();

        if (newStatus.equalsIgnoreCase(
                oldStatus == null ? "" : oldStatus)) {
            return reservation;
        }

        reservation.setStatus(newStatus);

        // Save the updated status first.
        Reservation updatedReservation =
                reservationRepository.save(reservation);

        // Send email only for CONFIRMED or REJECTED status.
        // Email failure must not undo the database update.
        if ("CONFIRMED".equals(newStatus)
                || "REJECTED".equals(newStatus)) {

            try {
                emailService.sendStatusEmail(
                        updatedReservation.getCustomerEmail(),
                        updatedReservation.getCustomerName(),
                        newStatus
                );

                logger.info(
                        "Status email sent for reservation ID: {}",
                        id
                );

            } catch (Exception exception) {

                logger.error(
                        "Reservation status updated, but email sending failed for ID: {}",
                        id,
                        exception
                );
            }
        }

        return updatedReservation;
    }
}
