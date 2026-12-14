# Lab 8 - Diffie-Hellman, MITM & PKI

**Linked lecture:** Weeks 7 & 8 · Part 3–4 (Slides 31–46)  
**Total marks:** 12  
**Submit on:** the lab portal (link from your instructor). Your own values are generated from your roll number.

## Theory Recap

- Alice sends A = g^a mod p and Bob sends B = g^b mod p; both compute K = g^(ab) mod p.
- Eve sees g, p, A and B, but must solve the discrete log to find a.
- Unauthenticated DH falls to man-in-the-middle; TLS signs the DH values with a certified key.
- Ephemeral DH gives forward secrecy, which is why TLS 1.3 removed RSA key transport.

## Setup

Python 3 standard library (`hashlib`, `hmac`, `base64`, `math`). Lab 14 also uses `numpy`.

## Tasks

The values below are a **worked example for roll number 2023-AI-000**. Open the portal to get your own values.

### Task 1 - Alice's public value (2 marks)

Diffie-Hellman with p = 23, g = 5.

```
a = 11   b = 16
```

Compute A = g^a mod p.

**Python hint:**

```python
p, g = 23, 5
A = pow(g, a, p)
```

### Task 2 - Bob's public value (2 marks)

Same values. Compute B = g^b mod p.

**Python hint:**

```python
B = pow(g, b, p)
```

### Task 3 - Shared key (2 marks)

Compute the shared key K (check that pow(B, a, p) == pow(A, b, p)).

**Python hint:**

```python
K = pow(B, a, p)
print(K, pow(A, b, p))
```

### Task 4 - Eve's brute force (2 marks)

Eve sees p = 101, g = 2 and Alice's value below. Find Alice's secret a (smallest a ≥ 1 with g^a mod p = A).

```
A = 75
```

**Python hint:**

```python
for a in range(1, 101):
    if pow(2, a, 101) == A:
        print(a); break
```

### Task 5 - Man-in-the-middle (2 marks)

Back to p = 23, g = 5 and your a from Task 1. Eve replaces Bob's value with g^m mod p.

```
m = 7
```

Which key do Alice and Eve now share?

**Python hint:**

```python
M = pow(5, m, 23)
K_AE = pow(M, a, 23)
```

### Task 6 - Forward secrecy (1 mark)

Why did TLS 1.3 remove RSA key transport?

- [ ] RSA is too slow for handshakes
- [ ] A stolen server key could decrypt all recorded past sessions
- [ ] RSA keys cannot be put in certificates
- [ ] Browsers no longer support RSA signatures

### Task 7 - What is a certificate? (1 mark)

An X.509 certificate is mainly…

- [ ] The server's private key, encrypted by the CA
- [ ] A CA's signature binding a name to a public key
- [ ] A shared secret between browser and server
- [ ] A hash of the website's HTML

## Marking

- 2 tries per task: full marks on the first try, half marks on the second.
- Press **Submit score to instructor** when you finish. Your best submission is kept.
