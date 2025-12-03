package com.lab.dto;

import lombok.Data;
import java.util.List;

@Data
public class BillingDTO {

    private Long id;

    private Long patientId;

    private List<Long> testIds;      // Selected test IDs from UI

    private double totalAmount;

    private double discount;

    private double netAmount;

    private String billingDate;
}
