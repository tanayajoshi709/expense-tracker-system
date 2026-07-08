package com.expensetracker.service;

import com.expensetracker.dto.ExpenseDTO;
import com.expensetracker.exception.ResourceNotFoundException;
import com.expensetracker.model.Category;
import com.expensetracker.model.Expense;
import com.expensetracker.repository.CategoryRepository;
import com.expensetracker.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryRepository categoryRepository;

    public List<ExpenseDTO> getAllExpenses() {
        return expenseRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public ExpenseDTO getExpenseById(Long id) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        return toDTO(expense);
    }

    public ExpenseDTO createExpense(ExpenseDTO dto) {
        Expense expense = toEntity(dto);
        Expense saved = expenseRepository.save(expense);
        return toDTO(saved);
    }

    public ExpenseDTO updateExpense(Long id, ExpenseDTO dto) {
        Expense existing = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));

        existing.setTitle(dto.getTitle());
        existing.setAmount(dto.getAmount());
        existing.setDate(dto.getDate());
        existing.setNotes(dto.getNotes());
        existing.setCategory(resolveCategory(dto.getCategoryName()));

        Expense updated = expenseRepository.save(existing);
        return toDTO(updated);
    }

    public void deleteExpense(Long id) {
        if (!expenseRepository.existsById(id)) {
            throw new ResourceNotFoundException("Expense not found with id: " + id);
        }
        expenseRepository.deleteById(id);
    }

    public List<ExpenseDTO> getExpensesByCategory(String categoryName) {
        return expenseRepository.findByCategory_NameIgnoreCase(categoryName)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // ---- Helpers ----

    private Category resolveCategory(String categoryName) {
        return categoryRepository.findByNameIgnoreCase(categoryName)
                .orElseGet(() -> categoryRepository.save(new Category(categoryName, null)));
    }

    private Expense toEntity(ExpenseDTO dto) {
        Expense expense = new Expense();
        expense.setTitle(dto.getTitle());
        expense.setAmount(dto.getAmount());
        expense.setDate(dto.getDate());
        expense.setNotes(dto.getNotes());
        expense.setCategory(resolveCategory(dto.getCategoryName()));
        return expense;
    }

    public ExpenseDTO toDTO(Expense expense) {
        return new ExpenseDTO(
                expense.getId(),
                expense.getTitle(),
                expense.getAmount(),
                expense.getDate(),
                expense.getNotes(),
                expense.getCategory() != null ? expense.getCategory().getName() : null
        );
    }
}
