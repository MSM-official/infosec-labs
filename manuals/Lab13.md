# Lab 13 - Malware, Supply Chain & Incident Response

**Linked lecture:** Weeks 13 & 14 · Part 3–4  
**Total marks:** 9  
**Submit on:** the lab portal (link from your instructor). Your own values are generated from your roll number.

## Theory Recap

- Supply chain: verify downloads against a signed or published hash before installing.
- Ransomware output is encrypted, so its byte entropy is close to 8 bits/byte.
- Malware hides strings with simple XOR encoding; analysts decode them.
- Never pickle.load() untrusted files: loading runs code. Keep offline backups (3-2-1).

## Setup

Python 3 standard library (`hashlib`, `hmac`, `base64`, `math`). Lab 14 also uses `numpy`.

## Tasks

The values below are a **worked example for roll number 2023-AI-000**. Open the portal to get your own values.

### Task 1 - Hash the update (2 marks)

You download an update whose content is exactly the string below. Compute its SHA-256 and enter the first 16 hex characters.

```
model-update-v2.1|2023-AI-000
```

**Python hint:**

```python
print(hashlib.sha256(content.encode()).hexdigest()[:16])
```

### Task 2 - Install or reject? (1 mark)

The vendor's signed release notes publish this hash prefix:

```
bce04fb7a2d1980b
```

Compare with your Task 1 result.

- [ ] Matches – install
- [ ] Mismatch – reject and report

### Task 3 - Entropy of a file (2 marks)

Compute the Shannon entropy (bits per symbol, 3 decimals) of this sample.

```
DDBACCBAADCBAAABBDCDADAABDDADABCCADABAAC
```

**Python hint:**

```python
import math
from collections import Counter
H = -sum(c/len(s) * math.log2(c/len(s)) for c in Counter(s).values())
print(round(H, 3))
```

### Task 4 - Decode an obfuscated string (2 marks)

A malware sample stores a string XOR-encoded with a one-byte key. Decode it.

```
key = 0x34
data = 445b435146475c5158581419515a57
```

**Python hint:**

```python
data = bytes.fromhex("...")
print(bytes(b ^ key for b in data).decode())
```

### Task 5 - Untrusted model files (1 mark)

Why is `pickle.load()` on a model downloaded from a public hub dangerous?

- [ ] Pickle files are too large
- [ ] Unpickling can run arbitrary code
- [ ] Pickle uses weak encryption
- [ ] Pickle files cannot be hashed

### Task 6 - Ransomware recovery (1 mark)

The lab GPU server is encrypted by ransomware. What makes recovery possible without paying?

- [ ] A RAID-1 mirror
- [ ] Antivirus that runs after the infection
- [ ] Offline or immutable backups (3-2-1 rule)
- [ ] A longer admin password

## Marking

- 2 tries per task: full marks on the first try, half marks on the second.
- Press **Submit score to instructor** when you finish. Your best submission is kept.
