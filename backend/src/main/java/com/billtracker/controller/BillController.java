package com.billtracker.controller;

import com.billtracker.dto.BillDTO;
import com.billtracker.service.BillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/bills")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "${cors.allowed-origins}")
public class BillController {
    
    private final BillService billService;
    
    @GetMapping
    public ResponseEntity<List<BillDTO>> getAllBills() {
        log.info("GET /api/bills - Fetching all bills");
        List<BillDTO> bills = billService.getAllBills();
        return ResponseEntity.ok(bills);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<BillDTO> getBillById(@PathVariable Long id) {
        log.info("GET /api/bills/{} - Fetching bill", id);
        BillDTO bill = billService.getBillById(id);
        return ResponseEntity.ok(bill);
    }
    
    @PostMapping
    public ResponseEntity<BillDTO> createBill(@Valid @RequestBody BillDTO billDTO) {
        log.info("POST /api/bills - Creating new bill: {}", billDTO.getTitle());
        BillDTO createdBill = billService.createBill(billDTO);
        return new ResponseEntity<>(createdBill, HttpStatus.CREATED);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<BillDTO> updateBill(
            @PathVariable Long id,
            @Valid @RequestBody BillDTO billDTO) {
        log.info("PUT /api/bills/{} - Updating bill", id);
        BillDTO updatedBill = billService.updateBill(id, billDTO);
        return ResponseEntity.ok(updatedBill);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBill(@PathVariable Long id) {
        log.info("DELETE /api/bills/{} - Deleting bill", id);
        billService.deleteBill(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<List<BillDTO>> getBillsByCategory(@PathVariable String category) {
        log.info("GET /api/bills/category/{} - Fetching bills by category", category);
        List<BillDTO> bills = billService.getBillsByCategory(category);
        return ResponseEntity.ok(bills);
    }
    
    @GetMapping("/overdue")
    public ResponseEntity<List<BillDTO>> getOverdueBills() {
        log.info("GET /api/bills/overdue - Fetching overdue bills");
        List<BillDTO> bills = billService.getOverdueBills();
        return ResponseEntity.ok(bills);
    }
    
    @GetMapping("/upcoming")
    public ResponseEntity<List<BillDTO>> getUpcomingBills(
            @RequestParam(defaultValue = "7") int days) {
        log.info("GET /api/bills/upcoming?days={} - Fetching upcoming bills", days);
        List<BillDTO> bills = billService.getUpcomingBills(days);
        return ResponseEntity.ok(bills);
    }
    
    @GetMapping("/date-range")
    public ResponseEntity<List<BillDTO>> getBillsByDateRange(
            @RequestParam String startDate,
            @RequestParam String endDate) {
        log.info("GET /api/bills/date-range?startDate={}&endDate={}", startDate, endDate);
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        List<BillDTO> bills = billService.getBillsByDateRange(start, end);
        return ResponseEntity.ok(bills);
    }
}
