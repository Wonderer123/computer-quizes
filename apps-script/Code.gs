/**
 * Google Apps Script: receives quiz results and writes them to this Google Sheet.
 * Setup steps are in README.md ("Results in Google Sheet"). Two tabs are created automatically:
 *   Attempts: one row per test attempt (score, correct, wrong, time, topic summary)
 *   Answers:  one row per question per attempt (good for pivot tables: which topic / question is weak)
 */
var ATTEMPT_HEADERS = ['Timestamp', 'Attempt ID', 'Name', 'Set', 'Mode', 'Score', 'Out of', 'Correct', 'Wrong', 'Skipped',
  'Accuracy %', 'Time taken (min)', 'Auto-submitted', 'Topic summary'];
var ANSWER_HEADERS = ['Timestamp', 'Attempt ID', 'Name', 'Set', 'Mode', 'Q No', 'Question ID', 'Topic', 'Level',
  'Question', 'Chosen', 'Correct answer', 'Result', 'Time (sec)'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var attempts = getSheet_(ss, 'Attempts', ATTEMPT_HEADERS);
    var answers = getSheet_(ss, 'Answers', ANSWER_HEADERS);

    // Ignore a result that was already saved (the page retries when the internet was off).
    if (attempts.getLastRow() > 1 &&
        attempts.getRange(2, 2, attempts.getLastRow() - 1, 1).createTextFinder(String(d.attemptId)).matchEntireCell(true).findNext()) {
      return json_({ ok: true, duplicate: true });
    }

    var ts = new Date(d.timestamp || Date.now());
    var name = clean_(d.name);
    var mode = d.mode === 'exam' ? 'Exam' : 'Practice';
    var attempted = (d.correct || 0) + (d.wrong || 0);

    attempts.appendRow([ts, clean_(d.attemptId), name, clean_(d.set), mode, d.score, d.maxScore, d.correct, d.wrong, d.skipped,
      attempted ? Math.round(d.correct / attempted * 100) : 0, Math.round((d.timeSec || 0) / 6) / 10,
      d.autoSubmitted ? 'Yes' : 'No', clean_(d.topics)]);

    var rows = (d.items || []).map(function (it) {
      return [ts, clean_(d.attemptId), name, clean_(d.set), mode, it.n, clean_(it.qid), clean_(it.topic), clean_(it.lvl),
        clean_(it.question), clean_(it.chosen), clean_(it.correct), clean_(it.result), it.sec];
    });
    if (rows.length) answers.getRange(answers.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, message: 'Quiz results endpoint is running.' });
}

function getSheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#eef0ff');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Text typed by the quiz taker must never run as a spreadsheet formula.
function clean_(v) {
  var s = v == null ? '' : String(v).slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
