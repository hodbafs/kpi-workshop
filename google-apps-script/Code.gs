/**
 * BAFS KPI Workshop 2027 — Google Apps Script Backend & JSON API
 * ผูกกับ Google Sheet: BAFS KPI Workshop 2027 — Pre-work & Canvas Log
 * ID: 1Xw-X5XuvFT0S4KBONULqixcM7U1M3atZGOnYu-tUc24
 */

const SS_ID = '1Xw-X5XuvFT0S4KBONULqixcM7U1M3atZGOnYu-tUc24';

function getSS() {
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SS_ID);
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  if (e && e.parameter && e.parameter.api === 'summary') {
    return jsonOut({
      ok: true,
      directors: getInitialData().directors,
      canvases: getCanvasData()
    });
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('BAFS KPI Workshop 2027 — Pre-work Online Form')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const body = JSON.parse(raw);

    if (body.action === 'submitPrework') {
      const res = submitPrework(body.data || {});
      return jsonOut(res);
    }
    if (body.action === 'submitCanvas') {
      const res = submitCanvas(body.data || {});
      return jsonOut(res);
    }
    return jsonOut({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}

function getInitialData() {
  const ss = getSS();
  const summarySheet = ss.getSheetByName('Latest_16_Summary');
  const values = summarySheet.getDataRange().getValues();
  const rows = [];

  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    if (!r[0]) continue;
    rows.push({
      dept: String(r[0]).trim(),
      name: String(r[1]).trim(),
      position: String(r[2]).trim(),
      side: String(r[3]).trim(),
      status: String(r[4] || 'Pending').trim(),
      lastUpdated: r[5] ? String(r[5]) : '',
      q1: String(r[6] || ''),
      q2: String(r[7] || ''),
      q3Codes: String(r[8] || ''),
      q3Other: String(r[9] || ''),
      q4Type: String(r[10] || 'Give & Take'),
      q4Desc: String(r[11] || ''),
      q3GiveTake: String(r[12] || ''),
      q5: String(r[12] || ''),
      q6: String(r[13] || '')
    });
  }
  return { directors: rows };
}

function getCanvasData() {
  const ss = getSS();
  const sheet = ss.getSheetByName('KPI_Canvas_Log');
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  const list = [];
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    if (!r[4]) continue;
    list.push({
      id: 'gs-cv-' + i,
      timestamp: String(r[0] || ''),
      round: String(r[1] || 'R2'),
      group: String(r[2] || ''),
      topic: String(r[3] || ''),
      kpiName: String(r[4] || ''),
      formula: String(r[5] || ''),
      target: String(r[6] || ''),
      owner: String(r[7] || ''),
      coOwners: String(r[8] || '').split(',').map(s => s.trim()).filter(Boolean),
      split: String(r[9] || ''),
      source: String(r[10] || ''),
      corpTag: String(r[11] || ''),
      action90: String(r[12] || '')
    });
  }
  return list.reverse();
}

function submitPrework(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getSS();
    const tz = 'Asia/Bangkok';
    const nowStr = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');

    const logSheet = ss.getSheetByName('Prework_Log');
    const summarySheet = ss.getSheetByName('Latest_16_Summary');
    const codesStr = Array.isArray(payload.q3Codes) ? payload.q3Codes.join(', ') : String(payload.q3Codes || '');
    const gtJsonStr = payload.q3GiveTake && typeof payload.q3GiveTake === 'object'
      ? JSON.stringify(payload.q3GiveTake)
      : String(payload.q3GiveTake || payload.q5 || '');
    const gtSummaryStr = String(payload.q4Desc || '');

    logSheet.appendRow([
      nowStr,
      payload.dept,
      payload.name,
      payload.position,
      payload.q1,
      payload.q2,
      codesStr,
      payload.q3Other || '',
      payload.q4Type || 'Give & Take',
      gtSummaryStr,
      gtJsonStr,
      payload.q6 || ''
    ]);

    const summaryValues = summarySheet.getDataRange().getValues();
    for (let i = 1; i < summaryValues.length; i++) {
      if (String(summaryValues[i][0]).trim() === String(payload.dept).trim()) {
        const rowNum = i + 1;
        summarySheet.getRange(rowNum, 5, 1, 10).setValues([[
          'Submitted',
          nowStr,
          payload.q1,
          payload.q2,
          codesStr,
          payload.q3Other || '',
          payload.q4Type || 'Give & Take',
          gtSummaryStr,
          gtJsonStr,
          payload.q6 || ''
        ]]);
        break;
      }
    }

    return { ok: true, timestamp: nowStr, directors: getInitialData().directors };
  } finally {
    lock.releaseLock();
  }
}

function submitCanvas(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getSS();
    const nowStr = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');
    const canvasSheet = ss.getSheetByName('KPI_Canvas_Log');
    canvasSheet.appendRow([
      nowStr,
      payload.round,
      payload.group,
      payload.topic,
      payload.kpiName,
      payload.formula,
      payload.target,
      payload.owner,
      Array.isArray(payload.coOwners) ? payload.coOwners.join(', ') : String(payload.coOwners || ''),
      payload.split,
      payload.source || payload.dataSource || '',
      payload.corpTag || '',
      payload.action90 || ''
    ]);
    return { ok: true, timestamp: nowStr, canvases: getCanvasData() };
  } finally {
    lock.releaseLock();
  }
}
