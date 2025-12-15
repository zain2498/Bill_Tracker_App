package com.billtracker.repository;

import com.billtracker.entity.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {
    
    List<Bill> findByCategory(String category);
    
    List<Bill> findByDueDateBetween(LocalDate startDate, LocalDate endDate);
    
    List<Bill> findByDueDateLessThanEqual(LocalDate date);
    
    List<Bill> findByDueDateGreaterThanEqual(LocalDate date);
    
    List<Bill> findAllByOrderByDueDateAsc();
}
