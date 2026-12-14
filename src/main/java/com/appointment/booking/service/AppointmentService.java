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

    public Appointment createAppointment(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }
    public Optional<Appointment> getAppointmentById(Long id) {
        return appointmentRepository.findById(id);
    }
public Optional<Appointment> updateAppointment(Long id, Appointment updatedAppointment) {

    Optional<Appointment> existingAppointment = appointmentRepository.findById(id);

    if (existingAppointment.isPresent()) {

        Appointment appointment = existingAppointment.get();

        appointment.setCustomerName(updatedAppointment.getCustomerName());
        appointment.setEmail(updatedAppointment.getEmail());
        appointment.setAppointmentDate(updatedAppointment.getAppointmentDate());
        appointment.setAppointmentTime(updatedAppointment.getAppointmentTime());
        appointment.setReason(updatedAppointment.getReason());
        appointment.setStatus(updatedAppointment.getStatus());

        return Optional.of(appointmentRepository.save(appointment));
    }

    return Optional.empty();
}
public Optional<Appointment> cancelAppointment(Long id) {

    Optional<Appointment> existingAppointment =
            appointmentRepository.findById(id);

    if (existingAppointment.isPresent()) {

        Appointment appointment = existingAppointment.get();

        appointment.setStatus("CANCELLED");

        return Optional.of(appointmentRepository.save(appointment));
    }

    return Optional.empty();
}
}