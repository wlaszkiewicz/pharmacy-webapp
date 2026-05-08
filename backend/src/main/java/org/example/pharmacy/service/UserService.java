package org.example.pharmacy.service;

import org.example.pharmacy.controller.dto.*;
import org.example.pharmacy.infrastructure.entity.Role;
import org.example.pharmacy.infrastructure.entity.UserEntity;
import org.example.pharmacy.infrastructure.repository.IUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Date;

@Service
public class UserService implements UserDetailsService {
    private final IUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }


    @Autowired
    public UserService(IUserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
    }

    public CreateUserResponseDto createUser(CreateUserRequestDto userDto) {
        var userEntity = new UserEntity();

        var hashedPassword = passwordEncoder.encode(userDto.getPassword());

        userEntity.setUsername(userDto.getUsername());
        userEntity.setPassword(hashedPassword);
        userEntity.setRole(Role.USER);
        userEntity.setEmail(userDto.getEmail());
        userEntity.setFirstName(userDto.getFirstName());
        userEntity.setLastName(userDto.getLastName());
        userEntity.setLoyaltyPoints(1000);
        userEntity.setJoinedAt(Date.from(java.time.Instant.now()));

        var savedUser = userRepository.save(userEntity);

        return new CreateUserResponseDto(savedUser.getId());
    }

    public CreateUserResponseDto createUserByAdmin(CreateUserAdminRequestDto userDto) {
        var userEntity = new UserEntity();

        var hashedPassword = passwordEncoder.encode("generatedPassword123");

        userEntity.setUsername(userDto.getUsername());
        userEntity.setPassword(hashedPassword);
        userEntity.setRole(Role.ADMIN);
        userEntity.setEmail(userDto.getEmail());
        userEntity.setFirstName(userDto.getFirstName());
        userEntity.setLastName(userDto.getLastName());
        userEntity.setLoyaltyPoints(1000);
        userEntity.setJoinedAt(Date.from(java.time.Instant.now()));
        userEntity.setHealthFocus(userDto.getHealthFocus());
        userEntity.setDeliveryFrequency(userDto.getDeliveryFrequency());


        var savedUser = userRepository.save(userEntity);

        return new CreateUserResponseDto(savedUser.getId());
    }

    public UserResponseDto getUser(long id) {
        var user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        return new UserResponseDto(user.getId(), user.getUsername(), user.getFirstName(), user.getLastName(), user.getEmail(), user.getRole(),
                user.getLoyaltyPoints(), user.getJoinedAt(), user.getHealthFocus(), user.getDeliveryFrequency());
    }

    public UserResponseDto getUserByUsername(String username) {
        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return new UserResponseDto(user.getId(), user.getUsername(), user.getFirstName(), user.getLastName(), user.getEmail(), user.getRole(),
                user.getLoyaltyPoints(), user.getJoinedAt(), user.getHealthFocus(), user.getDeliveryFrequency());
    }

    public Page<UserResponseDto> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(user -> new UserResponseDto(
                        user.getId(),
                        user.getUsername(),
                        user.getFirstName(),
                        user.getLastName(),
                        user.getEmail(),
                        user.getRole(),
                        user.getLoyaltyPoints(),
                        user.getJoinedAt(),
                        user.getHealthFocus(),
                        user.getDeliveryFrequency()
                ));
    }


    public void updateUser(String username, UpdateUserRequestDto dto) {
        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setEmail(dto.getEmail());
        user.setHealthFocus(dto.getHealthFocus());
        user.setDeliveryFrequency(dto.getDeliveryFrequency());

        userRepository.save(user);
    }

    public void updateUserByAdmin(Long id, UpdateUserRequestDto dto) {
        var user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setEmail(dto.getEmail());
        user.setHealthFocus(dto.getHealthFocus());
        user.setDeliveryFrequency(dto.getDeliveryFrequency());
        user.setRole(dto.getRole() != null ? dto.getRole() : user.getRole());

        System.out.println("Incoming role: " + dto.getRole());

        if (dto.getRole() == null) {
            user.setRole(Role.USER);
        }

        userRepository.save(user);
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User not found");
        }
        userRepository.deleteById(id);
    }

}
