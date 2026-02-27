package com.example.medical.service;

import com.example.medical.model.Order;
import com.example.medical.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    // Get all orders
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Create a new order
    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }

    // Get a specific order by ID
    public Order getOrderById(Long id) {
        return orderRepository.findById(id).orElse(null);
    }
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
    

    // Mark an order as collected
    public void markAsCollected(Long id) {
        Optional<Order> optionalOrder = orderRepository.findById(id);
        if (optionalOrder.isPresent()) {
            Order order = optionalOrder.get();
            order.setCollected(true);
            orderRepository.save(order);
        }
    }
}
