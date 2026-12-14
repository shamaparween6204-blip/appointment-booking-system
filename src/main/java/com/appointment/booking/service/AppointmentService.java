package com.appointment.booking.service;

import com.appointment.booking.entity.Appointment;
import com.appointment.booking.repository.AppointmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;

    public AppointmentService(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    // Create appointment
    public Appointment createAppointment(Appointment appointment) {
        return appointmentRepository.saveAndFlush(appointment);
    }

    // Get all appointments
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // Get appointment by ID
    public Optional<Appointment> getAppointmentById(Long id) {
        return appointmentRepository.findById(id);
    }

    // Update appointment
    public Optional<Appointment> updateAppointment(
            Long id, Appointment updatedAppointment) {

        Optional<Appointment> existingAppointment =
                appointmentRepository.findById(id);

        if (existingAppointment.isPresent()) {

            Appointment appointment = existingAppointment.get();

            appointment.setCustomerName(updatedAppointment.getCustomerName());
            appointment.setEmail(updatedAppointment.getEmail());
            appointment.setAppointmentDate(updatedAppointment.getAppointmentDate());
            appointment.setAppointmentTime(updatedAppointment.getAppointmentTime());
            appointment.setReason(updatedAppointment.getReason());
            appointment.setStatus(updatedAppointment.getStatus());

            return Optional.of(
                    appointmentRepository.saveAndFlush(appointment)
            );
        }

        return Optional.empty();
    }

    // Cancel appointment (Soft Delete)
    public Optional<Appointment> cancelAppointment(Long id) {

        Optional<Appointment> existingAppointment =
                appointmentRepository.findById(id);

        if (existingAppointment.isPresent()) {

            Appointment appointment = existingAppointment.get();

            appointment.setStatus("CANCELLED");

            return Optional.of(
                    appointmentRepository.saveAndFlush(appointment)
            );
        }

        return Optional.empty();
    }
}