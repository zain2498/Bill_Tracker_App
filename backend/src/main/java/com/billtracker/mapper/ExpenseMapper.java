package com.billtracker.mapper;

import com.billtracker.dto.ExpenseDTO;
import com.billtracker.entity.Expense;
import org.springframework.stereotype.Component;

@Component
public class ExpenseMapper {
    
    public ExpenseDTO toDTO(Expense expense) {
        if (expense == null) {
            return null;
        }
        
        ExpenseDTO dto = new ExpenseDTO();
        dto.setId(expense.getId());
        dto.setTitle(expense.getTitle());
        dto.setAmount(expense.getAmount());
        dto.setDate(expense.getDate());
        dto.setCategory(expense.getCategory());
        dto.setNotes(expense.getNotes());
        dto.setCreatedAt(expense.getCreatedAt());
        dto.setUpdatedAt(expense.getUpdatedAt());
        
        return dto;
    }
    
    public Expense toEntity(ExpenseDTO dto) {
        if (dto == null) {
            return null;
        }
        
        Expense expense = new Expense();
        expense.setId(dto.getId());
        expense.setTitle(dto.getTitle());
        expense.setAmount(dto.getAmount());
        expense.setDate(dto.getDate());
        expense.setCategory(dto.getCategory());
        expense.setNotes(dto.getNotes());
        
        return expense;
    }
    
    public void updateEntityFromDTO(ExpenseDTO dto, Expense expense) {
        if (dto == null || expense == null) {
            return;
        }
        
        expense.setTitle(dto.getTitle());
        expense.setAmount(dto.getAmount());
        expense.setDate(dto.getDate());
        expense.setCategory(dto.getCategory());
        expense.setNotes(dto.getNotes());
    }
}
