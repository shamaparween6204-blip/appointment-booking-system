

package com.appointment.booking.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Pattern;

@Entity
public class Appointment {
    public Appointment() {
    }


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    public void setId(Long id) {
        this.id = id;
    }
    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public void setAppointmentDate(LocalDate appointmentDate) {
        this.appointmentDate = appointmentDate;
    }

    public void setAppointmentTime(LocalTime appointmentTime) {
        this.appointmentTime = appointmentTime;
    }
    
    public void setReason(String reason) {
        this.reason = reason;
    }
    public void setStatus(String status) {
        this.status = status;
    }
    public Long getId() {
        return id;
    }
    public String getCustomerName() {
        return customerName;
    }
    public String getEmail() {
        return email;
    }
    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }
    public LocalTime getAppointmentTime() {
        return appointmentTime;
    }
    public String getReason() {
        return reason;
    }
    public String getStatus() {
        return status;
    }
    @NotBlank(message = "Customer name is required")
private String customerName;

@NotBlank(message = "Email is required")
@Email(message = "Please enter a valid email")
private String email;

@NotNull(message = "Appointment date is required")
@FutureOrPresent(message = "Appointment date cannot be in the past")
private LocalDate appointmentDate;

@NotNull(message = "Appointment time is required")
private LocalTime appointmentTime;

@NotBlank(message = "Reason is required")
private String reason;

@NotBlank(message = "Status is required")
@Pattern(regexp = "BOOKED|CANCELLED",
         message = "Status must be BOOKED or CANCELLED")
private String status;
}

