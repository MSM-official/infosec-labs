/**
 * Information Security Labs 7-14 — Google Apps Script backend
 * Scores are written to the "Results" sheet of the spreadsheet this script is bound to.
 * Deploy: Extensions > Apps Script (from your Sheet) > paste Code.gs + Index.html
 *         > Deploy > New deployment > Web app > Execute as: Me, Access: Anyone.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Information Security Labs 7-14')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Results');
  if (!sh) {
    sh = ss.insertSheet('Results');
    sh.appendRow(['Last submitted', 'Roll No', 'Name', 'Section', 'Lab', 'Score', 'Max',
                  'Percent', 'Submissions', 'Per-task marks', 'Answers (JSON)']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function normRoll_(v) {
  var m = String(v || '').toUpperCase().replace(/\s+/g, '').match(/^2025-S-AI-(\d{1,3})$/);
  if (!m || parseInt(m[1], 10) < 1) return null;
  return '2025-S-AI-' + parseInt(m[1], 10);
}

/** Labs this roll number has already submitted (the page uses this to close them). */
function getSubmitted(roll) {
  roll = normRoll_(roll);
  if (!roll) return [];
  var data = getSheet_().getDataRange().getValues(), labs = [];
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][1]).toUpperCase() === roll) labs.push({ lab: Number(data[i][4]), score: Number(data[i][5]), max: Number(data[i][6]) });
  }
  return labs;
}

/** Called from the page with google.script.run. ONE submission per roll + lab; later ones are refused. */
function saveResult(r) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var roll = normRoll_(r.roll);
    var lab = Number(r.lab);
    var score = Number(r.score), max = Number(r.max);
    if (!roll || !lab || isNaN(score) || isNaN(max) || score < 0 || score > max) {
      throw new Error('Invalid submission');
    }
    var sh = getSheet_();
    var data = sh.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][1]).toUpperCase() === roll && Number(data[i][4]) === lab) {
        return { ok: false, closed: true, best: Number(data[i][5]), max: Number(data[i][6]) };
      }
    }
    sh.appendRow([new Date(), roll, String(r.name || ''), String(r.section || ''), lab, score, max,
                  Math.round(score / max * 1000) / 10, 1, String(r.marks || ''),
                  JSON.stringify(r.answers || {}).slice(0, 45000)]);
    return { ok: true, closed: true, best: score, max: max };
  } finally {
    lock.releaseLock();
  }
}
