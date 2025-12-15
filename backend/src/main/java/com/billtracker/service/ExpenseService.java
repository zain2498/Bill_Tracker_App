package com.billtracker.service;

import com.billtracker.dto.ExpenseDTO;
import com.billtracker.entity.Expense;
import com.billtracker.exception.ResourceNotFoundException;
import com.billtracker.mapper.ExpenseMapper;
import com.billtracker.repository.ExpenseRepository;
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
public class ExpenseService {
    
    private final ExpenseRepository expenseRepository;
    private final ExpenseMapper expenseMapper;
    
    public List<ExpenseDTO> getAllExpenses() {
        log.debug("Fetching all expenses");
        return expenseRepository.findAllByOrderByDateDesc().stream()
                .map(expenseMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public ExpenseDTO getExpenseById(Long id) {
        log.debug("Fetching expense with id: {}", id);
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        return expenseMapper.toDTO(expense);
    }
    
    public ExpenseDTO createExpense(ExpenseDTO expenseDTO) {
        log.debug("Creating new expense: {}", expenseDTO.getTitle());
        Expense expense = expenseMapper.toEntity(expenseDTO);
        Expense savedExpense = expenseRepository.save(expense);
        return expenseMapper.toDTO(savedExpense);
    }
    
    public ExpenseDTO updateExpense(Long id, ExpenseDTO expenseDTO) {
        log.debug("Updating expense with id: {}", id);
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        
        expenseMapper.updateEntityFromDTO(expenseDTO, expense);
        Expense updatedExpense = expenseRepository.save(expense);
        return expenseMapper.toDTO(updatedExpense);
    }
    
    public void deleteExpense(Long id) {
        log.debug("Deleting expense with id: {}", id);
        if (!expenseRepository.existsById(id)) {
            throw new ResourceNotFoundException("Expense not found with id: " + id);
        }
        expenseRepository.deleteById(id);
    }
    
    public List<ExpenseDTO> getExpensesByCategory(String category) {
        log.debug("Fetching expenses by category: {}", category);
        return expenseRepository.findByCategory(category).stream()
                .map(expenseMapper::toDTO)
                .collect(Collectors.toList());
    }
    
    public List<ExpenseDTO> getExpensesByDateRange(LocalDate startDate, LocalDate endDate) {
        log.debug("Fetching expenses between {} and {}", startDate, endDate);
        return expenseRepository.findByDateBetween(startDate, endDate).stream()
                .map(expenseMapper::toDTO)
                .collect(Collectors.toList());
    }
}
