# Capacity Model — dnPeople Ops — Soft Launch (early customers)

**Risk band:** CRITICAL

**Recommendation:** Critically understaffed: have 1.0, need 1.43. Throughput collapse risk per queueing theory at sustained >85% utilization. Escalate.

## Inputs
- Current FTE: 1.0
- AHT: 25.0 min
- SLA target: 120.0 min
- Shrinkage: 30.0%
- Working hours / day: 8.0
- Demand P50 / P90 / P99: 4.0 / 12.0 / 40.0 tickets/day

## Sizing Scenarios (Erlang-C, sized to P90 demand)

| Target Util | Raw FTE | Loaded FTE (post-shrinkage) | P(SLA breach @ P50) | P(SLA breach @ P90) | P(SLA breach @ P99) |
|---|---|---|---|---|---|
| 70% | 1 | 1.43 | 0.5% | 10.3% | 100.0% |
| 80% | 1 | 1.43 | 0.5% | 10.3% | 100.0% |
| 90% | 1 | 1.43 | 0.5% | 10.3% | 100.0% |

## Headroom
- Extra tickets/day before SLA breaks: 0.0
- Headroom %: 0.0%

## Canon
- Erlang (1909), Little (1961), Cleveland *Call Center Mgmt on Fast Forward*, Reinertsen *Principles of Product Development Flow*.
