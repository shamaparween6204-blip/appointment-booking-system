package com.appointment.booking.controller;

import com.appointment.booking.entity.Appointment;
import com.appointment.booking.service.AppointmentService;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.Optional;


import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping
    public Appointment createAppointment(@RequestBody Appointment appointment) {
        return appointmentService.createAppointment(appointment);
    }

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentService.getAllAppointments();
    }
    @GetMapping("/{id}")
public Optional<Appointment> getAppointmentById(@PathVariable Long id) {
    return appointmentService.getAppointmentById(id);
}
@PutMapping("/{id}")
public Optional<Appointment> updateAppointment(
        @PathVariable Long id,
        @RequestBody Appointment appointment) {

    return appointmentService.updateAppointment(id, appointment);
}
@DeleteMapping("/{id}")
public Optional<Appointment> cancelAppointment(@PathVariable Long id) {
    return appointmentService.cancelAppointment(id);
}
}