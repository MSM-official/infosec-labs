# Lab 11 - Network Security & Availability

**Linked lecture:** Weeks 11 & 12 · Part 1–4  
**Total marks:** 13  
**Submit on:** the lab portal (link from your instructor). Your own values are generated from your roll number.

## Theory Recap

- Layer attacks: ARP spoofing (L2), IP spoofing (L3), port scanning (L4), DNS spoofing (L7).
- Amplification factor = response size ÷ request size.
- IDS base-rate problem: with rare attacks, most alerts are false alarms.
- A = MTBF / (MTBF + MTTR). Redundant parts in parallel: 1 − (1 − A)^k.

## Setup

Python 3 standard library (`hashlib`, `hmac`, `base64`, `math`). Lab 14 also uses `numpy`.

## Tasks

The values below are a **worked example for roll number 2023-AI-000**. Open the portal to get your own values.

### Task 1 - Availability (2 marks)

A server has the MTBF and MTTR below (hours). Compute availability A in percent (3 decimals).

```
MTBF = 2113 h   MTTR = 21 h
```

**Python hint:**

```python
A = MTBF / (MTBF + MTTR)
print(round(A * 100, 3))
```

### Task 2 - Downtime budget (2 marks)

An SLA promises 99.5% availability. How many **minutes** of downtime per (365-day) year is that? (1 decimal)

**Python hint:**

```python
print(round(365 * 24 * 60 * (1 - A / 100), 1))
```

### Task 3 - Redundancy (2 marks)

2 identical web servers run in parallel behind a load balancer; each has 91% availability. What is the combined availability in percent (2 decimals)?

**Python hint:**

```python
A = 1 - (1 - a) ** k   # a as a fraction
```

### Task 4 - DNS amplification (2 marks)

A spoofed DNS query of 63 bytes triggers a 2662-byte response to the victim. What is the amplification factor (1 decimal)?

**Python hint:**

```python
print(round(response / request, 1))
```

### Task 5 - IDS base-rate problem (2 marks)

1 in 100000 connections is an attack. The IDS detects 99% of attacks and has a false-positive rate of 1%. If it raises an alert, what is the probability (in %, 2 decimals) that it is a real attack?

**Python hint:**

```python
p = 1 / N
print(round(100 * 0.99 * p / (0.99 * p + fpr * (1 - p)), 2))
```

### Task 6 - Firewall rule matching (2 marks)

First-match firewall:

```
1  ALLOW  tcp  any          → 443
2  ALLOW  tcp  10.0.0.0/8   → 22
3  DENY   tcp  any          → 22
4  ALLOW  udp  any          → 53
5  DENY   any  any          → any
```

Which rule number decides this packet?

```
TCP 10.2.3.4 → port 3306
```

**Python hint:**

```python
# Go through the rules top to bottom; the first one that matches wins
```

### Task 7 - ARP spoofing (1 mark)

ARP spoofing attacks which layer, and which CIA properties?

- [ ] Layer 2 (link) – confidentiality and integrity
- [ ] Layer 3 (network) – availability only
- [ ] Layer 4 (transport) – reconnaissance
- [ ] Layer 7 (application) – availability only

## Marking

- 2 tries per task: full marks on the first try, half marks on the second.
- Press **Submit score to instructor** when you finish. Your best submission is kept.
