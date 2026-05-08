package org.example.pharmacy.controller.dto;

import java.util.List;

public class CreateOrderRequestDto {
    private List<OrderItemDto> items;

    public CreateOrderRequestDto() {}

    public List<OrderItemDto> getItems() {
        return items;
    }

    public void setItems(List<OrderItemDto> items) {
        this.items = items;
    }

    public static class OrderItemDto {
        private Long drugId;
        private int quantity;

        public OrderItemDto() {}

        public Long getDrugId() {
            return drugId;
        }

        public void setDrugId(Long drugId) {
            this.drugId = drugId;
        }

        public int getQuantity() {
            return quantity;
        }

        public void setQuantity(int quantity) {
            this.quantity = quantity;
        }
    }
}

