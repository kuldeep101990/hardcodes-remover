package building_Microservices_with_Spring_Boot_Order;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class BuildingMicroservicesWithSpringBootOrderApplication {

	public static void main(String[] args) {
		SpringApplication.run(BuildingMicroservicesWithSpringBootOrderApplication.class, args);
	}

}
