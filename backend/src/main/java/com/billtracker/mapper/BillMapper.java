package com.billtracker.mapper;

import com.billtracker.dto.BillDTO;
import com.billtracker.entity.Bill;
import org.springframework.stereotype.Component;

@Component
public class BillMapper {
    
    public BillDTO toDTO(Bill bill) {
        if (bill == null) {
            return null;
        }
        
        BillDTO dto = new BillDTO();
        dto.setId(bill.getId());
        dto.setTitle(bill.getTitle());
        dto.setAmount(bill.getAmount());
        dto.setDueDate(bill.getDueDate());
        dto.setCategory(bill.getCategory());
        dto.setNotes(bill.getNotes());
        dto.setCreatedAt(bill.getCreatedAt());
        dto.setUpdatedAt(bill.getUpdatedAt());
        
        return dto;
    }
    
    public Bill toEntity(BillDTO dto) {
        if (dto == null) {
            return null;
        }
        
        Bill bill = new Bill();
        bill.setId(dto.getId());
        bill.setTitle(dto.getTitle());
        bill.setAmount(dto.getAmount());
        bill.setDueDate(dto.getDueDate());
        bill.setCategory(dto.getCategory());
        bill.setNotes(dto.getNotes());
        
        return bill;
    }
    
    public void updateEntityFromDTO(BillDTO dto, Bill bill) {
        if (dto == null || bill == null) {
            return;
        }
        
        bill.setTitle(dto.getTitle());
        bill.setAmount(dto.getAmount());
        bill.setDueDate(dto.getDueDate());
        bill.setCategory(dto.getCategory());
        bill.setNotes(dto.getNotes());
    }
}
