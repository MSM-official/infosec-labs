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

/** Called from the page with google.script.run. Keeps the BEST score per roll + lab. */
function saveResult(r) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var roll = String(r.roll || '').trim().toUpperCase();
    var lab = Number(r.lab);
    var score = Number(r.score), max = Number(r.max);
    if (!roll || !lab || isNaN(score) || isNaN(max) || score < 0 || score > max) {
      throw new Error('Invalid submission');
    }
    var sh = getSheet_();
    var data = sh.getDataRange().getValues();
    var row = -1;
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][1]).toUpperCase() === roll && Number(data[i][4]) === lab) { row = i + 1; break; }
    }
    var vals = [new Date(), roll, String(r.name || ''), String(r.section || ''), lab, score, max,
                Math.round(score / max * 1000) / 10, 1, String(r.marks || ''),
                JSON.stringify(r.answers || {}).slice(0, 45000)];
    if (row === -1) {
      sh.appendRow(vals);
      return { ok: true, best: score, submissions: 1 };
    }
    var prevScore = Number(data[row - 1][5]);
    var subs = Number(data[row - 1][8] || 1) + 1;
    if (score >= prevScore) {
      vals[8] = subs;
      sh.getRange(row, 1, 1, vals.length).setValues([vals]);
      return { ok: true, best: score, submissions: subs };
    }
    sh.getRange(row, 9).setValue(subs);
    return { ok: true, best: prevScore, submissions: subs };
  } finally {
    lock.releaseLock();
  }
}
