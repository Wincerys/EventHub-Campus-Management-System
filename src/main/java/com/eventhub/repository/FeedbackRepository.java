package com.eventhub.repository;

import com.eventhub.model.AppUser;
import com.eventhub.model.Event;
import com.eventhub.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface FeedbackRepository extends JpaRepository<Feedback, UUID> {
    Optional<Feedback> findByUserAndEvent(AppUser user, Event event);
    List<Feedback> findByEventOrderByCreatedAtDesc(Event event);
}
