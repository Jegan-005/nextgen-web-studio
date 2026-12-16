
package com.nextgen.restaurant_backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String senderEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendStatusEmail(
            String customerEmail,
            String customerName,
            String status) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(senderEmail);
        message.setTo(customerEmail);

        if ("CONFIRMED".equals(status)) {
            message.setSubject("Your Reservation is Confirmed - The Urban Plate");

            message.setText(
                "Hi " + customerName + ",\n\n" +
                "Great news! Your reservation enquiry at The Urban Plate " +
                "has been confirmed by our team.\n\n" +
                "We look forward to welcoming you!\n\n" +
                "Regards,\nThe Urban Plate Team"
            );

        } else if ("REJECTED".equals(status)) {
            message.setSubject("Reservation Update - The Urban Plate");

            message.setText(
                "Hi " + customerName + ",\n\n" +
                "We are sorry to inform you that we are unable to confirm " +
                "your reservation enquiry at this time.\n\n" +
                "Please contact our team if you need further assistance.\n\n" +
                "Regards,\nThe Urban Plate Team"
            );

        } else {
            return;
        }

        mailSender.send(message);
    }
}
