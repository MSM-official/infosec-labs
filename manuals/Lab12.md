# Lab 12 - Injection & Web Attacks

**Linked lecture:** Weeks 13 & 14 · Part 1–2  
**Total marks:** 12  
**Submit on:** the lab portal (link from your instructor). Your own values are generated from your roll number.

## Theory Recap

- SQL injection: user data is pasted into the query and treated as code. Fix: parameterized queries.
- XSS: user data is rendered as HTML. Fix: encode & < > " ' on output, CSP.
- CSRF: the browser sends cookies automatically. Fix: CSRF tokens, SameSite cookies.
- Stack overflow: writing past buf[n] overwrites the saved frame pointer and then the return address.

## Setup

Python 3 standard library (`hashlib`, `hmac`, `base64`, `math`). Lab 14 also uses `numpy`.

## Tasks

The values below are a **worked example for roll number 2023-AI-000**. Open the portal to get your own values.

### Task 1 - Bypass the login (simulated) (3 marks)

This **simulated** login builds the query as shown. Enter a username that logs you in as `admin` without the password.

```
q = "SELECT * FROM users WHERE name='" + name + "' AND pw_hash='" + h + "'"
```

Only ever test injection on systems you own or have written permission to test.

**Python hint:**

```python
# Try it on your own SQLite DB:
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users(name, pw_hash)")
con.execute("INSERT INTO users VALUES('admin','x9f')")
name = input("name: ")
q = "SELECT * FROM users WHERE name='" + name + "' AND pw_hash='wrong'"
print(q); print(con.execute(q).fetchall())
```

### Task 2 - Characters to encode (2 marks)

A comment box shows raw HTML. How many characters in this comment must be HTML-encoded (any of `& < > " '`)?

```
<script>fetch("/steal?c="+document.cookie)</script>
```

**Python hint:**

```python
import html
print(sum(c in "&<>\"'" for c in s))
print(html.escape(s, quote=True))
```

### Task 3 - Reaching the return address (2 marks)

On x86-64, a function has `char buf[24]` followed directly by the 8-byte saved frame pointer and then the return address. How many bytes of input are needed to reach (start overwriting) the return address?

**Python hint:**

```python
offset = n + 8
```

### Task 4 - strcpy overflow (2 marks)

`strcpy(buf, input)` with `char buf[16]` and a 28-character input. How many bytes are written **past the end** of buf? (Remember the terminating '\0'.)

**Python hint:**

```python
print(L + 1 - n)
```

### Task 5 - Fix SQL injection (1 mark)

Which is the correct fix for SQL injection?

- [ ] Escape single quotes with a regex
- [ ] Parameterized query: cur.execute("…WHERE name=%s", (name,))
- [ ] Hash the username before the query
- [ ] Run the query over TLS

### Task 6 - Stopping CSRF (1 mark)

Which pair best stops CSRF on a marks-update form?

- [ ] Strong passwords + MFA
- [ ] Anti-CSRF token + SameSite cookies
- [ ] HTTPS + HSTS
- [ ] Input length limits + WAF

### Task 7 - Command injection (1 mark)

A web tool runs `os.system("ping -c 1 " + host)`. Which input is a command injection?

- [ ] 8.8.8.8
- [ ] uet.edu.pk
- [ ] 8.8.8.8; cat /etc/passwd
- [ ] ::1

## Marking

- 2 tries per task: full marks on the first try, half marks on the second.
- Press **Submit score to instructor** when you finish. Your best submission is kept.
