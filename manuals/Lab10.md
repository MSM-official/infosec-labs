# Lab 10 - Access Control & JWT

**Linked lecture:** Weeks 9 & 10 · Part 3–4 (Slides 26–39)  
**Total marks:** 11  
**Submit on:** the lab portal (link from your instructor). Your own values are generated from your roll number.

## Theory Recap

- Unix permissions: r = 4, w = 2, x = 1 for owner, group and others.
- Bell-LaPadula (confidentiality): no read up, no write down.
- Biba (integrity): no read down, no write up.
- JWT = base64url(header).base64url(payload).HMAC; anyone can read the payload, only the key holder can sign it.
- IDOR: the server checks that you are logged in, but not that you own the record.

## Setup

Python 3 standard library (`hashlib`, `hmac`, `base64`, `math`). Lab 14 also uses `numpy`.

## Tasks

The values below are a **worked example for roll number 2023-AI-000**. Open the portal to get your own values.

### Task 1 - Permissions → octal (2 marks)

Convert this permission string to octal for `chmod` (3 digits).

```
rwx--x-wx
```

**Python hint:**

```python
s = "rwxr-x---"
bits = "".join("0" if c == "-" else "1" for c in s)
print(oct(int(bits, 2))[2:].zfill(3))
```

### Task 2 - Octal → permissions (2 marks)

Write the 9-character permission string for `chmod 032`.

**Python hint:**

```python
o = "750"
print("".join(("r" if int(d)&4 else "-")+("w" if int(d)&2 else "-")+("x" if int(d)&1 else "-") for d in o))
```

### Task 3 - Bell-LaPadula (1 mark)

Under **Bell-LaPadula**, a subject cleared **Confidential** tries to **read** an object labelled **Unclassified**.

- [ ] Allowed
- [ ] Denied

### Task 4 - Biba (1 mark)

Under **Biba**, a subject with integrity **Medium** tries to **write** an object with integrity **High**.

- [ ] Allowed
- [ ] Denied

### Task 5 - Sign a JWT (HS256) (2 marks)

Build a JWT with the exact JSON strings below (no spaces) and secret `lab10-secret`. Enter the **first 10 characters of the signature** part.

```
header  = {"alg":"HS256","typ":"JWT"}
payload = {"sub":"2023-AI-000","role":"student"}
```

**Python hint:**

```python
import base64, hmac, hashlib
b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=").decode()
signing_input = b64(header.encode()) + "." + b64(payload.encode())
sig = hmac.new(b"lab10-secret", signing_input.encode(), hashlib.sha256).digest()
print(b64(sig)[:10])
```

### Task 6 - Read a stolen token (2 marks)

Without the key, decode this token's payload. What is the **role**?

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyMDIzLUFJLTIxOCIsInJvbGUiOiJndWVzdCIsImV4cCI6MTc2NzIyNTYwMH0.x9Kq2LmN
```

**Python hint:**

```python
payload = token.split(".")[1]
payload += "=" * (-len(payload) % 4)
print(base64.urlsafe_b64decode(payload))
```

### Task 7 - IDOR (1 mark)

A logged-in student changes `/marks?id=2023-AI-042` to `…043` and sees a classmate's marks. The missing check is…

- [ ] Password strength
- [ ] Ownership/role check on the requested record
- [ ] TLS certificate validation
- [ ] Rate limiting

## Marking

- 2 tries per task: full marks on the first try, half marks on the second.
- Press **Submit score to instructor** when you finish. Your best submission is kept.
