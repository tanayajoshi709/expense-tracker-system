package com.expensetracker.service;

import com.expensetracker.dto.ExpenseDTO;
import com.expensetracker.dto.MonthlyReportDTO;
import com.expensetracker.dto.YearlyReportDTO;
import com.expensetracker.model.Expense;
import com.expensetracker.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.Month;
import java.time.format.TextStyle;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ExpenseRepository expenseRepository;
    private final ExpenseService expenseService;

    public MonthlyReportDTO getMonthlyReport(int year, int month) {
        List<Expense> expenses = expenseRepository.findByYearAndMonth(year, month);

        BigDecimal total = expenses.stream()
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, BigDecimal> categoryWiseTotal = expenses.stream()
                .collect(Collectors.groupingBy(
                        e -> e.getCategory() != null ? e.getCategory().getName() : "Uncategorized",
                        Collectors.reducing(BigDecimal.ZERO, Expense::getAmount, BigDecimal::add)
                ));

        List<ExpenseDTO> expenseDTOs = expenses.stream()
                .map(expenseService::toDTO)
                .collect(Collectors.toList());

        return new MonthlyReportDTO(year, month, total, expenses.size(), categoryWiseTotal, expenseDTOs);
    }

    public YearlyReportDTO getYearlyReport(int year) {
        List<Expense> expenses = expenseRepository.findByYear(year);

        BigDecimal total = expenses.stream()
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Month-wise total, kept in calendar order (Jan..Dec)
        Map<String, BigDecimal> monthWiseTotal = new LinkedHashMap<>();
        for (Month m : Month.values()) {
            String monthName = m.getDisplayName(TextStyle.FULL, Locale.ENGLISH);
            BigDecimal monthTotal = expenses.stream()
                    .filter(e -> e.getDate().getMonth() == m)
                    .map(Expense::getAmount)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            monthWiseTotal.put(monthName, monthTotal);
        }

        Map<String, BigDecimal> categoryWiseTotal = expenses.stream()
                .collect(Collectors.groupingBy(
                        e -> e.getCategory() != null ? e.getCategory().getName() : "Uncategorized",
                        Collectors.reducing(BigDecimal.ZERO, Expense::getAmount, BigDecimal::add)
                ));

        return new YearlyReportDTO(year, total, expenses.size(), monthWiseTotal, categoryWiseTotal);
    }
}
