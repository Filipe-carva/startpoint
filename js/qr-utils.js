// Utilitarios QR Code, Scanner e Exportacao Excel/CSV: START POINT 2.0 (AAUMinho)
// Carregamento on-demand de bibliotecas leves via CDN (qrcode, jsQR, SheetJS) com fallback offline
(function initStartPointQrUtils(global) {
  'use strict';

  const CDN = {
    qrcode: 'js/vendor/qrcode.js',
    jsqr: 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js',
    exceljs: 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js',
    xlsx: 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'
  };

  const scriptPromises = new Map();

  function loadScriptOnce(url, getGlobal) {
    const existing = typeof getGlobal === 'function' ? getGlobal() : null;
    if (existing) return Promise.resolve(existing);
    if (scriptPromises.has(url)) return scriptPromises.get(url);

    const promise = new Promise((resolve, reject) => {
      if (!global.document || !global.document.head) {
        reject(new Error('DOM indisponível para carregar biblioteca externa.'));
        return;
      }
      const script = global.document.createElement('script');
      script.src = url;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.onload = () => {
        const loaded = typeof getGlobal === 'function' ? getGlobal() : true;
        if (loaded) resolve(loaded);
        else reject(new Error(`Biblioteca não ficou disponível após carregar ${url}`));
      };
      script.onerror = () => {
        scriptPromises.delete(url);
        reject(new Error(`Falha ao carregar ${url}`));
      };
      global.document.head.appendChild(script);
    });

    scriptPromises.set(url, promise);
    return promise;
  }

  function encodeUniversalQr(user) {
    const u = user && typeof user === 'object' ? user : {};
    return `SP2|PASS|${String(u.uid || '').trim()}|${String(u.studentNumber || '').trim().toUpperCase()}`;
  }

  function encodePersonalQr(user) {
    return encodeUniversalQr(user);
  }

  function encodeActivityQr(user, activityId) {
    const u = user && typeof user === 'object' ? user : {};
    const actId = String(activityId || '').trim();
    return `SP2|ACT|${String(u.uid || '').trim()}|${String(u.studentNumber || '').trim().toUpperCase()}|${actId}`;
  }

  function parseQrPayload(rawText) {
    const raw = String(rawText || '').trim();
    if (!raw) {
      return { kind: 'empty', uid: '', studentNumber: '', activityId: '', raw: '' };
    }

    if (raw.startsWith('SP2|PASS|')) {
      const parts = raw.split('|');
      return {
        kind: 'universal',
        uid: String(parts[2] || '').trim(),
        studentNumber: String(parts[3] || '').trim().toUpperCase(),
        activityId: '',
        raw
      };
    }

    if (raw.startsWith('SP2|ACT|')) {
      const parts = raw.split('|');
      return {
        kind: 'activity',
        uid: String(parts[2] || '').trim(),
        studentNumber: String(parts[3] || '').trim().toUpperCase(),
        activityId: String(parts.slice(4).join('|') || '').trim(),
        raw
      };
    }

    if (raw.startsWith('SP2|USER|')) {
      const parts = raw.split('|');
      return {
        kind: 'user',
        uid: String(parts[2] || '').trim(),
        studentNumber: String(parts[3] || '').trim().toUpperCase(),
        activityId: '',
        raw
      };
    }

    // Formato legado SP-A104582 ou SP-A104582-ACTID
    if (/^SP-/i.test(raw)) {
      const rest = raw.slice(3).trim();
      const firstDash = rest.indexOf('-');
      if (firstDash > 0) {
        return {
          kind: 'legacy',
          uid: '',
          studentNumber: rest.slice(0, firstDash).trim().toUpperCase(),
          activityId: rest.slice(firstDash + 1).trim(),
          raw
        };
      }
      return {
        kind: 'legacy',
        uid: '',
        studentNumber: rest.toUpperCase(),
        activityId: '',
        raw
      };
    }

    // Numero de aluno direto (ex: A104582, PG51230, E12345)
    return {
      kind: 'studentNumber',
      uid: '',
      studentNumber: raw.toUpperCase(),
      activityId: '',
      raw
    };
  }

  function renderFallback(containerEl, text) {
    containerEl.textContent = '';
    const box = global.document.createElement('div');
    box.className = 'qr-fallback';
    const note = global.document.createElement('p');
    note.textContent = 'Código QR indisponível offline. Apresenta o código abaixo:';
    const codeEl = global.document.createElement('code');
    codeEl.textContent = String(text || '');
    box.appendChild(note);
    box.appendChild(codeEl);
    containerEl.appendChild(box);
  }

  async function renderQrInto(containerEl, text, size) {
    if (!containerEl) return false;
    const payload = String(text || '').trim();
    const px = Number.isFinite(Number(size)) && Number(size) > 0 ? Math.round(Number(size)) : 188;

    try {
      const qrFactory = await loadScriptOnce(CDN.qrcode, () => (typeof global.qrcode === 'function' ? global.qrcode : null));
      if (typeof qrFactory !== 'function') {
        renderFallback(containerEl, payload);
        return false;
      }
      const qr = qrFactory(0, 'M');
      qr.addData(payload);
      qr.make();

      const count = qr.getModuleCount();
      const quiet = 4;
      const cell = Math.max(2, Math.floor(px / (count + quiet * 2)));
      const canvasSize = (count + quiet * 2) * cell;
      const canvas = global.document.createElement('canvas');
      canvas.width = canvasSize;
      canvas.height = canvasSize;
      canvas.style.width = `${px}px`;
      canvas.style.height = `${px}px`;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fdfcff';
      ctx.fillRect(0, 0, canvasSize, canvasSize);
      ctx.fillStyle = '#1b1538';
      for (let r = 0; r < count; r += 1) {
        for (let c = 0; c < count; c += 1) {
          if (qr.isDark(r, c)) {
            ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
          }
        }
      }
      canvas.setAttribute('aria-label', `Código QR: ${payload}`);
      containerEl.textContent = '';
      containerEl.appendChild(canvas);
      return true;
    } catch (_err) {
      renderFallback(containerEl, payload);
      return false;
    }
  }

  async function loadJsQr() {
    try {
      return await loadScriptOnce(CDN.jsqr, () => (typeof global.jsQR === 'function' ? global.jsQR : null));
    } catch (_err) {
      return null;
    }
  }

  function sanitizeCsvCell(val) {
    if (val === undefined || val === null) return '';
    let str = Array.isArray(val) ? val.join(', ') : String(val);
    // Evitar injecao de formulas no Excel mantendo numeros/sinais simples seguros
    if (/^[=@\t\r]/.test(str)) {
      str = `'${str}`;
    }
    str = str.replace(/\r\n|\r|\n/g, ' ');
    if (str.includes(';') || str.includes('"')) {
      str = `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function ensureExtension(filename, ext) {
    const clean = String(filename || 'export').replace(/[^a-zA-Z0-9._-]/g, '_');
    return clean.toLowerCase().endsWith(ext) ? clean : `${clean}${ext}`;
  }

  function triggerBlobDownload(blob, filename) {
    const url = global.URL.createObjectURL(blob);
    const link = global.document.createElement('a');
    link.href = url;
    link.download = filename;
    global.document.body.appendChild(link);
    link.click();
    global.document.body.removeChild(link);
    setTimeout(() => {
      global.URL.revokeObjectURL(url);
    }, 1000);
  }

  function exportCsv(filename, headers, rows) {
    const safeName = ensureExtension(filename || 'startpoint-inscritos', '.csv');
    const lines = [];
    if (Array.isArray(headers) && headers.length) {
      lines.push(headers.map(sanitizeCsvCell).join(';'));
    }
    (Array.isArray(rows) ? rows : []).forEach((row) => {
      const cells = Array.isArray(row) ? row : [];
      lines.push(cells.map(sanitizeCsvCell).join(';'));
    });
    const csvContent = `\uFEFF${lines.join('\r\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    triggerBlobDownload(blob, safeName);
    return { ok: true, format: 'csv', filename: safeName };
  }

  function formatDatePt(raw) {
    if (!raw) return '';
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toLocaleString('pt-PT');
  }

  const EXPORT_HEADERS = [
    'N.º',
    'Nome do Aluno',
    'N.º de Aluno',
    'Email',
    'Idade',
    'Curso',
    'Atividade',
    'Campus / Local',
    'Estado de Inscrição',
    'Presença / Check-in',
    'Data de Inscrição',
    'Data/Hora Check-in',
    'Pontos Passaporte'
  ];

  function buildUnifiedExportRows({ users, registrations, checkins }) {
    const safeUsers = Array.isArray(users) ? users : [];
    const safeRegs = Array.isArray(registrations) ? registrations : [];
    const safeCheckins = Array.isArray(checkins) ? checkins : [];

    const userByUid = new Map();
    const userByEmail = new Map();
    const userByNumber = new Map();
    safeUsers.forEach((u) => {
      if (!u) return;
      if (u.uid) userByUid.set(String(u.uid), u);
      if (u.email) userByEmail.set(String(u.email).trim().toLowerCase(), u);
      if (u.studentNumber) userByNumber.set(String(u.studentNumber).trim().toUpperCase(), u);
    });

    const checkinByKey = new Map();
    safeCheckins.forEach((c) => {
      if (!c) return;
      const actId = String(c.targetId || c.activityId || '').trim();
      if (c.studentUid && actId) checkinByKey.set(`${c.studentUid}::${actId}`, c);
      if (c.studentNumber && actId) checkinByKey.set(`${String(c.studentNumber).trim().toUpperCase()}::${actId}`, c);
    });

    const findUser = (uid, email, number) => {
      if (uid && userByUid.has(String(uid))) return userByUid.get(String(uid));
      const em = String(email || '').trim().toLowerCase();
      if (em && userByEmail.has(em)) return userByEmail.get(em);
      const num = String(number || '').trim().toUpperCase();
      if (num && userByNumber.has(num)) return userByNumber.get(num);
      return null;
    };

    const rows = [];
    const seenUids = new Set();

    safeRegs.forEach((r) => {
      if (!r) return;
      const uid = String(r.uid || r.studentUid || '');
      const email = String(r.studentEmail || r.email || '');
      const num = String(r.studentNumber || '').trim().toUpperCase();
      const user = findUser(uid, email, num);
      if (user && user.uid) seenUids.add(String(user.uid));
      if (uid) seenUids.add(uid);

      const actId = String(r.activityId || '').trim();
      const ci = (uid && actId && checkinByKey.get(`${uid}::${actId}`))
        || (num && actId && checkinByKey.get(`${num}::${actId}`))
        || null;

      const isCheckedIn = Boolean(r.checkedIn || ci);
      const rawStatus = String(r.status || '').toLowerCase();
      let statusLabel = 'Inscrito';
      if (rawStatus === 'cancelled' || rawStatus === 'cancelado') statusLabel = 'Cancelado';
      else if (rawStatus === 'confirmed' || rawStatus === 'confirmado' || isCheckedIn) statusLabel = 'Confirmado';

      const campusLocal = [r.city, r.location].filter(Boolean).join(' - ') || (r.city || r.location || '');
      const pts = user && Number.isFinite(Number(user.points))
        ? Number(user.points)
        : (ci && Number.isFinite(Number(ci.pointsAwarded)) ? Number(ci.pointsAwarded) : 0);

      rows.push([
        rows.length + 1,
        (user && user.name) || r.studentName || 'Estudante',
        (user && user.studentNumber) || num || 'N/A',
        (user && user.email) || email,
        (user && user.age) || r.age || '',
        (user && user.course) || r.course || '',
        r.activityTitle || actId || 'Atividade START POINT',
        campusLocal,
        statusLabel,
        isCheckedIn ? 'Presente' : 'Por validar',
        formatDatePt(r.createdAt),
        isCheckedIn ? formatDatePt((ci && ci.checkedInAt) || r.checkedInAt) : '',
        pts
      ]);
    });

    // Incluir estudantes que ainda nao tem inscricoes em atividades para nenhum aluno ficar de fora
    safeUsers.forEach((u) => {
      if (!u || (u.uid && seenUids.has(String(u.uid)))) return;
      if (u.isAdmin && safeRegs.length > 0) return;
      rows.push([
        rows.length + 1,
        u.name || 'Estudante',
        u.studentNumber || 'N/A',
        u.email || '',
        u.age || '',
        u.course || '',
        'Sem inscrição em atividade',
        '',
        'Inscrito',
        'Por validar',
        formatDatePt(u.createdAt),
        '',
        Number.isFinite(Number(u.points)) ? Number(u.points) : 0
      ]);
    });

    return rows;
  }

  function applyStartPointSheetStyling(ws, title, subtitle, headers, rows, colWidths) {
    const colCount = headers.length;
    const purpleMain = 'FF362B70';
    const purpleSub = 'FF4B3B96';
    const zebraFill = 'FFF4F2FB';
    const borderColor = 'FFD6D2EA';
    const inkColor = 'FF1B1538';
    const mutedColor = 'FF5C557D';
    const greenBg = 'FFE6F6EF';
    const greenText = 'FF0D7A52';
    const amberBg = 'FFFDF4E3';
    const amberText = 'FF8F5600';

    const thinBorder = {
      top: { style: 'thin', color: { argb: borderColor } },
      left: { style: 'thin', color: { argb: borderColor } },
      bottom: { style: 'thin', color: { argb: borderColor } },
      right: { style: 'thin', color: { argb: borderColor } }
    };

    // Linha 1: Titulo institucional
    const titleRow = ws.addRow([title]);
    ws.mergeCells(1, 1, 1, colCount);
    titleRow.height = 36;
    const tCell = titleRow.getCell(1);
    tCell.font = { name: 'Calibri', size: 16, bold: true, color: { argb: 'FFFFFFFF' } };
    tCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: purpleMain } };
    tCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };

    // Linha 2: Subtitulo com data de geracao e total de registos
    const subRow = ws.addRow([subtitle]);
    ws.mergeCells(2, 1, 2, colCount);
    subRow.height = 24;
    const sCell = subRow.getCell(1);
    sCell.font = { name: 'Calibri', size: 10, italic: true, color: { argb: 'FFEDE9FA' } };
    sCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: purpleSub } };
    sCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };

    // Linha 3: Cabecalhos das colunas
    const headerRow = ws.addRow(headers);
    headerRow.height = 28;
    headerRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
      const hdr = headers[colNumber - 1] || '';
      const isCenteredHdr = ['N.º', 'N.º de Aluno', 'Idade', 'Estado de Inscrição', 'Presença / Check-in', 'Pontos Passaporte', 'Pontos'].includes(hdr);
      cell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: purpleMain } };
      cell.alignment = { vertical: 'middle', horizontal: isCenteredHdr ? 'center' : 'left', wrapText: true, indent: isCenteredHdr ? 0 : 1 };
      cell.border = thinBorder;
    });

    // Linhas de dados com zebra suave em lavanda
    rows.forEach((rowVals, idx) => {
      const r = ws.addRow(rowVals);
      r.height = 24;
      const isZebra = idx % 2 === 1;
      const bg = isZebra ? zebraFill : 'FFFFFFFF';
      r.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        const hdr = headers[colNumber - 1] || '';
        const isCentered = ['N.º', 'N.º de Aluno', 'Idade', 'Estado de Inscrição', 'Pontos Passaporte', 'Pontos'].includes(hdr);
        cell.font = { name: 'Calibri', size: 10, color: { argb: inkColor } };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
        cell.border = thinBorder;
        cell.alignment = {
          vertical: 'middle',
          horizontal: isCentered ? 'center' : 'left',
          indent: isCentered ? 0 : 1,
          wrapText: hdr === 'Atividade' || hdr === 'Curso' || hdr === 'Campus / Local'
        };

        const strVal = String(cell.value || '');
        if (hdr === 'Presença / Check-in') {
          if (strVal === 'Presente') {
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: greenBg } };
            cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: greenText } };
            cell.alignment = { vertical: 'middle', horizontal: 'center' };
          } else {
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: amberBg } };
            cell.font = { name: 'Calibri', size: 10, color: { argb: amberText } };
            cell.alignment = { vertical: 'middle', horizontal: 'center' };
          }
        } else if (hdr === 'Estado de Inscrição' && strVal === 'Confirmado') {
          cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: greenText } };
        } else if (strVal === 'Sem inscrição em atividade') {
          cell.font = { name: 'Calibri', size: 10, italic: true, color: { argb: mutedColor } };
        }
      });
    });

    // Linha de resumo / totais quando aplicavel
    const presIdx = headers.indexOf('Presença / Check-in');
    const ptsIdx = headers.indexOf('Pontos Passaporte');
    if (rows.length > 0 && presIdx >= 0) {
      const totalPresent = rows.filter((row) => String(row[presIdx] || '') === 'Presente').length;
      const totalPts = ptsIdx >= 0 ? rows.reduce((sum, row) => sum + (Number(row[ptsIdx]) || 0), 0) : 0;
      const summaryVals = new Array(colCount).fill('');
      summaryVals[0] = 'Total';
      summaryVals[1] = `${rows.length} registo(s)`;
      summaryVals[presIdx] = `${totalPresent} presente(s)`;
      if (ptsIdx >= 0) summaryVals[ptsIdx] = totalPts;
      const sumRow = ws.addRow(summaryVals);
      sumRow.height = 24;
      sumRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: purpleMain } };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEDE9FA' } };
        cell.border = {
          top: { style: 'medium', color: { argb: purpleSub } },
          bottom: { style: 'medium', color: { argb: purpleMain } },
          left: { style: 'thin', color: { argb: borderColor } },
          right: { style: 'thin', color: { argb: borderColor } }
        };
        cell.alignment = {
          vertical: 'middle',
          horizontal: (colNumber === 1 || colNumber - 1 === presIdx || colNumber - 1 === ptsIdx) ? 'center' : 'left',
          indent: colNumber === 2 ? 1 : 0
        };
      });
    }

    // Larguras confortaveis de coluna
    colWidths.forEach((w, i) => {
      const col = ws.getColumn(i + 1);
      col.width = Math.max(w, 8);
    });

    // Configuracao de pagina horizontal para impressao/PDF
    ws.pageSetup = {
      orientation: 'landscape',
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: { left: 0.35, right: 0.35, top: 0.45, bottom: 0.45, header: 0.2, footer: 0.2 }
    };

    // Congelar linhas de cabecalho (linhas 1-3) e aplicar auto-filtro na linha 3
    ws.views = [{ state: 'frozen', ySplit: 3 }];
    ws.autoFilter = {
      from: { row: 3, column: 1 },
      to: { row: 3, column: colCount }
    };
  }

  async function exportExcelWorkbook({ users, registrations, checkins, applications, filename, prebuiltRows }) {
    const safeUsers = Array.isArray(users) ? users : [];
    const safeRegs = Array.isArray(registrations) ? registrations : [];
    const safeCheckins = Array.isArray(checkins) ? checkins : [];
    const safeApps = Array.isArray(applications) ? applications : [];

    const mainRows = Array.isArray(prebuiltRows)
      ? prebuiltRows
      : buildUnifiedExportRows({ users: safeUsers, registrations: safeRegs, checkins: safeCheckins });

    const generatedLabel = new Date().toLocaleString('pt-PT');
    const mainSubtitle = `Gerado em ${generatedLabel} | Total de registos: ${mainRows.length}`;

    const studentHeaders = [
      'N.º', 'Nome do Aluno', 'Idade', 'N.º de Aluno', 'Email', 'Curso',
      'Áreas de Interesse', 'Inscrições', 'Presenças', 'Pontos Passaporte', 'Data de Registo'
    ];
    const regsCountByUid = new Map();
    safeRegs.forEach((r) => {
      const key = String(r.uid || r.studentEmail || '');
      if (key) regsCountByUid.set(key, (regsCountByUid.get(key) || 0) + 1);
    });
    const checkinsCountByUid = new Map();
    safeCheckins.forEach((c) => {
      const key = String(c.studentUid || c.studentEmail || '');
      if (key) checkinsCountByUid.set(key, (checkinsCountByUid.get(key) || 0) + 1);
    });
    const studentRows = safeUsers.map((u, idx) => [
      idx + 1,
      u.name || '',
      u.age || '',
      u.studentNumber || '',
      u.email || '',
      u.course || '',
      Array.isArray(u.interests) ? u.interests.join(', ') : '',
      regsCountByUid.get(u.uid) || (Array.isArray(u.enrolledActivities) ? u.enrolledActivities.length : 0),
      checkinsCountByUid.get(u.uid) || (Array.isArray(u.checkedInActivities) ? u.checkedInActivities.length : 0),
      Number.isFinite(Number(u.points)) ? Number(u.points) : 0,
      formatDatePt(u.createdAt)
    ]);

    const appHeaders = [
      'N.º', 'Nome do Aluno', 'N.º de Aluno', 'Email', 'Curso',
      'Entidade', 'Vaga', 'Cidade', 'Estado', 'Data'
    ];
    const appRows = safeApps.map((a, idx) => [
      idx + 1,
      a.studentName || '',
      a.studentNumber || '',
      a.studentEmail || '',
      a.course || '',
      a.company || '',
      a.role || '',
      a.city || '',
      a.status || 'submitted',
      formatDatePt(a.createdAt)
    ]);

    const outName = ensureExtension(filename || 'startpoint-inscritos', '.xlsx');

    // 1) Tentar ExcelJS para .xlsx real totalmente estilizado (cores, zebra, bordas, freeze, autoFilter)
    try {
      const excelJs = await loadScriptOnce(CDN.exceljs, () => global.ExcelJS || null);
      if (!excelJs || typeof excelJs.Workbook !== 'function') {
        throw new Error('ExcelJS indisponível.');
      }

      const wb = new excelJs.Workbook();
      wb.creator = 'START POINT AAUMinho';
      wb.created = new Date();

      const wsMain = wb.addWorksheet('Inscrições e Presenças', {
        properties: { tabColor: { argb: 'FF362B70' } }
      });
      applyStartPointSheetStyling(
        wsMain,
        'START POINT AAUMinho: Inscrições e Presenças',
        mainSubtitle,
        EXPORT_HEADERS,
        mainRows,
        [6, 26, 14, 30, 8, 30, 34, 28, 18, 18, 20, 20, 16]
      );

      const wsStudents = wb.addWorksheet('Estudantes', {
        properties: { tabColor: { argb: 'FF4B3B96' } }
      });
      applyStartPointSheetStyling(
        wsStudents,
        'START POINT AAUMinho: Estudantes Registados',
        `Gerado em ${generatedLabel} | Total de estudantes: ${studentRows.length}`,
        studentHeaders,
        studentRows,
        [6, 26, 8, 14, 30, 30, 30, 12, 12, 16, 20]
      );

      if (appRows.length > 0) {
        const wsApps = wb.addWorksheet('Candidaturas Estágios', {
          properties: { tabColor: { argb: 'FF0D7A52' } }
        });
        applyStartPointSheetStyling(
          wsApps,
          'START POINT AAUMinho: Candidaturas a Estágios',
          `Gerado em ${generatedLabel} | Total de candidaturas: ${appRows.length}`,
          appHeaders,
          appRows,
          [6, 26, 14, 30, 28, 22, 32, 18, 14, 20]
        );
      }

      const buffer = await wb.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      triggerBlobDownload(blob, outName);
      return { ok: true, format: 'xlsx', styled: true, fallback: false, filename: outName };
    } catch (_errExcelJs) {
      // 2) Fallback para SheetJS CE se ExcelJS nao estiver acessivel
      try {
        const xlsxLib = await loadScriptOnce(CDN.xlsx, () => global.XLSX || null);
        if (!xlsxLib || !xlsxLib.utils || typeof xlsxLib.writeFile !== 'function') {
          throw new Error('SheetJS indisponível.');
        }
        const wb = xlsxLib.utils.book_new();
        const wsMain = xlsxLib.utils.aoa_to_sheet([
          ['START POINT AAUMinho: Inscrições e Presenças'],
          [mainSubtitle],
          EXPORT_HEADERS,
          ...mainRows
        ]);
        wsMain['!cols'] = [6, 26, 14, 30, 8, 30, 34, 28, 18, 18, 20, 20, 16].map((wch) => ({ wch }));
        wsMain['!autofilter'] = { ref: 'A3:M3' };
        xlsxLib.utils.book_append_sheet(wb, wsMain, 'Inscrições e Presenças');

        const wsStudents = xlsxLib.utils.aoa_to_sheet([studentHeaders, ...studentRows]);
        xlsxLib.utils.book_append_sheet(wb, wsStudents, 'Estudantes');
        if (appRows.length > 0) {
          const wsApps = xlsxLib.utils.aoa_to_sheet([appHeaders, ...appRows]);
          xlsxLib.utils.book_append_sheet(wb, wsApps, 'Candidaturas Estágios');
        }
        xlsxLib.writeFile(wb, outName);
        return { ok: true, format: 'xlsx', styled: false, fallback: false, filename: outName };
      } catch (_errXlsx) {
        // 3) Fallback offline garantido: CSV UTF-8 BOM com as mesmas 13 colunas
        const csvName = ensureExtension(String(filename || 'startpoint-inscritos').replace(/\.xlsx$/i, ''), '.csv');
        exportCsv(csvName, EXPORT_HEADERS, mainRows);
        return { ok: true, format: 'csv', styled: false, fallback: true, filename: csvName };
      }
    }
  }

  function exportJsonBackup(filename, dataObject) {
    const safeName = ensureExtension(filename || 'startpoint-backup', '.json');
    const jsonText = JSON.stringify(dataObject === undefined ? {} : dataObject, null, 2);
    const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8;' });
    triggerBlobDownload(blob, safeName);
    return { ok: true, format: 'json', filename: safeName };
  }

  function compressImageFileToDataUrl(file, maxSize, quality) {
    const targetMax = Number.isFinite(Number(maxSize)) && Number(maxSize) >= 64 ? Math.round(Number(maxSize)) : 256;
    const targetQuality = Number.isFinite(Number(quality)) && Number(quality) > 0.2 && Number(quality) <= 1 ? Number(quality) : 0.82;

    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error('Seleciona uma imagem válida.'));
        return;
      }
      const mime = String(file.type || '').toLowerCase();
      const name = String(file.name || '').toLowerCase();
      if (!mime.startsWith('image/') && !/\.(jpg|jpeg|png|webp|avif)$/.test(name)) {
        reject(new Error('O ficheiro selecionado não é uma imagem válida.'));
        return;
      }
      if (!global.document || typeof global.Image !== 'function') {
        reject(new Error('Ambiente sem suporte para compressão de imagem.'));
        return;
      }

      const objectUrl = global.URL && typeof global.URL.createObjectURL === 'function'
        ? global.URL.createObjectURL(file)
        : '';

      const cleanup = () => {
        if (objectUrl && global.URL && typeof global.URL.revokeObjectURL === 'function') {
          try {
            global.URL.revokeObjectURL(objectUrl);
          } catch (_err) {
            // ignorar
          }
        }
      };

      const drawAndExport = (imgSrc) => {
        const img = new global.Image();
        img.onload = () => {
          try {
            const natW = img.naturalWidth || img.width || targetMax;
            const natH = img.naturalHeight || img.height || targetMax;
            const renderScaled = (dim, q) => {
              const scale = Math.min(1, dim / Math.max(natW, natH));
              const w = Math.max(1, Math.round(natW * scale));
              const h = Math.max(1, Math.round(natH * scale));
              const canvas = global.document.createElement('canvas');
              canvas.width = w;
              canvas.height = h;
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(0, 0, w, h);
              ctx.drawImage(img, 0, 0, w, h);
              return canvas.toDataURL('image/jpeg', q);
            };

            let dataUrl = renderScaled(targetMax, targetQuality);
            if (dataUrl.length > 60000) {
              dataUrl = renderScaled(Math.min(targetMax, 200), 0.62);
            }
            if (dataUrl.length > 64000) {
              dataUrl = renderScaled(160, 0.52);
            }
            cleanup();
            resolve(dataUrl);
          } catch (err) {
            cleanup();
            reject(err);
          }
        };
        img.onerror = () => {
          cleanup();
          reject(new Error('Não foi possível processar a imagem selecionada.'));
        };
        img.src = imgSrc;
      };

      if (objectUrl) {
        drawAndExport(objectUrl);
      } else {
        const reader = new FileReader();
        reader.onload = () => drawAndExport(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'));
        reader.readAsDataURL(file);
      }
    });
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function loadImageSafe(src) {
    return new Promise((resolve) => {
      if (!src || typeof global.Image !== 'function') {
        resolve(null);
        return;
      }
      const img = new global.Image();
      let settled = false;
      const done = (result) => {
        if (!settled) {
          settled = true;
          resolve(result);
        }
      };
      const timer = setTimeout(() => done(null), 3500);
      if (/^https?:\/\//i.test(src) && global.location && !src.startsWith(global.location.origin)) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        clearTimeout(timer);
        done(img);
      };
      img.onerror = () => {
        clearTimeout(timer);
        done(null);
      };
      img.src = src;
    });
  }

  function getInitials(name) {
    const parts = String(name || 'SP').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'SP';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function fitCanvasText(ctx, text, maxWidth) {
    const str = String(text || '').trim();
    if (ctx.measureText(str).width <= maxWidth) return str;
    let out = str;
    while (out.length > 3 && ctx.measureText(`${out}...`).width > maxWidth) {
      out = out.slice(0, -1);
    }
    return `${out}...`;
  }

  async function downloadUniversalQrPng({ user, qrPayload, logoUrl, lang }) {
    const u = user && typeof user === 'object' ? user : {};
    const isEn = String(lang || '').toLowerCase().startsWith('en');
    const payload = String(qrPayload || encodeUniversalQr(u)).trim();
    const studentNumber = String(u.studentNumber || 'UMINHO').trim().toUpperCase();
    const safeFileNum = studentNumber.replace(/[^a-zA-Z0-9_-]/g, '').toLowerCase() || 'estudante';
    const filename = `startpoint-qr-${safeFileNum}.png`;

    if (!global.document) {
      throw new Error('DOM indisponível para gerar imagem PNG.');
    }

    const qrFactory = await loadScriptOnce(CDN.qrcode, () => (typeof global.qrcode === 'function' ? global.qrcode : null));
    if (typeof qrFactory !== 'function') {
      throw new Error(isEn ? 'QR library unavailable.' : 'Biblioteca QR indisponível.');
    }

    const [logoImg, photoImg] = await Promise.all([
      loadImageSafe(logoUrl || 'assets/images/logo-startpoint.png'),
      loadImageSafe(u.photoUrl || '')
    ]);

    const W = 720;
    const H = 960;
    const canvas = global.document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Fundo vertical suave roxo START POINT para lavanda claro
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#362b70');
    bgGrad.addColorStop(0.36, '#483b8c');
    bgGrad.addColorStop(0.68, '#ebe6fa');
    bgGrad.addColorStop(1, '#f4f1fc');

    drawRoundedRect(ctx, 0, 0, W, H, 36);
    ctx.fillStyle = bgGrad;
    ctx.fill();

    // Brilho subtil de fundo (monocromatico roxo)
    const radial = ctx.createRadialGradient(W * 0.85, H * 0.08, 20, W * 0.85, H * 0.08, 280);
    radial.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    radial.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, W, 380);

    // Cabecalho: logotipo START POINT a esquerda
    const logoBoxX = 52;
    const logoBoxY = 48;
    const logoBoxSize = 72;
    drawRoundedRect(ctx, logoBoxX, logoBoxY, logoBoxSize, logoBoxSize, 18);
    ctx.fillStyle = 'rgba(253, 252, 255, 0.96)';
    ctx.fill();
    if (logoImg) {
      const lRatio = Math.min((logoBoxSize - 16) / (logoImg.naturalWidth || 1), (logoBoxSize - 16) / (logoImg.naturalHeight || 1));
      const lw = (logoImg.naturalWidth || 40) * lRatio;
      const lh = (logoImg.naturalHeight || 40) * lRatio;
      ctx.drawImage(logoImg, logoBoxX + (logoBoxSize - lw) / 2, logoBoxY + (logoBoxSize - lh) / 2, lw, lh);
    } else {
      ctx.fillStyle = '#362b70';
      ctx.font = '800 26px Montserrat, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SP', logoBoxX + logoBoxSize / 2, logoBoxY + logoBoxSize / 2);
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fdfcff';
    ctx.font = '800 24px Montserrat, system-ui, sans-serif';
    ctx.fillText('START POINT', logoBoxX + logoBoxSize + 18, logoBoxY + 26);
    ctx.fillStyle = 'rgba(235, 230, 250, 0.92)';
    ctx.font = '600 15px "DM Sans", system-ui, sans-serif';
    ctx.fillText('AAUMinho', logoBoxX + logoBoxSize + 18, logoBoxY + 52);

    // Cabecalho: foto ou iniciais circulares do estudante a direita
    const avCx = W - 98;
    const avCy = 84;
    const avR = 46;
    ctx.save();
    ctx.beginPath();
    ctx.arc(avCx, avCy, avR + 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(253, 252, 255, 0.92)';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(avCx, avCy, avR, 0, Math.PI * 2);
    ctx.clip();
    if (photoImg) {
      const pw = photoImg.naturalWidth || 100;
      const ph = photoImg.naturalHeight || 100;
      const side = Math.min(pw, ph);
      const sx = (pw - side) / 2;
      const sy = Math.max(0, (ph - side) / 4);
      ctx.drawImage(photoImg, sx, sy, side, side, avCx - avR, avCy - avR, avR * 2, avR * 2);
    } else {
      ctx.fillStyle = '#251c52';
      ctx.fillRect(avCx - avR, avCy - avR, avR * 2, avR * 2);
      ctx.fillStyle = '#fdfcff';
      ctx.font = '700 28px Montserrat, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(getInitials(u.name || studentNumber), avCx, avCy + 1);
    }
    ctx.restore();

    // Identidade do estudante
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#fdfcff';
    ctx.font = '800 34px Montserrat, system-ui, sans-serif';
    ctx.fillText(fitCanvasText(ctx, u.name || (isEn ? 'Student' : 'Estudante'), W - 104), W / 2, 166);

    // Pill com numero de aluno
    ctx.font = '700 18px "DM Sans", system-ui, sans-serif';
    const numLabel = studentNumber;
    const pillW = Math.max(136, ctx.measureText(numLabel).width + 40);
    const pillH = 38;
    drawRoundedRect(ctx, (W - pillW) / 2, 218, pillW, pillH, 999);
    ctx.fillStyle = 'rgba(253, 252, 255, 0.2)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 252, 255, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#fdfcff';
    ctx.textBaseline = 'middle';
    ctx.fillText(numLabel, W / 2, 218 + pillH / 2 + 1);

    // Curso
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#ece7fa';
    ctx.font = '500 20px "DM Sans", system-ui, sans-serif';
    ctx.fillText(fitCanvasText(ctx, u.course || 'Universidade do Minho', W - 110), W / 2, 272);

    // Moldura branca arredondada do QR Code
    const cardSize = 488;
    const cardX = (W - cardSize) / 2;
    const cardY = 326;
    ctx.save();
    ctx.shadowColor = 'rgba(22, 17, 48, 0.16)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    drawRoundedRect(ctx, cardX, cardY, cardSize, cardSize, 32);
    ctx.fillStyle = '#fdfcff';
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, cardX, cardY, cardSize, cardSize, 32);
    ctx.strokeStyle = '#d6d2ea';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Desenho do QR Code real (com zona silenciosa generosa)
    const qr = qrFactory(0, 'M');
    qr.addData(payload);
    qr.make();
    const count = qr.getModuleCount();
    const quiet = 3;
    const innerTarget = 420;
    const cell = Math.max(4, Math.floor(innerTarget / (count + quiet * 2)));
    const totalQrPx = (count + quiet * 2) * cell;
    const startX = Math.round(cardX + (cardSize - totalQrPx) / 2);
    const startY = Math.round(cardY + (cardSize - totalQrPx) / 2);

    ctx.fillStyle = '#fdfcff';
    ctx.fillRect(startX, startY, totalQrPx, totalQrPx);
    ctx.fillStyle = '#1b1538';
    for (let r = 0; r < count; r += 1) {
      for (let c = 0; c < count; c += 1) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(startX + (c + quiet) * cell, startY + (r + quiet) * cell, cell, cell);
        }
      }
    }

    // Rodape institucional limpo (sem codigo tecnico SP2|PASS|... visivel na imagem)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#362b70';
    ctx.font = '800 26px Montserrat, system-ui, sans-serif';
    ctx.fillText(isEn ? 'START POINT QR Code' : 'QR Code da START POINT', W / 2, 850);

    ctx.fillStyle = '#4f4673';
    ctx.font = '500 18px "DM Sans", system-ui, sans-serif';
    ctx.fillText(
      isEn ? 'Save this image for offline check-in' : 'Guarda esta imagem para acreditação offline',
      W / 2,
      890
    );

    if (typeof canvas.toBlob === 'function') {
      await new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Falha ao exportar PNG.'));
            return;
          }
          triggerBlobDownload(blob, filename);
          resolve();
        }, 'image/png');
      });
    } else {
      const dataUrl = canvas.toDataURL('image/png');
      const link = global.document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      global.document.body.appendChild(link);
      link.click();
      global.document.body.removeChild(link);
    }

    return { ok: true, format: 'png', filename };
  }

  global.StartPointQR = {
    EXPORT_HEADERS,
    buildUnifiedExportRows,
    encodeUniversalQr,
    encodePersonalQr,
    encodeActivityQr,
    parseQrPayload,
    renderQrInto,
    downloadUniversalQrPng,
    loadJsQr,
    exportExcelWorkbook,
    exportCsv,
    exportJsonBackup,
    compressImageFileToDataUrl
  };
})(window);
