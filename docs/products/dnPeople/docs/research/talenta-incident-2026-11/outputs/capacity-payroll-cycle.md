# Capacity Model — dnPeople Ops — 20 paying tenants (payroll week)

**Risk band:** CRITICAL

**Recommendation:** Critically understaffed: have 1.0, need 5.13. Throughput collapse risk per queueing theory at sustained >85% utilization. Escalate.

## Inputs
- Current FTE: 1.0
- AHT: 30.0 min
- SLA target: 60.0 min
- Shrinkage: 22.0%
- Working hours / day: 8.0
- Demand P50 / P90 / P99: 18.0 / 45.0 / 110.0 tickets/day

## Sizing Scenarios (Erlang-C, sized to P90 demand)

| Target Util | Raw FTE | Loaded FTE (post-shrinkage) | P(SLA breach @ P50) | P(SLA breach @ P90) | P(SLA breach @ P99) |
|---|---|---|---|---|---|
| 70% | 5 | 6.41 | 0.0% | 0.2% | 100.0% |
| 80% | 4 | 5.13 | 0.0% | 4.0% | 100.0% |
| 90% | 4 | 5.13 | 0.0% | 4.0% | 100.0% |

## Headroom
- Extra tickets/day before SLA breaks: 0.0
- Headroom %: 0.0%

## Canon
- Erlang (1909), Little (1961), Cleveland *Call Center Mgmt on Fast Forward*, Reinertsen *Principles of Product Development Flow*.
