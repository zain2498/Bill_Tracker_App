package com.billtracker.config;

import com.billtracker.entity.Category;
import com.billtracker.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {
    
    private final CategoryRepository categoryRepository;
    
    @Override
    public void run(String... args) {
        initializeCategories();
    }
    
    private void initializeCategories() {
        if (categoryRepository.count() > 0) {
            log.info("Categories already initialized");
            return;
        }
        
        log.info("Initializing default categories...");
        
        // Bill categories
        String[] billCategories = {
            "Utilities", "Rent", "Insurance", "Internet", "Phone", "Subscription", "Other"
        };
        
        for (String name : billCategories) {
            Category category = new Category();
            category.setName(name);
            category.setType(Category.CategoryType.BILL);
            categoryRepository.save(category);
        }
        
        // Expense categories
        String[] expenseCategories = {
            "Food", "Transport", "Shopping", "Entertainment", "Healthcare", 
            "Education", "Bills", "Rent", "Other"
        };
        
        for (String name : expenseCategories) {
            if (!categoryRepository.existsByName(name)) {
                Category category = new Category();
                category.setName(name);
                category.setType(Category.CategoryType.EXPENSE);
                categoryRepository.save(category);
            }
        }
        
        log.info("Default categories initialized successfully");
    }
}
