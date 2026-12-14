# Information Security Labs 7-14

Interactive lab portal for the Information Security course (UET Lahore). Students solve each task in Python, check their answers in the portal and submit their score. Scores are saved to the instructor's Google Sheet.

| Lab | Lecture | Topic | Manual |
|---|---|---|---|
| 7 | Weeks 7 & 8 | Hash functions & digital signatures | [Lab7.md](manuals/Lab7.md) |
| 8 | Weeks 7 & 8 | Diffie-Hellman, MITM & PKI | [Lab8.md](manuals/Lab8.md) |
| 9 | Weeks 9 & 10 | Passwords, salting & TOTP | [Lab9.md](manuals/Lab9.md) |
| 10 | Weeks 9 & 10 | Access control & JWT | [Lab10.md](manuals/Lab10.md) |
| 11 | Weeks 11 & 12 | Network security & availability | [Lab11.md](manuals/Lab11.md) |
| 12 | Weeks 13 & 14 | Injection & web attacks | [Lab12.md](manuals/Lab12.md) |
| 13 | Weeks 13 & 14 | Malware, supply chain & incident response | [Lab13.md](manuals/Lab13.md) |
| 14 | Weeks 15 & 16 | Security of AI systems | [Lab14.md](manuals/Lab14.md) |

## How it works

- Each student's values are generated from their roll number, so copying answers does not work.
- 2 tries per task: full marks on the first try, half marks on the second.
- Each lab can be submitted **once** per roll number. After that it is closed on every device (the portal checks the sheet).
- Scores are saved to the **Results** sheet (score per roll number and lab, plus the answers given). To let a student redo a lab, delete their row.

## Deploy (instructor)

1. Create a Google Sheet and open **Extensions > Apps Script**.
2. Paste in `apps-script/Code.gs`, then add an HTML file named `Index` containing `apps-script/Index.html`.
3. **Deploy > New deployment > Web app**. Set Execute as: *Me* and Who has access: *Anyone*.
4. Share the `/exec` URL with students. Add `?lab=9` to the URL to open a specific lab.

`index.html` in the repo root is the same page. On GitHub Pages it runs in preview mode, so students can practise there, but scores are **not** saved.

Scoring runs in the browser, so check the Answers column in the sheet if a mark looks suspicious.
