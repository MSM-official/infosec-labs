# Lab 9 - Passwords, Salting & TOTP

**Linked lecture:** Weeks 9 & 10 · Part 1–2 (Slides 5–23)  
**Total marks:** 11  
**Submit on:** the lab portal (link from your instructor). Your own values are generated from your roll number.

## Theory Recap

- Entropy of a random password = L × log2(N) bits.
- Unsalted hashes can be cracked once with a precomputed table; equal passwords give equal hashes.
- Store salted, slow hashes (PBKDF2, scrypt, bcrypt, Argon2id).
- TOTP: T = ⌊time/30⌋, code = Truncate(HMAC-SHA1(K, T)) mod 10^6.

## Setup

Python 3 standard library (`hashlib`, `hmac`, `base64`, `math`). Lab 14 also uses `numpy`.

## Tasks

The values below are a **worked example for roll number 2023-AI-000**. Open the portal to get your own values.

### Task 1 - Password entropy (2 marks)

A random password has length L over an alphabet of N symbols. Compute its entropy in bits (2 decimals).

```
L = 12   N = 26
```

**Python hint:**

```python
import math
print(round(L * math.log2(N), 2))
```

### Task 2 - Crack an unsalted hash (2 marks)

A leaked DB stores unsalted SHA-256. One user's hash starts with the prefix below. Build a table of the common passwords and find theirs.

```
prefix = 65e84be33532fb78
common = ["123456","password","pakistan@123","uet123","qwerty",
          "iloveyou","ali@2004","letmein","admin","welcome1"]
```

**Python hint:**

```python
table = {hashlib.sha256(p.encode()).hexdigest()[:16]: p for p in common}
print(table[prefix])
```

### Task 3 - Salted slow hash (PBKDF2) (2 marks)

Compute PBKDF2-HMAC-SHA256 of password `uet123` with your roll number as salt. Enter the first 16 hex characters.

```
salt = 2023-AI-000
iterations = 4000
```

**Python hint:**

```python
dk = hashlib.pbkdf2_hmac("sha256", b"uet123", salt.encode(), iterations)
print(dk.hex()[:16])
```

### Task 4 - TOTP time step (2 marks)

At Unix time t below, what is the TOTP counter T (30-second steps)?

```
t = 1765740499
```

**Python hint:**

```python
T = t // 30
```

### Task 5 - Your own authenticator (2 marks)

Compute the 6-digit TOTP code (RFC 6238, HMAC-SHA1) for secret `JBSWY3DPEHPK3PXP` at the same time t.

**Python hint:**

```python
import hmac, struct, base64
key = base64.b32decode("JBSWY3DPEHPK3PXP")
h = hmac.new(key, struct.pack(">Q", t // 30), hashlib.sha1).digest()
o = h[-1] & 0x0F
code = (struct.unpack(">I", h[o:o+4])[0] & 0x7FFFFFFF) % 10**6
print(str(code).zfill(6))
```

### Task 6 - Counting factors (1 mark)

Password + security question + PIN is how many authentication factors?

- [ ] One
- [ ] Two
- [ ] Three
- [ ] Depends on the PIN length

## Marking

- 2 tries per task: full marks on the first try, half marks on the second.
- Press **Submit score to instructor** when you finish. Your best submission is kept.
