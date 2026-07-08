package com.expensetracker.controller;

import com.expensetracker.dto.MonthlyReportDTO;
import com.expensetracker.dto.YearlyReportDTO;
import com.expensetracker.service.ReportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@Tag(name = "Reports", description = "Monthly and yearly expense report generation")
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/monthly")
    @Operation(summary = "Get monthly expense report (total, category-wise breakup, transaction list)")
    public MonthlyReportDTO getMonthlyReport(
            @RequestParam int year,
            @RequestParam int month) {
        return reportService.getMonthlyReport(year, month);
    }

    @GetMapping("/yearly")
    @Operation(summary = "Get yearly expense report (total, month-wise & category-wise breakup)")
    public YearlyReportDTO getYearlyReport(@RequestParam int year) {
        return reportService.getYearlyReport(year);
    }
}
