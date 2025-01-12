package building_Microservices_with_Spring_Boot_Order;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class OrderController {
 
    @GetMapping("/orders")
    public String getOrders() {
        return "List of Orders";
    }
}