package org.example.pharmacy.controller.dto;

import java.util.Date;
import java.util.List;

public class CreateOrderResponseDto {
    private Long orderId;
    private Date createdAt;
    private double totalPrice;
    private String status;
    private List<Item> items;

    public CreateOrderResponseDto() {}

    public CreateOrderResponseDto(Long orderId, Date createdAt, double totalPrice, String status, List<Item> items) {
        this.orderId = orderId;
        this.createdAt = createdAt;
        this.totalPrice = totalPrice;
        this.status = status;
        this.items = items;
    }

    public static class Item {
        private String drugName;
        private int quantity;
        private double price;

        public Item(String drugName, int quantity, double price) {
            this.drugName = drugName;
            this.quantity = quantity;
            this.price = price;
        }

        public Item() {}

        public String getDrugName() {
            return drugName;
        }

        public void setDrugName(String drugName) {
            this.drugName = drugName;
        }

        public int getQuantity() {
            return quantity;
        }

        public void setQuantity(int quantity) {
            this.quantity = quantity;
        }

        public double getPrice() {
            return price;
        }

        public void setPrice(double price) {
            this.price = price;
        }
    }

    // Getters and setters
    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public double getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(double totalPrice) {
        this.totalPrice = totalPrice;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }
}

