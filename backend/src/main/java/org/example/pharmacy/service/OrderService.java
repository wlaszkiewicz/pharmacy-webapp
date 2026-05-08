package org.example.pharmacy.service;

import org.example.pharmacy.controller.dto.CreateOrderRequestDto;
import org.example.pharmacy.controller.dto.OrderHistoryDto;
import org.example.pharmacy.controller.dto.UpdateOrderRequestDto;
import org.example.pharmacy.infrastructure.entity.OrderEntity;
import org.example.pharmacy.infrastructure.entity.OrderItemEntity;
import org.example.pharmacy.infrastructure.entity.OrderStatus;
import org.example.pharmacy.infrastructure.repository.IDrugRepository;
import org.example.pharmacy.infrastructure.repository.IOrderRepository;
import org.example.pharmacy.infrastructure.repository.IUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service
public class OrderService {

    private final IUserRepository userRepository;
    private final IOrderRepository orderRepository;

    @Autowired
    private IDrugRepository drugRepository;

    public OrderEntity createOrderForUser(String username, CreateOrderRequestDto request) {
        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        var order = new OrderEntity();
        order.setUser(user);
        order.setCreatedAt(new Date());
        order.setStatus(OrderStatus.PENDING);

        List<OrderItemEntity> orderItems = request.getItems().stream().map(itemDto -> {
            var drug = drugRepository.findById(itemDto.getDrugId())
                    .orElseThrow(() -> new RuntimeException("Drug not found: " + itemDto.getDrugId()));

            if (drug.getAvailableCopies() < itemDto.getQuantity()) {
                throw new RuntimeException("Not enough stock for: " + drug.getBrandName());
            }

            drug.setAvailableCopies(drug.getAvailableCopies() - itemDto.getQuantity());
            drugRepository.save(drug);

            var item = new OrderItemEntity();
            item.setDrug(drug);
            item.setQuantity(itemDto.getQuantity());
            item.setOrder(order);
            return item;
        }).toList();

        order.setItems(orderItems);

        double total = orderItems.stream()
                .mapToDouble(item -> item.getDrug().getPrice() * item.getQuantity())
                .sum();
        order.setTotalPrice(total);

        // update user loyalty points
        user.setLoyaltyPoints(user.getLoyaltyPoints() > 0 ? user.getLoyaltyPoints() : 1000 + (int) (total / 10)); // 1 point for every 10 currency units spent
        userRepository.save(user);

        return orderRepository.save(order);
    }


    @Autowired
    public OrderService(IUserRepository userRepository, IOrderRepository orderRepository) {
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
    }

    public List<OrderHistoryDto> getOrdersForUser(String username) {
        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        var orders = orderRepository.findByUser(user);

        return getOrderHistoryDtos(orders);
    }

    public List<OrderHistoryDto> getAllOrders() {
        var orders = orderRepository.findAll();

        return getOrderHistoryDtos(orders);
    }

    private List<OrderHistoryDto> getOrderHistoryDtos(List<OrderEntity> orders) {
        return orders.stream().map(order -> {
            var dto = new OrderHistoryDto();
            dto.setOrderId(order.getId());
            dto.setCreatedAt(order.getCreatedAt());
            dto.setTotalPrice(order.getTotalPrice());
            dto.setOrderStatus(order.getStatus().name());

            var user = order.getUser();
            if (user != null) {
                dto.setUsername(user.getUsername());
                dto.setFirstName(user.getFirstName());
                dto.setLastName(user.getLastName());
                dto.setUserId(user.getId().intValue());
            }

            var itemDtos = order.getItems().stream().map(item -> {
                var itemDto = new OrderHistoryDto.OrderItemDto();
                itemDto.setDrugId(item.getDrug().getId());
                itemDto.setDrugName(item.getDrug().getBrandName());
                itemDto.setPrice(item.getDrug().getPrice());
                itemDto.setQuantity(item.getQuantity());
                itemDto.setImagePath(item.getDrug().getImagePath());
                itemDto.setDosage(item.getDrug().getDosage());
                return itemDto;
            }).toList();

            dto.setItems(itemDtos);
            return dto;
        }).toList();
    }


    public void deleteOrder(Long orderId) {
        if (!orderRepository.existsById(orderId)) {
            throw new RuntimeException("Order not found");
        }
        orderRepository.deleteById(orderId);
    }

    public void updateOrder(Long orderId, UpdateOrderRequestDto request) {
        var order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setCreatedAt(request.getCreatedAt());
        order.setUser(userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found")));

        if (request.getItems() != null && !request.getItems().isEmpty()) {
            var updatedItems = request.getItems().stream().map(itemDto -> {
                var drug = drugRepository.findById(itemDto.getDrugId())
                        .orElseThrow(() -> new RuntimeException("Drug not found"));

                var item = new OrderItemEntity();
                item.setDrug(drug);
                item.setQuantity(itemDto.getQuantity());
                item.setOrder(order);
                return item;
            }).toList();

            order.setItems(new ArrayList<>(updatedItems));


            double total = updatedItems.stream()
                    .mapToDouble(item -> item.getDrug().getPrice() * item.getQuantity())
                    .sum();
            order.setTotalPrice(total);
        }

        if (request.getStatus() != null) {
            order.setStatus(OrderStatus.valueOf(request.getStatus().toUpperCase()));
        }

        System.out.println("➡️ Incoming DTO: " + request);
        System.out.println("➡️ Status: " + request.getStatus());
        System.out.println("➡️ Username: " + request.getUsername());
        System.out.println("➡️ CreatedAt: " + request.getCreatedAt());
        System.out.println("➡️ Items: " + request.getItems());

        orderRepository.save(order);
    }

}
