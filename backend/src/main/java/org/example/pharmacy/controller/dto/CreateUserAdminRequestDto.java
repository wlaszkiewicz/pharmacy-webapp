package org.example.pharmacy.controller.dto;

public class CreateUserAdminRequestDto {
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private String role;
    private String healthFocus;
    private String deliveryFrequency;

    public CreateUserAdminRequestDto() {}

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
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

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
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
