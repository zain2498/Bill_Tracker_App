package com.billtracker.service;

import com.billtracker.dto.BillDTO;
import com.billtracker.entity.Bill;
import com.billtracker.exception.ResourceNotFoundException;
import com.billtracker.mapper.BillMapper;
import com.billtracker.repository.BillRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class BillService {
    
    private final BillRepository billRepository;
    private final BillMapper billMapper;
    
    public List<BillDTO> getAllBills() {
        log.debug("Fetching all bills");
        return billRepository.findAllByOrderByDueDateAsc().stream()
                .map(billMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public BillDTO getBillById(Long id) {
        log.debug("Fetching bill with id: {}", id);
        Bill bill = billRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found with id: " + id));
        return billMapper.toDTO(bill);
    }
    
    public BillDTO createBill(BillDTO billDTO) {
        log.debug("Creating new bill: {}", billDTO.getTitle());
        Bill bill = billMapper.toEntity(billDTO);
        Bill savedBill = billRepository.save(bill);
        return billMapper.toDTO(savedBill);
    }
    
    public BillDTO updateBill(Long id, BillDTO billDTO) {
        log.debug("Updating bill with id: {}", id);
        Bill bill = billRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bill not found with id: " + id));
        
        billMapper.updateEntityFromDTO(billDTO, bill);
        Bill updatedBill = billRepository.save(bill);
        return billMapper.toDTO(updatedBill);
    }
    
    public void deleteBill(Long id) {
        log.debug("Deleting bill with id: {}", id);
        if (!billRepository.existsById(id)) {
            throw new ResourceNotFoundException("Bill not found with id: " + id);
        }
        billRepository.deleteById(id);
    }
    
    public List<BillDTO> getBillsByCategory(String category) {
        log.debug("Fetching bills by category: {}", category);
        return billRepository.findByCategory(category).stream()
                .map(billMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public List<BillDTO> getBillsByDateRange(LocalDate startDate, LocalDate endDate) {
        log.debug("Fetching bills between {} and {}", startDate, endDate);
        return billRepository.findByDueDateBetween(startDate, endDate).stream()
                .map(billMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public List<BillDTO> getOverdueBills() {
        log.debug("Fetching overdue bills");
        LocalDate today = LocalDate.now();
        return billRepository.findByDueDateLessThanEqual(today.minusDays(1)).stream()
                .map(billMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public List<BillDTO> getUpcomingBills(int days) {
        log.debug("Fetching bills due in next {} days", days);
        LocalDate today = LocalDate.now();
        LocalDate futureDate = today.plusDays(days);
        return billRepository.findByDueDateBetween(today, futureDate).stream()
                .map(billMapper::toDTO)
                .collect(Collectors.toList());
    }
}
