package com.cocomo.service;

import org.springframework.stereotype.Service;

@Service
public class CocomoService {

    // Basic COCOMO Constants
    private static final double ORGANIC_A      = 2.4,  ORGANIC_B      = 1.05, ORGANIC_C      = 2.5, ORGANIC_D      = 0.38;
    private static final double SEMI_A         = 3.0,  SEMI_B         = 1.12, SEMI_C         = 2.5, SEMI_D         = 0.35;
    private static final double EMBEDDED_A     = 3.6,  EMBEDDED_B     = 1.20, EMBEDDED_C     = 2.5, EMBEDDED_D     = 0.32;

    private static final double COST_PER_PERSON_MONTH = 8000.0;

    public record CocomoResult(
        double effort,
        double developmentTime,
        int teamSize,
        double estimatedCost
    ) {}

    public CocomoResult calculate(String projectType, double kloc) {
        double a, b, c, d;

        switch (projectType.toUpperCase().replace("-", "_")) {
            case "SEMI_DETACHED" -> { a = SEMI_A;     b = SEMI_B;     c = SEMI_C;     d = SEMI_D;     }
            case "EMBEDDED"      -> { a = EMBEDDED_A; b = EMBEDDED_B; c = EMBEDDED_C; d = EMBEDDED_D; }
            default              -> { a = ORGANIC_A;  b = ORGANIC_B;  c = ORGANIC_C;  d = ORGANIC_D;  }
        }

        double effort  = round2(a * Math.pow(kloc, b));
        double devTime = round2(c * Math.pow(effort, d));
        int teamSize   = (int) Math.ceil(effort / devTime);
        double cost    = round2(effort * COST_PER_PERSON_MONTH);

        return new CocomoResult(effort, devTime, teamSize, cost);
    }

    private double round2(double val) {
        return Math.round(val * 100.0) / 100.0;
    }
}
