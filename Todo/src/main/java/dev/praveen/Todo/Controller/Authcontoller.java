package dev.praveen.Todo.Controller;

import dev.praveen.Todo.Repository.userRepository;
import dev.praveen.Todo.Service.UserService;
import dev.praveen.Todo.model.user;
import dev.praveen.Todo.utils.jwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class Authcontoller {
    private final UserService userService;
    private final userRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final jwtUtil jwtUtil;
    @PostMapping("/register")
    public ResponseEntity<String> registeruser(@RequestBody Map<String,String> body){
         String email=body.get("email");
         String password =body.get("password");
           password= passwordEncoder.encode(password);
         if(userRepository.findByEmail(email).isPresent()){
             return  ResponseEntity.status(HttpStatus.CONFLICT).body("Email already exist");
         }
         userService.createUser(user.builder().email(email).password(password).build());
         return new ResponseEntity<>("User created successfully",HttpStatus.CREATED);
    }
    @PostMapping("/login")
    public ResponseEntity<?> loginuser(@RequestBody Map<String,String> body){
         String email= body.get("email");
         String password=body.get("password");
         var userOptional = userRepository.findByEmail(email);
         if(userOptional.isEmpty()){
             return new ResponseEntity<>(" User not created",HttpStatus.UNAUTHORIZED);
         }
         user user=userOptional.get();
         if(!passwordEncoder.matches(password,user.getPassword())){
             return new ResponseEntity<>(" Invalid user",HttpStatus.UNAUTHORIZED);
         }
         String token=jwtUtil.generateToken(email);
         return ResponseEntity.ok(Map.of("token",token));
    }
}
