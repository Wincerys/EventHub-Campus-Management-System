package com.eventhub.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventhub.model.AppUser;
import com.eventhub.model.Badge;
import com.eventhub.model.UserBadge;

public interface UserBadgeRepository extends JpaRepository<UserBadge, UUID> {
    List<UserBadge> findByUser(AppUser user);
    Optional<UserBadge> findByUserAndBadge(AppUser user, Badge badge);
    boolean existsByUserAndBadge(AppUser user, Badge badge);
    long countByUser(AppUser user);
}