package com.expensetracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MonthlyReportDTO {

    private int year;
    private int month;
    private BigDecimal totalAmount;
    private long totalTransactions;
    private Map<String, BigDecimal> categoryWiseTotal;
    private List<ExpenseDTO> expenses;
}
