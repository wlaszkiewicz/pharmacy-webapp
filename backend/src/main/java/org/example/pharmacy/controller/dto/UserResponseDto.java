package org.example.pharmacy.controller.dto;

import org.example.pharmacy.infrastructure.entity.Role;

import java.util.Date;

public class UserResponseDto {

    public UserResponseDto(long id, String username,
                           String firstName, String lastName, String email, Role role,
                           int loyaltyPoints, Date joinedAt, String healthFocus, String deliveryFrequency) {
        this.id = id;
        this.username = username;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.role = role;
        this.loyaltyPoints = loyaltyPoints;
        this.joinedAt = joinedAt;
        this.healthFocus = healthFocus;
        this.deliveryFrequency = deliveryFrequency;
    }

    private long id;
    private String username;
    private String firstName;
    private String lastName;
    private String email;
    private Role role;
    private int loyaltyPoints;
    private Date joinedAt;
    private String healthFocus;
    private String deliveryFrequency;



    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public int getLoyaltyPoints() {
        return loyaltyPoints;
    }

    public void setLoyaltyPoints(int loyaltyPoints) {
        this.loyaltyPoints = loyaltyPoints;
    }

    public Date getJoinedAt() {
        return joinedAt;
    }

    public void setJoinedAt(Date joinedAt) {
        this.joinedAt = joinedAt;
    }

    public String getHealthFocus() {
        return healthFocus;
    }

    public void setHealthFocus(String healthFocus) {
        this.healthFocus = healthFocus;
    }

    public String getDeliveryFrequency() {
        return deliveryFrequency;
    }

    public void setDeliveryFrequency(String deliveryFrequency) {
        this.deliveryFrequency = deliveryFrequency;
    }
}
