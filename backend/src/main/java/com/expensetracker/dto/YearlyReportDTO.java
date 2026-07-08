package com.expensetracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class YearlyReportDTO {

    private int year;
    private BigDecimal totalAmount;
    private long totalTransactions;
    private Map<String, BigDecimal> monthWiseTotal;      // "January" -> total
    private Map<String, BigDecimal> categoryWiseTotal;   // "Food" -> total
}
