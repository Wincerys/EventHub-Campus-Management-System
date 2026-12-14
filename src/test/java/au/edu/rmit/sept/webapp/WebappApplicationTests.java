package au.edu.rmit.sept.webapp;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest(classes = WebApplication.class)  // explicit target = WebApplication
@ActiveProfiles("test")
class WebappApplicationTests {
  @Test
  void contextLoads() {}
}
