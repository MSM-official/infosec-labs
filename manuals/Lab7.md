# Lab 7 - Hash Functions & Digital Signatures

**Linked lecture:** Weeks 7 & 8 · Part 1–2 (Slides 5–28)  
**Total marks:** 10  
**Submit on:** the lab portal (link from your instructor). Your own values are generated from your roll number.

## Theory Recap

- A hash gives a fixed-size digest; a one-character change flips about half of the bits (avalanche effect).
- An n-bit hash gives only about 2^(n/2) collision resistance (birthday attack).
- Signature: s = h^d mod n with the private key; verify by checking s^e mod n = h with the public key.
- Signatures give non-repudiation; a MAC cannot, because both sides know the key.

## Setup

Python 3 standard library (`hashlib`, `hmac`, `base64`, `math`). Lab 14 also uses `numpy`.

## Tasks

The values below are a **worked example for roll number 2023-AI-000**. Open the portal to get your own values.

### Task 1 - SHA-256 fingerprint (2 marks)

Compute the SHA-256 hex digest of the string below. Enter the **first 16 hex characters**.

```
UET-2023-AI-000
```

**Python hint:**

```python
import hashlib
s = "UET-YOUR-ROLL"
print(hashlib.sha256(s.encode()).hexdigest()[:16])
```

### Task 2 - Avalanche effect (2 marks)

How many of the 256 output bits differ between SHA-256 of these two strings?

```
m1 = 2023-AI-000
m2 = 2023-AI-000!
```

**Python hint:**

```python
h1 = int(hashlib.sha256(m1.encode()).hexdigest(), 16)
h2 = int(hashlib.sha256(m2.encode()).hexdigest(), 16)
print(bin(h1 ^ h2).count("1"))
```

### Task 3 - Sign with toy RSA (2 marks)

Using the Week 6 keys n = 3233, e = 17, d = 2753, sign the hash value below. Enter s.

```
h = 85
```

**Python hint:**

```python
n, e, d = 3233, 17, 2753
s = pow(h, d, n)
print(s)
```

### Task 4 - Verify a signature (2 marks)

Bob receives signature s. Compute the value h' = s^e mod n that Bob compares with H(m) (n = 3233, e = 17).

```
s = 618
```

**Python hint:**

```python
print(pow(s, 17, 3233))
```

### Task 5 - Birthday bound (1 mark)

A hash function outputs 160 bits. A collision is expected after about 2^x hashes. Enter x.

**Python hint:**

```python
# Birthday attack: about 2 ** (n / 2) hashes
```

### Task 6 - Non-repudiation (1 mark)

Which of these gives **non-repudiation**?

- [ ] HMAC-SHA256 tag
- [ ] Digital signature (Ed25519)
- [ ] Plain SHA-256 hash
- [ ] AES-GCM authentication tag

## Marking

- 2 tries per task: full marks on the first try, half marks on the second.
- Press **Submit score to instructor** when you finish. Your best submission is kept.
