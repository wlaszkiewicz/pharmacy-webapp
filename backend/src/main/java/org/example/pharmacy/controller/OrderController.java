package org.example.pharmacy.controller;

import org.example.pharmacy.controller.dto.CreateOrderRequestDto;
import org.example.pharmacy.controller.dto.CreateOrderResponseDto;
import org.example.pharmacy.controller.dto.OrderHistoryDto;
import org.example.pharmacy.controller.dto.UpdateOrderRequestDto;
import org.example.pharmacy.service.OrderService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @GetMapping("/my")
    public List<OrderHistoryDto> getMyOrders(Principal principal) {
        return orderService.getOrdersForUser(principal.getName());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public List<OrderHistoryDto> getAllOrders() {
        return orderService.getAllOrders();
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<CreateOrderResponseDto> createOrder(
            @RequestBody CreateOrderRequestDto request,
            Principal principal) {

        var order= orderService.createOrderForUser(principal.getName(), request);
        var response = new CreateOrderResponseDto(
                order.getId(),
                order.getCreatedAt(),
                order.getTotalPrice(),
                order.getStatus().name(),
                order.getItems().stream()
                        .map(item -> new CreateOrderResponseDto.Item(
                                item.getDrug().getBrandName(),
                                item.getQuantity(),
                                item.getDrug().getPrice()))
                        .toList()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{orderId}")
    public void deleteOrder(@PathVariable Long orderId) {
        orderService.deleteOrder(orderId);
    }

    @PutMapping("/{orderId}")
    public ResponseEntity<?> updateOrder(@PathVariable Long orderId, @RequestBody UpdateOrderRequestDto request) {
        try {
            orderService.updateOrder(orderId, request);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Server went boom: " + e.getMessage()));
        }
    }



}

