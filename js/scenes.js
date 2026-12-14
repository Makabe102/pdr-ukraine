/**
 * ПДР України 2026 — Високодеталізовані аеро-схеми дорожніх ситуацій (вигляд із дрона, стиль сучасних підручників ПДР)
 * + 10 перевірених реалістичних фото-ілюстрацій (медицина, техстан, світлофор, спецтранспорт, аквапланування)
 * + 9 реалістичних фото українського Регулювальника з інтерактивною схемою згори.
 */
(function () {
  /* ==================== РЕАЛІСТИЧНІ ГРАДІЄНТИ, ТІНІ Й ТЕКСТУРИ ==================== */

  const DEFS = `<defs>
    <!-- Текстура асфальту й газону -->
    <linearGradient id="p3-asph" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a414d"/><stop offset="0.5" stop-color="#454d5b"/><stop offset="1" stop-color="#373e49"/>
    </linearGradient>
    <linearGradient id="p3-asph-v" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#3a414d"/><stop offset="0.5" stop-color="#454d5b"/><stop offset="1" stop-color="#373e49"/>
    </linearGradient>
    <linearGradient id="p3-grass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7fa169"/><stop offset="0.55" stop-color="#70925b"/><stop offset="1" stop-color="#61824d"/>
    </linearGradient>
    <linearGradient id="p3-sidewalk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7d4cc"/><stop offset="1" stop-color="#c3bfb4"/>
    </linearGradient>
    <linearGradient id="p3-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cfe2f7"/><stop offset="0.65" stop-color="#e8f1fb"/><stop offset="1" stop-color="#dbe6f2"/>
    </linearGradient>
    <linearGradient id="p3-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#334155"/><stop offset="0.4" stop-color="#1e293b"/><stop offset="0.48" stop-color="#475569"/><stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="p3-roof-a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9ca3af"/><stop offset="1" stop-color="#6b7280"/>
    </linearGradient>
    <linearGradient id="p3-roof-b" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#b47b63"/><stop offset="1" stop-color="#8c5843"/>
    </linearGradient>
    <linearGradient id="p3-beamR" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fef08a" stop-opacity="0.88"/><stop offset="1" stop-color="#fef08a" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="p3-beamL" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#fef08a" stop-opacity="0.88"/><stop offset="1" stop-color="#fef08a" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="p3-gloss" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.32"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.06"/><stop offset="1" stop-color="#000000" stop-opacity="0.18"/>
    </linearGradient>
    <pattern id="p3-tile" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="none" stroke="#a6a194" stroke-opacity="0.32" stroke-width="0.7"/>
    </pattern>
    <pattern id="p3-grain" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="5" r="0.7" fill="#ffffff" fill-opacity="0.06"/>
      <circle cx="15" cy="3" r="0.6" fill="#000000" fill-opacity="0.10"/>
      <circle cx="20" cy="14" r="0.8" fill="#ffffff" fill-opacity="0.05"/>
      <circle cx="8" cy="18" r="0.7" fill="#000000" fill-opacity="0.11"/>
      <circle cx="13" cy="11" r="0.5" fill="#ffffff" fill-opacity="0.06"/>
    </pattern>
    <pattern id="p3-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="4.5" height="10" fill="#ef4444" fill-opacity="0.42"/>
    </pattern>
    <pattern id="p3-dirt" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="#9d7b52"/>
      <circle cx="4" cy="5" r="1.4" fill="#7c5d39"/><circle cx="13" cy="12" r="1.3" fill="#b79367"/>
      <circle cx="14" cy="4" r="0.9" fill="#6b4e2e"/><circle cx="6" cy="14" r="0.9" fill="#c7a57b"/>
    </pattern>
    <filter id="p3-sh" x="-25%" y="-25%" width="155%" height="155%">
      <feDropShadow dx="2.2" dy="3.2" stdDeviation="2.4" flood-color="#0f172a" flood-opacity="0.42"/>
    </filter>
    <filter id="p3-sh-sm" x="-25%" y="-25%" width="155%" height="155%">
      <feDropShadow dx="1.2" dy="1.8" stdDeviation="1.4" flood-color="#0f172a" flood-opacity="0.34"/>
    </filter>
    <marker id="pdrx-ab" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0.8 L10 5 L0 9.2 L2.2 5 Z" fill="#38bdf8"/></marker>
    <marker id="pdrx-ag" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0.8 L10 5 L0 9.2 L2.2 5 Z" fill="#22c55e"/></marker>
    <marker id="pdrx-ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0.8 L10 5 L0 9.2 L2.2 5 Z" fill="#ef4444"/></marker>
    <marker id="pdrx-ao" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0.8 L10 5 L0 9.2 L2.2 5 Z" fill="#fb923c"/></marker>
  </defs>`;

  const COLORS = { b: '#38bdf8', g: '#22c55e', r: '#ef4444', o: '#fb923c' };

  function scene(W, H, body, bg) {
    const fill = bg === 'night' ? '#0d1522' : bg === 'plain' ? 'url(#p3-sky)' : 'url(#p3-grass)';
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" class="pdr-scene" font-family="IBM Plex Sans, Arial, sans-serif">${DEFS}<rect width="${W}" height="${H}" rx="14" fill="${fill}"/>${body}</svg>`;
  }

  const rect = (x, y, w, h, fill, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

  /* ==================== ПРИРОДНЕ ОТОЧЕННЯ (ДЕРЕВА, КУЩІ, ДАХИ БУДИНКІВ) ==================== */

  function tree(x, y, r = 15, tone = 0) {
    const palettes = [
      ['#36532a', '#496e38', '#608c48'],
      ['#2d4a2b', '#3f643a', '#55804d'],
      ['#3f5c2d', '#54783c', '#6e9651']
    ];
    const [c1, c2, c3] = palettes[tone % palettes.length];
    return `<g>
      <ellipse cx="${x + 4}" cy="${y + 5}" rx="${r * 0.98}" ry="${r * 0.88}" fill="#0f172a" opacity="0.25"/>
      <circle cx="${x}" cy="${y}" r="${r}" fill="${c1}"/>
      <circle cx="${x - r * 0.28}" cy="${y - r * 0.22}" r="${r * 0.68}" fill="${c2}"/>
      <circle cx="${x + r * 0.26}" cy="${y - r * 0.14}" r="${r * 0.56}" fill="${c2}"/>
      <circle cx="${x - r * 0.05}" cy="${y + r * 0.26}" r="${r * 0.56}" fill="${c1}"/>
      <circle cx="${x - r * 0.24}" cy="${y - r * 0.28}" r="${r * 0.36}" fill="${c3}" opacity="0.88"/>
    </g>`;
  }

  function building(x, y, w, h, warm = false) {
    const roof = warm ? 'url(#p3-roof-b)' : 'url(#p3-roof-a)';
    const ridge = warm ? '#784936' : '#525b68';
    return `<g filter="url(#p3-sh)">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${roof}" stroke="#475569" stroke-opacity="0.45" stroke-width="1"/>
      <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1"/>
      <line x1="${x + 4}" y1="${y + h / 2}" x2="${x + w - 4}" y2="${y + h / 2}" stroke="${ridge}" stroke-width="1.4" opacity="0.55"/>
    </g>`;
  }

  function ln(x1, y1, x2, y2, type = 'dash', color = '#f8fafc', width = 2.3) {
    if (type === 'none') return '';
    if (type === 'double') {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const L = Math.hypot(dx, dy) || 1;
      const ox = (-dy / L) * 2.7;
      const oy = (dx / L) * 2.7;
      return ln(x1 + ox, y1 + oy, x2 + ox, y2 + oy, 'solid', color, width) + ln(x1 - ox, y1 - oy, x2 - ox, y2 - oy, 'solid', color, width);
    }
    const dash = { dash: ' stroke-dasharray="13 10"', long: ' stroke-dasharray="30 9"', short: ' stroke-dasharray="5 5"' }[type] || '';
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-opacity="0.93"${dash}/>`;
  }

  /** Перехрестя (або Т-подібне) із плитковими тротуарами, зернистим асфальтом та природним оточенням. */
  function cross(o = {}) {
    const W = o.W ?? 400;
    const H = o.H ?? 260;
    const cx = o.cx ?? 200;
    const cy = o.cy ?? 130;
    const rw = o.rw ?? 66;
    const sw = o.sw ?? 14;
    const vFrom = o.vFrom ?? 0;
    const vTo = o.vTo ?? H;
    const hType = o.h ?? 'dash';
    const vType = o.v ?? 'dash';
    const vFill = o.vFill || 'url(#p3-asph-v)';
    const L = cx - rw / 2;
    const R = cx + rw / 2;
    const T = cy - rw / 2;
    const B = cy + rw / 2;

    let s = '';
    // Тротуари + плитка
    if (sw) {
      s += rect(0, T - sw, W, rw + 2 * sw, 'url(#p3-sidewalk)') + rect(0, T - sw, W, rw + 2 * sw, 'url(#p3-tile)');
      const vTop = vFrom === cy ? T - sw : vFrom;
      s += rect(L - sw, vTop, rw + 2 * sw, vTo - vTop, 'url(#p3-sidewalk)') + rect(L - sw, vTop, rw + 2 * sw, vTo - vTop, 'url(#p3-tile)');
    }
    // Асфальт + мікрозерно + темні сліди шин
    s += rect(0, T, W, rw, 'url(#p3-asph)') + rect(0, T, W, rw, 'url(#p3-grain)');
    s += rect(L, vFrom === cy ? cy : vFrom, rw, vTo - (vFrom === cy ? cy : vFrom), vFill);
    if (!o.vFill) s += rect(L, vFrom === cy ? cy : vFrom, rw, vTo - (vFrom === cy ? cy : vFrom), 'url(#p3-grain)');
    if (vFrom === cy) s += rect(L, cy, rw, rw / 2, 'url(#p3-asph)');

    // Легка колія по смугах
    s += `<line x1="0" y1="${T + rw * 0.26}" x2="${W}" y2="${T + rw * 0.26}" stroke="#1e2430" stroke-opacity="0.16" stroke-width="10"/>`;
    s += `<line x1="0" y1="${T + rw * 0.74}" x2="${W}" y2="${T + rw * 0.74}" stroke="#1e2430" stroke-opacity="0.16" stroke-width="10"/>`;

    // Об’ємні бордюри
    const curb = (x1, y1, x2, y2) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="2.4"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    if (sw) {
      const topGap = vFrom < T;
      const botGap = vTo > B;
      s += topGap ? curb(0, T, L, T) + curb(R, T, W, T) : curb(0, T, W, T);
      s += botGap ? curb(0, B, L, B) + curb(R, B, W, B) : curb(0, B, W, B);
      if (topGap) s += curb(L, vFrom, L, T) + curb(R, vFrom, R, T);
      if (botGap) s += curb(L, B, L, vTo) + curb(R, B, R, vTo);
    }

    // Осьова розмітка
    s += ln(0, cy, L - 3, cy, hType) + ln(R + 3, cy, W, cy, hType);
    if (vFrom < T) s += ln(cx, vFrom, cx, T - 3, vType);
    if (vTo > B) s += ln(cx, B + 3, cx, vTo, vType);

    // Оточення в кутах (лише на повнорозмірних сценах W >= 340, де не заважає знакам)
    if (o.env !== false && W >= 340) {
      if (T - sw > 42 && L - sw > 70) s += building(14, 14, 62, Math.min(44, T - sw - 22), false) + tree(L - sw - 22, 24, 15, 0);
      if (T - sw > 42 && W - (R + sw) > 70) s += building(W - 76, 14, 62, Math.min(44, T - sw - 22), true) + tree(R + sw + 22, 26, 14, 1);
      if (H - (B + sw) > 36 && L - sw > 60) s += tree(26, H - 22, 16, 2) + tree(56, H - 18, 12, 0);
      if (H - (B + sw) > 36 && W - (R + sw) > 70) s += tree(W - 28, H - 22, 15, 1);
    }
    return s;
  }

  /** Горизонтальна дорога з асфальтовим зерном, бордюрами, узбіччям та деревами. */
  function hroad(o = {}) {
    const W = o.W ?? 400;
    const top = o.top ?? 60;
    const bottom = o.bottom ?? 160;
    const cy = o.cy ?? (top + bottom) / 2;
    const sw = o.sw ?? 0;
    let s = '';
    if (sw) {
      s += rect(0, top - sw, W, sw, 'url(#p3-sidewalk)') + rect(0, top - sw, W, sw, 'url(#p3-tile)');
      s += rect(0, bottom, W, sw, 'url(#p3-sidewalk)') + rect(0, bottom, W, sw, 'url(#p3-tile)');
    } else if (!o.night) {
      // Тонке гравійне узбіччя для трас
      s += rect(0, top - 6, W, 6, '#9b9687') + rect(0, bottom, W, 6, '#9b9687');
    }
    s += rect(0, top, W, bottom - top, o.fill || 'url(#p3-asph)') + rect(0, top, W, bottom - top, 'url(#p3-grain)');
    if (sw) {
      s += `<line x1="0" y1="${top}" x2="${W}" y2="${top}" stroke="#94a3b8" stroke-width="2.2"/><line x1="0" y1="${bottom}" x2="${W}" y2="${bottom}" stroke="#94a3b8" stroke-width="2.2"/>`;
    } else if (o.edge !== false) {
      s += ln(0, top + 4, W, top + 4, 'solid', '#f8fafc', 1.8) + ln(0, bottom - 4, W, bottom - 4, 'solid', '#f8fafc', 1.8);
    }
    s += ln(0, cy, W, cy, o.center ?? 'dash');
    (o.lanes || []).forEach((l) => {
      s += ln(0, l.y, W, l.y, l.type || 'dash');
    });
    if (o.trees) {
      o.trees.forEach(([tx, ty, tr, tt]) => { s += tree(tx, ty, tr || 14, tt || 0); });
    }
    return s;
  }

  function zebraH(y0, y1, x, depth = 22) {
    let s = '';
    for (let y = y0 + 4; y < y1 - 4; y += 9.5) {
      s += rect(x - depth / 2, y, depth, 5.4, '#f8fafc', 'rx="1" opacity="0.94"');
    }
    return s;
  }

  function tracksH(y, x0 = 0, x1 = 400) {
    return `<line x1="${x0}" y1="${y - 4.2}" x2="${x1}" y2="${y - 4.2}" stroke="#cbd5e1" stroke-width="1.9"/><line x1="${x0}" y1="${y + 4.2}" x2="${x1}" y2="${y + 4.2}" stroke="#cbd5e1" stroke-width="1.9"/>`;
  }

  function badge(x, y, text, color) {
    const r = String(text).length > 1 ? 11.5 : 10;
    return `<g filter="url(#p3-sh-sm)">
      <circle cx="${x}" cy="${y}" r="${r}" fill="#0f172a" stroke="${color}" stroke-width="2.4"/>
      <text x="${x}" y="${y + 3.8}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${text}</text>
    </g>`;
  }

  /** Компактний темний HUD-тег (авто-ширина, ніколи не виходить за краї сцени). */
  function chip(x, y, text, o = {}) {
    const fs = o.fs || 10.5;
    const str = String(text);
    const w = Math.min(372, Math.round(str.length * fs * 0.57 + 16));
    const h = fs + 9;
    let bx = o.center ? x - w / 2 : o.right ? x - w : x;
    bx = Math.max(8, Math.min(392 - w, bx));
    const by = o.center ? y - h / 2 : y;
    const bg = o.bg || 'rgba(15,23,42,0.82)';
    const fg = o.fg || '#f8fafc';
    const stroke = o.stroke || 'rgba(255,255,255,0.22)';
    return `<g filter="url(#p3-sh-sm)">
      <rect x="${bx}" y="${by}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}" stroke="${stroke}" stroke-width="1"/>
      <text x="${bx + w / 2}" y="${by + h / 2 + fs * 0.35}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${fg}">${str}</text>
    </g>`;
  }

  function blinkDot(cx, cy, color = '#fbbf24', dur = '0.85s') {
    return `<circle cx="${cx}" cy="${cy}" r="3.4" fill="${color}"><animate attributeName="opacity" values="1;1;0.1;0.1" dur="${dur}" repeatCount="indefinite"/></circle>`;
  }

  function isHoriz(dir) {
    return Math.abs(Math.sin((dir * Math.PI) / 180)) > 0.7;
  }

  /** Деталізований легковий автомобіль (аеродинамічний силует, бліки скла, металік, тінь). */
  function car(x, y, dir, color = '#2563eb', o = {}) {
    let lights = '';
    if (o.blink === 'left' || o.blink === 'hazard') lights += blinkDot(-10, -19.5) + blinkDot(-10, 19.5);
    if (o.blink === 'right' || o.blink === 'hazard') lights += blinkDot(10, -19.5) + blinkDot(10, 19.5);
    const rev = o.reverse ? '<rect x="-8.2" y="19.6" width="4.4" height="2.2" rx="0.8" fill="#ffffff"/><rect x="3.8" y="19.6" width="4.4" height="2.2" rx="0.8" fill="#ffffff"/>' : '';
    const g = `<g transform="translate(${x} ${y}) rotate(${dir})">
      <!-- Тінь під авто -->
      <ellipse cx="2" cy="2.5" rx="13" ry="23" fill="#0f172a" opacity="0.34"/>
      <!-- Бокові дзеркала -->
      <path d="M-11 -9 L-14.5 -7.5 L-13.5 -5 L-11 -6 Z" fill="${color}" stroke="#0f172a" stroke-opacity="0.4" stroke-width="0.6"/>
      <path d="M11 -9 L14.5 -7.5 L13.5 -5 L11 -6 Z" fill="${color}" stroke="#0f172a" stroke-opacity="0.4" stroke-width="0.6"/>
      <!-- Кузов (звужений ніс і корма) -->
      <path d="M-9.5 -21.5 Q0 -23.5 9.5 -21.5 Q11.8 -18 11.8 -10 L11.6 13 Q11.4 20.5 8.5 21.8 Q0 23 -8.5 21.8 Q-11.4 20.5 -11.6 13 L-11.8 -10 Q-11.8 -18 -9.5 -21.5 Z" fill="${color}" stroke="#0f172a" stroke-opacity="0.48" stroke-width="0.9"/>
      <path d="M-9.5 -21.5 Q0 -23.5 9.5 -21.5 Q11.8 -18 11.8 -10 L11.6 13 Q11.4 20.5 8.5 21.8 Q0 23 -8.5 21.8 Q-11.4 20.5 -11.6 13 L-11.8 -10 Q-11.8 -18 -9.5 -21.5 Z" fill="url(#p3-gloss)"/>
      <!-- Ребра капота -->
      <line x1="-6" y1="-19" x2="-5" y2="-11" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1"/>
      <line x1="6" y1="-19" x2="5" y2="-11" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1"/>
      <!-- Лобове скло -->
      <path d="M-9.2 -10.5 Q0 -14 9.2 -10.5 L7.6 -2.5 Q0 -4 -7.6 -2.5 Z" fill="url(#p3-glass)"/>
      <!-- Дах + люк -->
      <rect x="-7.4" y="-2.5" width="14.8" height="12.5" rx="3" fill="${color}" stroke="#ffffff" stroke-opacity="0.25" stroke-width="0.7"/>
      <rect x="-5.4" y="-0.5" width="10.8" height="7" rx="1.8" fill="#ffffff" opacity="0.16"/>
      <!-- Заднє скло -->
      <path d="M-7.4 10.2 Q0 11.5 7.4 10.2 L8.6 16.5 Q0 18.4 -8.6 16.5 Z" fill="url(#p3-glass)"/>
      <!-- Фари LED і стоп-ліхтарі -->
      <path d="M-9.5 -20.5 Q-6 -21.8 -3.8 -20.2 L-4.5 -18.5 L-9.5 -18.8 Z" fill="#fef9c3"/>
      <path d="M9.5 -20.5 Q6 -21.8 3.8 -20.2 L4.5 -18.5 L9.5 -18.8 Z" fill="#fef9c3"/>
      <rect x="-9.2" y="19.2" width="5.4" height="2.2" rx="1" fill="#ef4444"/>
      <rect x="3.8" y="19.2" width="5.4" height="2.2" rx="1" fill="#ef4444"/>
      ${rev}${lights}${o.extra || ''}
    </g>`;
    if (!o.label) return g;
    const h = isHoriz(dir);
    const lx = x + (o.lx ?? (h ? 0 : 25));
    const ly = y + (o.ly ?? (h ? -24 : -10));
    return g + badge(lx, ly, o.label, color);
  }

  /** Деталізована вантажівка з кабіною, вітровим обтічником і ребристим тентом. */
  function truck(x, y, dir, color = '#ea580c', o = {}) {
    const g = `<g transform="translate(${x} ${y}) rotate(${dir})">
      <rect x="-12" y="-33" width="27" height="70" rx="5" fill="#0f172a" opacity="0.32" transform="translate(2 2.5)"/>
      <!-- Кабіна -->
      <path d="M-11 -35 Q0 -37 11 -35 Q12.5 -32 12.5 -24 V-17 H-12.5 V-24 Q-12.5 -32 -11 -35 Z" fill="${color}" stroke="#0f172a" stroke-opacity="0.45" stroke-width="0.9"/>
      <path d="M-9.5 -32 Q0 -34 9.5 -32 L8.5 -26 H-8.5 Z" fill="url(#p3-glass)"/>
      <rect x="-8" y="-24" width="16" height="5.5" rx="2" fill="#ffffff" opacity="0.22"/>
      <rect x="-9.5" y="-35.5" width="4.5" height="2" rx="0.8" fill="#fef9c3"/><rect x="5" y="-35.5" width="4.5" height="2" rx="0.8" fill="#fef9c3"/>
      <!-- Фургон -->
      <rect x="-13" y="-15.5" width="26" height="51" rx="2.5" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
      <rect x="-13" y="-15.5" width="26" height="51" rx="2.5" fill="url(#p3-gloss)"/>
      <line x1="-12" y1="-3" x2="12" y2="-3" stroke="#94a3b8" stroke-width="0.9"/>
      <line x1="-12" y1="9" x2="12" y2="9" stroke="#94a3b8" stroke-width="0.9"/>
      <line x1="-12" y1="21" x2="12" y2="21" stroke="#94a3b8" stroke-width="0.9"/>
      <rect x="-10" y="34" width="5" height="2" fill="#ef4444"/><rect x="5" y="34" width="5" height="2" fill="#ef4444"/>
    </g>`;
    return o.label ? g + badge(x + (isHoriz(dir) ? 0 : 26), y + (isHoriz(dir) ? -24 : -14), o.label, color) : g;
  }

  /** Сучасний український трамвай з пантографом і блоками на даху. */
  function tram(x, y, dir, o = {}) {
    const g = `<g transform="translate(${x} ${y}) rotate(${dir})">
      <rect x="-12" y="-47" width="27" height="98" rx="8" fill="#0f172a" opacity="0.34" transform="translate(2 2.5)"/>
      <rect x="-12.5" y="-48" width="25" height="96" rx="9" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1"/>
      <rect x="-9" y="-43" width="18" height="86" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="0.8"/>
      <path d="M-8 -46 Q0 -49 8 -46 L7 -40 H-7 Z" fill="url(#p3-glass)"/>
      <rect x="-6.5" y="6" width="13" height="20" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="0.8"/>
      <line x1="-12" y1="-2" x2="12" y2="-2" stroke="#7f1d1d" stroke-width="1.6"/>
      <!-- Пантограф -->
      <path d="M-6 -26 L0 -14 L6 -26 M-7 -20 H7" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/>
    </g>`;
    return g + badge(x + (isHoriz(dir) ? 0 : 26), y + (isHoriz(dir) ? -24 : -20), o.label || 'Т', '#ef4444');
  }

  function ambulance(x, y, dir) {
    return `<g transform="translate(${x} ${y}) rotate(${dir})">
      <rect x="-12" y="-26" width="27" height="56" rx="6" fill="#0f172a" opacity="0.32" transform="translate(2 2.5)"/>
      <rect x="-12.5" y="-27" width="25" height="54" rx="6.5" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>
      <path d="M-9.5 -19 Q0 -23 9.5 -19 L8.5 -11 H-8.5 Z" fill="url(#p3-glass)"/>
      <rect x="-12.5" y="4" width="25" height="4.5" fill="#dc2626"/>
      <rect x="-2.8" y="11" width="5.6" height="13" rx="0.8" fill="#dc2626"/><rect x="-6.5" y="14.7" width="13" height="5.6" rx="0.8" fill="#dc2626"/>
      <rect x="-9" y="-9.5" width="7" height="4.2" rx="1.2" fill="#3b82f6"><animate attributeName="opacity" values="1;0.12;1" dur="0.45s" repeatCount="indefinite"/></rect>
      <rect x="2" y="-9.5" width="7" height="4.2" rx="1.2" fill="#3b82f6"><animate attributeName="opacity" values="0.12;1;0.12" dur="0.45s" repeatCount="indefinite"/></rect>
    </g>`;
  }

  /** Реалістичний пішохід згори (крокуючі ноги, куртка, волосся, тінь). */
  function person(x, y, dir = 0, color = '#2563eb') {
    return `<g transform="translate(${x} ${y}) rotate(${dir})">
      <ellipse cx="1.8" cy="2.2" rx="8.5" ry="5.5" fill="#0f172a" opacity="0.32"/>
      <ellipse cx="-3" cy="-5.2" rx="2.4" ry="3.4" fill="#1e293b"/>
      <ellipse cx="3" cy="4.2" rx="2.4" ry="3.4" fill="#1e293b"/>
      <rect x="-8.5" y="-4" width="17" height="8" rx="4" fill="${color}" stroke="#0f172a" stroke-opacity="0.35" stroke-width="0.7"/>
      <circle cx="0" cy="-0.4" r="4.3" fill="#e8be96"/>
      <path d="M-4.2 0.2 A4.3 4.3 0 0 1 4.2 0.2 Q0 -4.8 -4.2 0.2 Z" fill="#451a03"/>
    </g>`;
  }

  function cone(x, y) {
    return `<g filter="url(#p3-sh-sm)">
      <circle cx="${x}" cy="${y}" r="6.2" fill="#ea580c"/><circle cx="${x}" cy="${y}" r="3.6" fill="#ffffff"/><circle cx="${x}" cy="${y}" r="1.7" fill="#ea580c"/>
    </g>`;
  }

  /** Плавна GPS-стрілка траєкторії прямо на асфальті. */
  function arrow(d, c = 'b', o = {}) {
    const color = COLORS[c] || c;
    const dash = o.solid ? '' : ' stroke-dasharray="9 6"';
    return `<path d="${d}" fill="none" stroke="${color}" stroke-opacity="0.26" stroke-width="8" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"${dash} marker-end="url(#pdrx-a${c in COLORS ? c : 'b'})"/>`;
  }

  function dim(x1, y1, x2, y2, text, color = '#fde047') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const L = Math.hypot(dx, dy) || 1;
    const px = (-dy / L) * 6;
    const py = (dx / L) * 6;
    return `<g><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0f172a" stroke-width="4.2" opacity="0.45"/>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"/>
      <line x1="${x1 + px}" y1="${y1 + py}" x2="${x1 - px}" y2="${y1 - py}" stroke="${color}" stroke-width="2.2"/>
      <line x1="${x2 + px}" y1="${y2 + py}" x2="${x2 - px}" y2="${y2 - py}" stroke="${color}" stroke-width="2.2"/>
      ${chip((x1 + x2) / 2, (y1 + y2) / 2, text, { center: true, bg: '#0f172a', fg: color, stroke: color })}</g>`;
  }

  function sign(code, x, y, size = 30, pole = true) {
    const s = (window.PDR_SIGNS || []).find((i) => i.code === code);
    if (!s) return '';
    const isWide = ['5.45', '5.47', '7.1.1', '7.2.1', '7.5.1'].includes(code);
    const w = isWide ? size * 1.3 : size;
    const h = isWide ? size * 0.78 : size;
    const img = `<image href="assets/signs/${code}.svg" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
    const p = pole
      ? `<ellipse cx="${x + 3}" cy="${y + h / 2 + Math.round(size * 0.48)}" rx="5" ry="2.2" fill="#0f172a" opacity="0.28"/><rect x="${x - 1.5}" y="${y + h / 2 - 3}" width="3" height="${Math.round(size * 0.55)}" fill="#475569"/>`
      : '';
    return `<g filter="url(#p3-sh-sm)">${p}${img}</g>`;
  }

  function busStopSign(x, y, size = 24) {
    return sign('5.45.1', x, y, size, true);
  }

  function tlight(x, y, o = {}) {
    const k = o.k || 1;
    const lamp = (cy, on, color, blink) => {
      const rays = blink
        ? `<circle cx="13" cy="${cy}" r="11.5" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="3.5 3.5" opacity="0.95"><animate attributeName="opacity" values="1;0.35;1" dur="1.1s" repeatCount="indefinite"/></circle>`
        : '';
      return `${rays}<circle cx="13" cy="${cy}" r="8.2" fill="${on ? color : '#334155'}" ${on ? `stroke="${color}" stroke-opacity="0.45" stroke-width="5.5"` : ''}>${blink ? '<animate attributeName="opacity" values="1;1;0.48;0.48" dur="1.1s" repeatCount="indefinite"/>' : ''}</circle>`;
    };
    const plate = o.arrowPlate
      ? '<rect x="29" y="4" width="24" height="20" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/><path d="M33 14 H47 M42 9 L48 14 L42 19" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
      : '';
    return `<g transform="translate(${x} ${y}) scale(${k})" filter="url(#p3-sh-sm)"><rect x="11" y="70" width="4" height="${o.pole ?? 40}" fill="#475569"/><rect x="0" y="0" width="26" height="72" rx="7" fill="#1e293b" stroke="#0f172a"/>${lamp(14, o.r, '#ef4444')}${lamp(36, o.y, '#facc15', o.blinkY)}${lamp(58, o.g, '#22c55e')}${plate}</g>`;
  }

  function inset(x, y, w, h, body, bg = 'url(#p3-grass)') {
    return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" rx="12" fill="${bg}"/>${body}</svg>`;
  }

  function railwayV(x, top, bottom, overRoad = '') {
    let s = rect(x - 28, top, 56, bottom - top, '#8b8378');
    for (let y = top + 4; y < bottom; y += 12) s += rect(x - 22, y, 44, 5.5, '#5c5349', 'rx="1"');
    s += overRoad;
    s += `<line x1="${x - 12}" y1="${top}" x2="${x - 12}" y2="${bottom}" stroke="#cbd5e1" stroke-width="3.2"/><line x1="${x + 12}" y1="${top}" x2="${x + 12}" y2="${bottom}" stroke="#cbd5e1" stroke-width="3.2"/>`;
    return s;
  }

  function sun(x, y) {
    let rays = '';
    for (let a = 0; a < 360; a += 45) {
      const c = Math.cos((a * Math.PI) / 180);
      const s = Math.sin((a * Math.PI) / 180);
      rays += `<line x1="${x + c * 17}" y1="${y + s * 17}" x2="${x + c * 24}" y2="${y + s * 24}" stroke="#f59e0b" stroke-width="2.8" stroke-linecap="round"/>`;
    }
    return `${rays}<circle cx="${x}" cy="${y}" r="12.5" fill="#fbbf24"/>`;
  }

  /* ==================== УСІ 53 ДОРОЖНІ СЦЕНИ ==================== */

  const S = {};

  // Знак «Навчальний» на сучасному хетчбеку (вигляд ззаду)
  S['scene-sign-n'] = scene(400, 230, `
    <rect x="0" y="182" width="400" height="48" fill="url(#p3-asph)"/>
    <rect x="0" y="182" width="400" height="48" fill="url(#p3-grain)"/>
    <ellipse cx="200" cy="204" rx="138" ry="12" fill="#0f172a" opacity="0.38"/>
    <rect x="92" y="172" width="32" height="30" rx="6" fill="#111827"/><rect x="276" y="172" width="32" height="30" rx="6" fill="#111827"/>
    <path d="M80 180 Q74 128 100 118 L128 66 Q135 56 152 56 H248 Q265 56 272 66 L300 118 Q326 128 320 180 Z" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
    <path d="M80 180 Q74 128 100 118 L128 66 Q135 56 152 56 H248 Q265 56 272 66 L300 118 Q326 128 320 180 Z" fill="url(#p3-gloss)"/>
    <path d="M135 116 L154 70 H246 L265 116 Z" fill="url(#p3-glass)"/>
    <path d="M200 76 L223 113 H177 Z" fill="#ffffff" stroke="#dc2626" stroke-width="4.2" stroke-linejoin="round" filter="url(#p3-sh-sm)"/>
    <text x="200" y="109" text-anchor="middle" font-size="19" font-weight="800" fill="#0f172a">?</text>
    <rect x="90" y="130" width="40" height="14" rx="5" fill="#dc2626"/><rect x="95" y="134" width="14" height="5" rx="2" fill="#fca5a5"/>
    <rect x="270" y="130" width="40" height="14" rx="5" fill="#dc2626"/><rect x="291" y="134" width="14" height="5" rx="2" fill="#fca5a5"/>
    <rect x="158" y="146" width="84" height="20" rx="3" fill="#ffffff" stroke="#1e293b"/><rect x="158" y="146" width="12" height="20" rx="2" fill="#1d4ed8"/>
    <text x="206" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">AA 1234 BB</text>
    <rect x="84" y="170" width="232" height="11" rx="5" fill="#334155"/>
    ${chip(12, 12, 'Навчальний знак: яка літера?')}`, 'plain');

  // Рівнозначне перехрестя
  S['scene-equal-cross'] = scene(400, 260, `
    ${cross()}
    ${arrow('M216 188 V36')}
    ${arrow('M304 114 H66', 'o')}
    ${car(216, 214, 0, '#2563eb', { label: 'ВИ' })}
    ${car(332, 114, 270, '#eab308', { label: 'Ж' })}
    ${chip(12, 12, 'Рівнозначне перехрестя')}`);

  // Трамвай на рівнозначному перехресті
  S['scene-tram-equal'] = scene(400, 260, `
    ${cross({ h: 'none' })}
    ${tracksH(114)}${tracksH(146)}
    ${arrow('M216 188 V36')}
    ${arrow('M124 146 H364', 'r')}
    ${tram(66, 146, 90)}
    ${car(216, 214, 0, '#2563eb', { label: 'ВИ' })}
    ${chip(12, 12, 'Рівнозначне · трамвай ліворуч')}`);

  // Головна дорога змінює напрямок (2.3 + 7.8)
  S['scene-main-turn'] = scene(400, 260, `
    ${cross()}
    <path d="M216 260 V146 H0" fill="none" stroke="#facc15" stroke-opacity="0.22" stroke-width="30"/>
    ${arrow('M216 188 C216 138 196 114 118 114')}
    ${arrow('M114 146 H354', 'g')}
    ${car(216, 214, 0, '#2563eb', { label: 'А', lx: -25, blink: 'left' })}
    ${car(90, 146, 90, '#10b981', { label: 'Б' })}
    <rect x="256" y="176" width="3" height="64" fill="#475569"/>
    ${sign('2.3', 258, 182, 28, false)}${sign('7.8', 258, 210, 26, false)}
    ${chip(12, 12, 'Головна ліворуч (2.3 + 7.8)')}`);

  // Круговий рух 4.10 (детальна аеро-схема з деревами, будинками й розміткою)
  (function () {
    const cx = 200;
    const cy = 130;
    const body = `
      ${building(14, 14, 62, 44, false)}${building(324, 14, 62, 44, true)}
      ${tree(96, 26, 15, 0)}${tree(300, 26, 14, 1)}${tree(28, 232, 16, 2)}${tree(60, 238, 13, 0)}${tree(356, 226, 17, 1)}${tree(326, 240, 12, 2)}
      ${rect(0, cy - 36, 400, 72, 'url(#p3-sidewalk)')}${rect(0, cy - 36, 400, 72, 'url(#p3-tile)')}
      ${rect(cx - 36, 0, 72, 260, 'url(#p3-sidewalk)')}${rect(cx - 36, 0, 72, 260, 'url(#p3-tile)')}
      <circle cx="${cx}" cy="${cy}" r="94" fill="url(#p3-sidewalk)"/>
      ${rect(0, cy - 28, 400, 56, 'url(#p3-asph)')}${rect(cx - 28, 0, 56, 260, 'url(#p3-asph-v)')}
      <circle cx="${cx}" cy="${cy}" r="85" fill="url(#p3-asph)"/><circle cx="${cx}" cy="${cy}" r="85" fill="url(#p3-grain)"/>
      <circle cx="${cx}" cy="${cy}" r="85" fill="none" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="63" fill="none" stroke="#f8fafc" stroke-opacity="0.38" stroke-width="1.5" stroke-dasharray="10 10"/>
      <!-- Центральний зелений острівець з деревами -->
      <circle cx="${cx}" cy="${cy}" r="43" fill="#cbd5e1"/>
      <circle cx="${cx}" cy="${cy}" r="39" fill="url(#p3-grass)"/>
      ${tree(cx - 10, cy - 8, 13, 0)}${tree(cx + 12, cy + 6, 12, 2)}${tree(cx + 6, cy - 12, 9, 1)}
      ${ln(0, cy, cx - 87, cy)}${ln(cx + 87, cy, 400, cy)}${ln(cx, 0, cx, cy - 87)}${ln(cx, cy + 87, cx, 260)}
      <!-- Лінія 1.13 «Дати дорогу» при в’їзді на коло -->
      <polygon points="203,213 209,213 206,219" fill="#f8fafc"/><polygon points="212,213 218,213 215,219" fill="#f8fafc"/><polygon points="221,213 227,213 224,219" fill="#f8fafc"/>
      ${arrow('M162 180 A63 63 0 0 0 258 152', 'o')}
      ${arrow(`M${cx + 14} 214 V196`, 'b')}
      ${car(150, 170, 132, '#f59e0b', { label: 'А', lx: -26, ly: 8 })}
      ${car(cx + 14, 236, 0, '#dc2626', { label: 'Б' })}
      ${sign('4.10', 260, 200, 28)}
      ${chip(12, 12, 'Круговий рух · знак 4.10')}`;
    S['scene-roundabout'] = scene(400, 260, body);
  })();

  // Розмітка 1.11 (чистий аеро-вигляд без обрізаного тексту)
  S['scene-marking-1-11'] = scene(400, 220, `
    ${hroad({ top: 58, bottom: 162, center: 'none', trees: [[34, 24, 15, 0], [156, 20, 13, 1], [344, 24, 16, 2], [374, 30, 11, 0], [48, 194, 14, 2], [296, 196, 15, 1], [362, 192, 13, 0]] })}
    ${ln(0, 107, 400, 107, 'solid')}${ln(0, 113, 400, 113, 'dash')}
    ${arrow('M152 136 C192 136 198 84 240 84 H298 C334 84 340 136 374 136', 'b')}
    ${truck(260, 136, 90)}
    ${car(128, 136, 90, '#10b981', { label: 'А', blink: 'left' })}
    ${chip(12, 12, 'Розмітка 1.11')}`);

  // Зупинка біля пішохідного переходу
  S['scene-parking-cross'] = scene(400, 220, `
    ${hroad({ top: 68, bottom: 152, sw: 16, trees: [[34, 24, 16, 0], [342, 22, 17, 1], [372, 28, 12, 2], [38, 196, 15, 2], [358, 196, 14, 0]] })}
    ${zebraH(68, 152, 158, 28)}
    ${sign('5.38.1', 112, 184, 24)}
    ${car(246, 135, 90, '#dc2626')}
    ${dim(174, 182, 222, 182, '? м')}
    ${person(158, 94, 180, '#2563eb')}
    ${chip(12, 12, 'Зупинка біля переходу')}`);

  // Залізничний переїзд: вимушена зупинка на коліях (авто заглохло, пасажири вийшли, поїзд наближається, звуковий сигнал ?)
  S['scene-railway'] = scene(400, 236, `
    ${tree(32, 34, 15, 0)}${tree(66, 22, 12, 2)}${tree(364, 34, 16, 1)}${tree(38, 206, 14, 1)}${tree(356, 204, 15, 0)}
    ${railwayV(248, 0, 236, rect(220, 90, 56, 72, 'url(#p3-asph)'))}
    ${rect(0, 90, 220, 72, 'url(#p3-asph)')}${rect(276, 90, 124, 72, 'url(#p3-asph)')}
    ${rect(0, 90, 400, 72, 'url(#p3-grain)')}
    ${ln(0, 126, 214, 126)}${ln(282, 126, 400, 126)}
    <line x1="236" y1="90" x2="236" y2="162" stroke="#cbd5e1" stroke-width="3.2"/><line x1="260" y1="90" x2="260" y2="162" stroke="#cbd5e1" stroke-width="3.2"/>
    <!-- Опущений шлагбаум (червоно-білі смуги) зліва -->
    <rect x="197" y="128" width="6" height="36" rx="2" fill="#dc2626" stroke="#0f172a" stroke-width="0.6"/>
    <rect x="197" y="134" width="6" height="6" fill="#ffffff"/><rect x="197" y="146" width="6" height="6" fill="#ffffff"/><rect x="197" y="158" width="6" height="5" fill="#ffffff"/>
    <circle cx="200" cy="166" r="4.5" fill="#475569" stroke="#0f172a" stroke-width="0.8"/>
    <!-- Світлофор переїзду + знак 1.29 -->
    <rect x="182" y="172" width="3.5" height="38" fill="#475569"/>
    <rect x="170" y="168" width="28" height="14" rx="7" fill="#111827"/>
    <circle cx="177" cy="175" r="4.3" fill="#ef4444"><animate attributeName="opacity" values="1;0.25;1" dur="0.8s" repeatCount="indefinite"/></circle>
    <circle cx="191" cy="175" r="4.3" fill="#ef4444"><animate attributeName="opacity" values="0.25;1;0.25" dur="0.8s" repeatCount="indefinite"/></circle>
    ${sign('1.29', 148, 198, 28)}
    <!-- Пасажири відійшли на безпечну відстань -->
    ${person(104, 186, 210, '#0ea5e9')}${person(84, 196, 200, '#f59e0b')}
    <!-- Поїзд наближається зверху з увімкненим прожектором -->
    <polygon points="237,48 259,48 276,120 220,120" fill="#fef08a" opacity="0.26"/>
    <g filter="url(#p3-sh)">
      <rect x="232" y="-10" width="32" height="58" rx="8" fill="#15803d" stroke="#052e16" stroke-width="1.4"/>
      <rect x="236" y="-6" width="24" height="44" rx="5" fill="#16a34a"/>
      <path d="M236 33 Q248 39 260 33 L258 43 Q248 47 238 43 Z" fill="#1e293b"/>
      <circle cx="240" cy="44" r="3" fill="#fef08a"/><circle cx="256" cy="44" r="3" fill="#fef08a"/>
      <rect x="243" y="45" width="10" height="3" rx="1.2" fill="#facc15"/>
    </g>
    <!-- Заглохле авто на рейках із аварійкою та звуковими хвилями тривоги -->
    ${car(248, 144, 90, '#2563eb', { blink: 'hazard', label: 'ВИ', lx: -4, ly: 34 })}
    <!-- Хвилі звукового сигналу тривоги -->
    <g fill="none" stroke="#fde047" stroke-linecap="round">
      <path d="M280 133 Q290 144 280 155" stroke-width="2.4" opacity="0.95"/>
      <path d="M289 126 Q303 144 289 162" stroke-width="2.2" opacity="0.78"/>
      <path d="M298 119 Q316 144 298 169" stroke-width="2" opacity="0.58"/>
    </g>
    ${chip(346, 144, '🔊 ?', { center: true, fs: 12, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Авто заглохло на переїзді')}`);

  // Червоний + табличка із зеленою стрілкою
  S['scene-green-arrow'] = scene(400, 260, `
    ${rect(0, 0, 138, 260, 'url(#p3-sky)', 'rx="14"')}
    ${tlight(34, 34, { r: true, arrowPlate: true, k: 1.35, pole: 60 })}
    ${chip(69, 236, 'Червоний + стрілка', { center: true, fs: 10 })}
    ${inset(146, 10, 246, 240, `
      ${cross({ W: 246, H: 240, cx: 123, cy: 120, rw: 64, env: false })}
      ${tree(28, 28, 14, 0)}${tree(214, 28, 14, 1)}${tree(28, 212, 13, 2)}
      ${zebraH(88, 152, 192, 18)}
      ${arrow('M139 180 C139 150 154 136 236 136')}
      ${car(139, 204, 0, '#2563eb', { label: 'ВИ', lx: -24, blink: 'right' })}
      ${car(36, 136, 90, '#f59e0b')}
      ${person(192, 128, 0, '#0ea5e9')}`)}`);

  // ДХВ / ближнє світло поза населеним пунктом удень (знак виїзду з міста + сонце + увімкнені фари)
  S['scene-drl'] = scene(400, 225, `
    ${hroad({ top: 70, bottom: 154, trees: [[246, 28, 14, 2], [298, 26, 15, 1], [362, 198, 15, 0], [164, 198, 13, 1]] })}
    <!-- Світлові пучки ДХВ / ближнього світла обох авто вдень -->
    <polygon points="158,125 158,141 296,164 296,102" fill="url(#p3-beamR)"/>
    <polygon points="290,85 290,101 152,124 152,62" fill="url(#p3-beamL)"/>
    ${car(136, 133, 90, '#2563eb', { label: 'ВИ' })}
    ${car(312, 93, 270, '#ea580c')}
    <!-- Офіційний знак кінця населеного пункту 5.50 («КИЇВ» перекреслений) -->
    <g filter="url(#p3-sh-sm)">
      <ellipse cx="62" cy="212" rx="10" ry="3" fill="#0f172a" opacity="0.26"/>
      <rect x="59" y="190" width="3.5" height="22" fill="#475569"/>
      <rect x="30" y="168" width="62" height="24" rx="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <text x="61" y="184" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a" letter-spacing="0.04em">КИЇВ</text>
      <line x1="34" y1="190" x2="88" y2="170" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    ${sun(358, 34)}
    ${chip(258, 190, 'ДХВ / фари · коли?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Поза населеним пунктом · вдень')}`);

  // Спецавтомобіль
  S['scene-emergency'] = scene(400, 200, `
    ${hroad({ top: 50, bottom: 150, trees: [[38, 22, 14, 0], [358, 22, 15, 1], [60, 182, 13, 2], [336, 182, 14, 0]] })}
    ${arrow('M254 126 C284 126 292 138 342 138')}
    ${ambulance(96, 126, 90)}
    ${car(232, 126, 90, '#2563eb', { label: 'ВИ', blink: 'right' })}
    ${car(320, 76, 270, '#94a3b8')}
    ${chip(12, 12, 'Синій маячок + сирена')}`);

  // Виїзд із двору
  S['scene-yard-exit'] = scene(400, 230, `
    ${hroad({ top: 68, bottom: 140, sw: 14, trees: [[42, 24, 16, 0], [348, 24, 16, 1], [156, 26, 13, 2]] })}
    ${building(14, 164, 90, 56, false)}${building(298, 164, 88, 56, true)}
    ${rect(226, 140, 44, 90, 'url(#p3-asph-v)')}${rect(226, 140, 44, 90, 'url(#p3-grain)')}
    <rect x="218" y="156" width="7" height="74" fill="#cbd5e1"/><rect x="271" y="156" width="7" height="74" fill="#cbd5e1"/>
    ${arrow('M248 168 C248 134 260 121 320 121', 'o')}
    ${car(248, 192, 0, '#9333ea', { blink: 'right' })}
    ${car(112, 121, 90, '#2563eb', { label: 'ВИ' })}
    ${sign('3.29', 142, 180, 26)}
    ${chip(12, 12, 'Виїзд із двору (прилегла територія)')}`);

  // 4 смуги, подвійна суцільна
  S['scene-marking-1-3'] = scene(400, 230, `
    ${hroad({ top: 34, bottom: 196, center: 'double', lanes: [{ y: 74.5 }, { y: 155.5 }] })}
    ${car(302, 54, 270, '#ea580c')}${car(142, 95, 270, '#94a3b8')}
    ${car(120, 135, 90, '#2563eb', { label: 'ВИ', ly: 23 })}${car(282, 176, 90, '#10b981')}
    ${chip(200, 115, '?', { center: true, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 202, '4 смуги руху')}`);

  // Суцільна 1.1 + перешкода
  S['scene-marking-1-1'] = scene(400, 200, `
    ${hroad({ top: 50, bottom: 150, center: 'solid', trees: [[34, 22, 14, 1], [356, 22, 15, 0], [54, 180, 14, 2], [352, 180, 13, 1]] })}
    ${rect(222, 106, 52, 40, 'url(#p3-hatch)')}<rect x="222" y="106" width="52" height="40" fill="none" stroke="#ea580c" stroke-width="2"/>
    ${cone(214, 112)}${cone(214, 140)}${cone(282, 112)}${cone(282, 140)}
    ${arrow('M142 126 C176 126 184 78 222 78 H272 C306 78 310 126 344 126')}
    ${car(120, 126, 90, '#2563eb', { label: 'ВИ', blink: 'left' })}
    ${chip(186, 98, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Одинарна суцільна лінія 1.1')}`);

  // Жовта 1.4 біля бордюру
  S['scene-marking-1-4'] = scene(400, 200, `
    ${hroad({ top: 50, bottom: 150, sw: 14, trees: [[40, 20, 13, 0], [350, 20, 14, 2], [340, 182, 13, 1]] })}
    ${ln(120, 146, 344, 146, 'solid', '#facc15', 4.5)}
    ${car(84, 128, 90, '#2563eb', { label: 'ВИ', blink: 'right' })}
    ${chip(12, 12, 'Жовта суцільна лінія 1.4')}`);

  // Зигзаг 1.17
  S['scene-marking-1-17'] = scene(400, 200, `
    ${hroad({ top: 48, bottom: 148, sw: 14, trees: [[36, 18, 13, 1], [356, 18, 14, 0]] })}
    <polyline points="150,145 160,131 170,145 180,131 190,145 200,131 210,145 220,131 230,145 240,131 250,145 260,131 270,145 280,131 290,145" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="184" y="164" width="96" height="22" rx="4" fill="#93c5fd" stroke="#1d4ed8"/><rect x="184" y="160" width="96" height="6" rx="2" fill="#1e3a8a"/>
    ${busStopSign(308, 174, 22)}
    ${car(80, 124, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(12, 12, 'Жовта розмітка 1.17.1')}`);

  // Стоп-лінія + STOP
  S['scene-stop-line'] = scene(400, 260, `
    ${cross()}
    ${rect(201, 172, 31, 5, '#f8fafc')}
    ${sign('2.2', 256, 192, 28)}
    ${car(216, 202, 0, '#2563eb', { label: 'ВИ', lx: -25 })}
    ${car(84, 146, 90, '#ea580c')}
    ${chip(12, 12, 'Стоп-лінія 1.12')}`);

  // Подовжена переривчаста 1.6
  S['scene-marking-1-6'] = scene(400, 200, `
    ${hroad({ top: 50, bottom: 150, center: 'none', trees: [[36, 22, 14, 0], [356, 22, 15, 2], [44, 180, 14, 1], [344, 180, 13, 0]] })}
    ${ln(0, 100, 250, 100, 'long')}${ln(250, 100, 400, 100, 'solid')}
    ${truck(200, 126, 90)}
    ${car(96, 126, 90, '#2563eb', { label: 'ВИ', blink: 'left' })}
    ${chip(148, 82, '1.6', { center: true, fs: 10 })}${chip(330, 82, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Лінія наближення 1.6')}`);

  // Тимчасова розмітка на ділянці ремонту (нейтральний контур без спойлера кольору!)
  S['scene-temp-marking'] = scene(400, 215, `
    ${hroad({ top: 50, bottom: 158, trees: [[38, 22, 14, 1], [356, 22, 14, 0], [46, 188, 14, 2]] })}
    <!-- Тимчасова лінія об’їзду поверх постійної білої (нейтральний світло-сірий штрих, щоб не спойлерити колір) -->
    <path d="M0 108 H126 C176 108 196 80 250 80 H400" fill="none" stroke="#0f172a" stroke-width="6.5" opacity="0.45"/>
    <path d="M0 108 H126 C176 108 196 80 250 80 H400" fill="none" stroke="#cbd5e1" stroke-width="3.6" stroke-dasharray="14 8"/>
    ${rect(256, 108, 144, 46, 'url(#p3-hatch)')}<rect x="256" y="108" width="144" height="46" fill="none" stroke="#ea580c" stroke-width="1.8"/>
    ${cone(254, 114)}${cone(254, 148)}${cone(296, 112)}${cone(338, 112)}${cone(378, 112)}
    ${sign('1.37', 298, 186, 26)}
    ${car(108, 134, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(216, 78, '? колір', { center: true, fs: 10.5, bg: '#ffffff', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Ремонт · тимчасова розмітка')}`);

  function lightScene(state, caption) {
    return scene(400, 240, `
      ${rect(0, 0, 136, 240, 'url(#p3-sky)', 'rx="14"')}
      ${tlight(48, 22, Object.assign({ k: 1.45, pole: 56 }, state))}
      ${chip(68, 214, caption, { center: true, fs: 10 })}
      ${inset(144, 10, 248, 220, `
        ${cross({ W: 248, H: 220, cx: 124, cy: 100, rw: 60, env: false })}
        ${tree(28, 26, 13, 0)}${tree(218, 26, 13, 1)}${tree(28, 190, 13, 2)}
        ${rect(125, 140, 29, 4.5, '#f8fafc')}
        ${car(139, 172, 0, '#2563eb', { label: 'ВИ', lx: -24 })}
        ${car(40, 115, 90, '#ea580c')}`)}`);
  }
  S['scene-light-yellow-blink'] = lightScene({ y: true, blinkY: true }, 'Жовтий миготливий');
  S['scene-light-yellow'] = lightScene({ y: true }, 'Жовтий сигнал');
  S['scene-light-red-yellow'] = lightScene({ r: true, y: true }, 'Червоний + жовтий');

  // Покажчик повороту
  S['scene-turn-signal'] = scene(400, 210, `
    ${cross({ W: 400, H: 210, cx: 320, cy: 90, rw: 60, vFrom: 90, env: false })}
    ${tree(42, 24, 14, 0)}${tree(210, 22, 15, 1)}${tree(376, 180, 14, 2)}
    ${arrow('M132 105 H272 C298 105 305 118 305 196')}
    ${car(110, 105, 90, '#2563eb', { label: 'ВИ', blink: 'right' })}
    ${dim(132, 152, 286, 152, '? м до повороту')}
    ${chip(12, 12, 'Подача сигналу повороту')}`);

  // Одночасне перестроювання
  S['scene-lane-change'] = scene(400, 220, `
    ${hroad({ top: 38, bottom: 182, center: 'none', lanes: [{ y: 86 }, { y: 134 }] })}
    ${arrow('M172 62 C212 62 220 110 268 110')}
    ${arrow('M172 158 C212 158 220 110 268 110', 'r')}
    ${car(150, 62, 90, '#2563eb', { label: 'А', blink: 'right' })}
    ${car(150, 158, 90, '#dc2626', { label: 'Б', blink: 'left' })}
    ${chip(12, 190, 'Одночасне перестроювання')}`);

  // Задній хід на перехресті
  S['scene-reverse-cross'] = scene(400, 260, `
    ${cross()}
    ${arrow('M216 158 V236', 'r')}
    ${car(216, 132, 0, '#2563eb', { label: 'ВИ', reverse: true })}
    ${chip(12, 12, 'Задній хід на перехресті')}`);

  // Поворот ліворуч з трамвайної колії (трамвай повністю в кадрі!)
  S['scene-tram-left'] = scene(400, 270, `
    ${cross({ H: 270, cx: 256, cy: 135, rw: 76, h: 'none' })}
    ${tracksH(122)}${tracksH(148)}
    ${arrow('M192 148 C252 148 274 114 274 30')}
    ${tram(62, 148, 90)}
    ${car(168, 148, 90, '#2563eb', { label: 'ВИ', blink: 'left' })}
    ${chip(12, 12, 'Поворот із трамвайної колії')}`);

  // Безпечна дистанція між авто в одній смузі (правило ? секунд)
  S['scene-distance'] = scene(400, 205, `
    ${hroad({ top: 52, bottom: 146, trees: [[36, 22, 14, 0], [358, 22, 14, 1], [44, 178, 14, 2], [352, 178, 14, 0]] })}
    <!-- Пунктирні орієнтири від бамперів до розмірної лінії -->
    <line x1="138" y1="126" x2="138" y2="174" stroke="#fde047" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.8"/>
    <line x1="278" y1="126" x2="278" y2="174" stroke="#fde047" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.8"/>
    ${arrow('M328 122 H368', 'o', { solid: true })}
    ${car(302, 122, 90, '#ea580c')}
    ${car(114, 122, 90, '#2563eb', { label: 'ВИ' })}
    ${dim(138, 170, 278, 170, '? секунди')}
    ${chip(12, 12, 'Безпечна дистанція на сухій дорозі')}`);

  // Обгін vs випередження (чіткі стрілки напрямків смуг: зустрічна vs попутна!)
  S['scene-overtake-vs-pass'] = scene(400, 270, `
    ${hroad({ top: 18, bottom: 110, cy: 64 })}
    <text x="48" y="47" font-size="14" font-weight="800" fill="#f8fafc" opacity="0.55">←</text>
    <text x="48" y="92" font-size="14" font-weight="800" fill="#f8fafc" opacity="0.55">→</text>
    ${arrow('M116 87 C150 87 160 42 200 42 H252 C292 42 300 87 340 87', 'o')}
    ${car(364, 42, 270, '#ef4444')}
    ${truck(224, 87, 90)}${car(94, 87, 90, '#2563eb')}
    ${chip(12, 116, '1 · Виїзд на зустрічну смугу', { fs: 10 })}
    ${hroad({ top: 150, bottom: 242, cy: 196, center: 'dash' })}
    <text x="48" y="179" font-size="14" font-weight="800" fill="#f8fafc" opacity="0.55">→</text>
    <text x="48" y="224" font-size="14" font-weight="800" fill="#f8fafc" opacity="0.55">→</text>
    ${arrow('M146 173 H372', 'b')}
    ${truck(230, 219, 90)}${car(124, 173, 90, '#2563eb')}
    ${chip(12, 246, '2 · Обидві смуги попутні', { fs: 10 })}`);

  function overtakeAhead(kind) {
    const isRail = kind === 'rail';
    const obstacle = isRail
      ? railwayV(345, 0, 210, rect(317, 50, 56, 100, 'url(#p3-asph)')) + `<line x1="333" y1="50" x2="333" y2="150" stroke="#cbd5e1" stroke-width="3"/><line x1="357" y1="50" x2="357" y2="150" stroke="#cbd5e1" stroke-width="3"/>`
      : zebraH(50, 150, 322, 26);
    return scene(400, 210, `
      ${hroad({ top: 50, bottom: 150, trees: [[36, 22, 14, 0], [116, 20, 13, 1], [42, 182, 14, 2]] })}
      ${obstacle}
      ${rect(196, 52, isRail ? 120 : 112, 46, 'url(#p3-hatch)')}
      ${truck(170, 126, 90)}
      ${car(84, 126, 90, '#2563eb', { label: 'ВИ', blink: 'left' })}
      ${isRail ? sign('1.28', 290, 176, 24) : sign('5.38.1', 298, 176, 24)}
      ${dim(196, 28, isRail ? 316 : 308, 28, '? м')}
      ${chip(12, 182, isRail ? 'Обгін перед переїздом' : 'Обгін перед переходом', { fs: 10 })}`);
  }
  S['scene-overtake-crosswalk'] = overtakeAhead('walk');
  S['scene-overtake-railway'] = overtakeAhead('rail');

  // Обгін на перехресті
  S['scene-overtake-cross'] = scene(400, 260, `
    ${cross()}
    ${arrow('M184 176 V74 C184 52 216 54 216 30', 'r')}
    ${truck(216, 112, 0)}
    ${car(184, 198, 0, '#2563eb', { label: 'ВИ', lx: -26 })}
    ${chip(12, 12, 'Обгін на перехресті')}`);

  // Подвійний обгін
  S['scene-double-overtake'] = scene(400, 200, `
    ${hroad({ top: 50, bottom: 150, trees: [[34, 22, 14, 0], [356, 22, 15, 2], [44, 180, 14, 1], [350, 180, 14, 0]] })}
    ${arrow('M142 126 C170 126 178 98 196 86', 'r')}
    ${truck(272, 126, 90)}
    ${car(224, 76, 90, '#dc2626', { label: 'Б', blink: 'right' })}
    ${car(120, 126, 90, '#2563eb', { label: 'А', blink: 'left' })}
    ${chip(12, 12, 'Подвійний обгін')}`);

  // Перешкода на вашій смузі
  S['scene-obstacle-pass'] = scene(400, 200, `
    ${hroad({ top: 58, bottom: 142, trees: [[42, 24, 15, 1], [348, 22, 14, 0], [48, 178, 14, 2], [352, 178, 15, 1]] })}
    ${car(236, 120, 90, '#64748b', { blink: 'hazard' })}${cone(204, 120)}
    ${car(112, 120, 90, '#2563eb', { label: 'ВИ' })}
    ${car(330, 80, 270, '#ea580c', { label: 'З' })}
    ${chip(12, 12, 'Перешкода на вашій смузі')}`);

  // 3 м до суцільної
  S['scene-stop-3m'] = scene(400, 210, `
    ${hroad({ top: 28, bottom: 174, cy: 100, center: 'solid', sw: 14 })}
    ${car(240, 152, 90, '#dc2626')}
    ${dim(300, 140, 300, 102, '? м')}
    ${car(110, 64, 270, '#94a3b8')}
    ${chip(12, 186, 'Відстань до суцільної лінії')}`);

  // 30 м від зупинки маршрутних ТЗ (посадковий майданчик + знак 5.45.1 + чіткий вимір ? м)
  S['scene-bus-stop-30m'] = scene(400, 215, `
    ${hroad({ top: 58, bottom: 140, sw: 16, trees: [[36, 22, 15, 0], [356, 22, 14, 1], [44, 190, 14, 2]] })}
    <!-- Жовтий зигзаг зупинки 1.17.1 + павільйон і пасажири -->
    <polyline points="274,137 284,125 294,137 304,125 314,137 324,125 334,137 344,125 354,137 364,125 374,137" fill="none" stroke="#facc15" stroke-width="3" stroke-linejoin="round"/>
    <rect x="296" y="164" width="84" height="22" rx="4" fill="#93c5fd" stroke="#1d4ed8"/><rect x="296" y="160" width="84" height="6" rx="2" fill="#1e3a8a"/>
    ${person(316, 152, 0, '#0ea5e9')}${person(340, 152, 0, '#f59e0b')}
    ${busStopSign(276, 176, 26)}
    <!-- Лінії-орієнтири від бампера авто до початку зупинки -->
    <line x1="164" y1="122" x2="164" y2="88" stroke="#fde047" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.8"/>
    <line x1="274" y1="138" x2="274" y2="88" stroke="#fde047" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.8"/>
    ${car(140, 122, 90, '#2563eb', { label: 'ВИ', ly: 26 })}
    ${dim(164, 94, 274, 94, '? м')}
    ${chip(12, 12, 'Зупинка біля зупинки МТС')}`);

  // 2 м тротуару
  S['scene-sidewalk-2m'] = scene(400, 220, `
    ${rect(0, 38, 400, 82, 'url(#p3-asph)')}${rect(0, 38, 400, 82, 'url(#p3-grain)')}${ln(0, 79, 400, 79)}
    ${rect(0, 120, 400, 64, 'url(#p3-sidewalk)')}${rect(0, 120, 400, 64, 'url(#p3-tile)')}<line x1="0" y1="120" x2="400" y2="120" stroke="#94a3b8" stroke-width="2.2"/>
    ${building(0, 184, 400, 36, false)}
    ${car(198, 120, 90, '#2563eb', { label: 'ВИ' })}
    ${dim(252, 132, 252, 182, '? м')}
    ${person(324, 156, 270, '#0ea5e9')}
    ${chip(12, 12, 'Стоянка на тротуарі')}`);

  // 10 м від перехрестя
  S['scene-stop-10m-cross'] = scene(400, 260, `
    ${cross()}
    ${car(112, 151, 90, '#dc2626')}
    ${dim(134, 184, 168, 184, '? м')}
    ${car(216, 214, 0, '#2563eb', { label: 'ВИ' })}
    ${chip(12, 12, 'Зупинка біля перехрестя')}`);

  // Поворот ліворуч на зелений
  S['scene-left-turn-green'] = scene(400, 260, `
    ${cross()}
    ${zebraH(98, 162, 140, 18)}
    ${tlight(258, 172, { g: true, k: 0.42, pole: 22 })}
    ${arrow('M216 188 C216 140 190 114 98 114')}
    ${arrow('M184 72 V232', 'o')}
    ${car(216, 212, 0, '#2563eb', { label: 'ВИ', lx: -26, ly: 0, blink: 'left' })}
    ${car(184, 50, 180, '#ea580c', { label: 'З', lx: -26 })}
    ${person(140, 118, 0, '#10b981')}
    ${chip(12, 12, 'Поворот ліворуч на зелений')}`);

  // Затор за перехрестям (чіткий зелений сигнал, суцільний затор попереду, поперечний транспорт чекає!)
  S['scene-jam-cross'] = scene(400, 260, `
    ${cross()}
    ${rect(169, 99, 62, 62, 'url(#p3-hatch)', 'opacity="0.48"')}
    ${rect(201, 170, 31, 4.5, '#f8fafc')}
    ${tlight(252, 166, { g: true, k: 0.48, pole: 22 })}
    <!-- Щільний затор одразу за перехрестям -->
    ${car(216, 78, 0, '#64748b')}${car(216, 28, 0, '#94a3b8')}
    <!-- Поперечний потік, який заблокується при виїзді -->
    ${car(114, 146, 90, '#f59e0b')}
    ${arrow('M216 188 V138')}
    ${car(216, 214, 0, '#2563eb', { label: 'ВИ', lx: -26 })}
    ${chip(216, 128, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Зелений сигнал · затор попереду')}`);

  // Асфальт vs ґрунт
  S['scene-asphalt-dirt'] = scene(400, 260, `
    ${cross({ vFrom: 130, vFill: 'url(#p3-dirt)', sw: 0, v: 'none', env: false })}
    ${tree(42, 42, 17, 0)}${tree(82, 34, 14, 1)}${tree(344, 42, 18, 2)}${tree(54, 214, 16, 1)}${tree(334, 212, 17, 0)}
    ${rect(167, 162, 66, 18, 'url(#p3-asph)')}
    ${car(216, 214, 0, '#2563eb', { label: 'ВИ' })}
    ${car(84, 146, 90, '#ea580c')}
    ${chip(12, 12, 'Ґрунтова дорога → асфальтована')}`);

  // Дальнє світло 250 м
  S['scene-high-beam-250'] = scene(400, 220, `
    ${hroad({ top: 70, bottom: 150, fill: '#1e2532', night: true })}
    <polygon points="101,122 101,138 300,170 300,90" fill="url(#p3-beamR)"/>
    <polygon points="309,82 309,98 110,130 110,50" fill="url(#p3-beamL)"/>
    ${car(80, 130, 90, '#2563eb', { label: 'ВИ' })}
    ${car(330, 90, 270, '#ea580c')}
    ${dim(102, 190, 308, 190, '? м')}
    <circle cx="360" cy="34" r="13" fill="#e2e8f0"/><circle cx="366" cy="30" r="12" fill="#0d1522"/>
    <circle cx="60" cy="30" r="1.5" fill="#fff"/><circle cx="140" cy="20" r="1.2" fill="#fff"/><circle cx="250" cy="34" r="1.4" fill="#fff"/>
    ${chip(12, 12, 'Ніч · дальнє світло')}`, 'night');

  // Знак аварійної зупинки
  S['scene-warning-triangle'] = scene(400, 210, `
    ${hroad({ top: 50, bottom: 140, trees: [[36, 22, 14, 0], [354, 22, 15, 2], [44, 184, 14, 1], [354, 184, 14, 0]] })}
    ${car(290, 122, 90, '#2563eb', { blink: 'hazard', label: 'ВИ' })}
    <path d="M150 110 L163 133 H137 Z" fill="#ffffff" stroke="#dc2626" stroke-width="3.6" stroke-linejoin="round" filter="url(#p3-sh-sm)"/>
    ${dim(150, 168, 268, 168, '? м')}
    ${car(70, 94, 90, '#94a3b8')}
    ${chip(12, 12, 'Знак аварійної зупинки')}`);

  // Буксирування (чіткі сигнальні червоно-білі прапорці 200×200 мм на тросі)
  S['scene-towing'] = scene(400, 200, `
    ${hroad({ top: 58, bottom: 142, trees: [[40, 24, 15, 0], [356, 24, 14, 1], [44, 178, 14, 2], [354, 178, 14, 0]] })}
    <line x1="181" y1="120" x2="269" y2="120" stroke="#facc15" stroke-width="2.8"/>
    <g filter="url(#p3-sh-sm)">
      <rect x="202" y="102" width="14" height="14" rx="1.5" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="204" y1="114" x2="214" y2="104" stroke="#dc2626" stroke-width="2.6"/><line x1="209" y1="115" x2="215" y2="109" stroke="#dc2626" stroke-width="2"/>
      <line x1="209" y1="116" x2="209" y2="120" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="234" y="102" width="14" height="14" rx="1.5" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="236" y1="114" x2="246" y2="104" stroke="#dc2626" stroke-width="2.6"/><line x1="241" y1="115" x2="247" y2="109" stroke="#dc2626" stroke-width="2"/>
      <line x1="241" y1="116" x2="241" y2="120" stroke="#0f172a" stroke-width="1.5"/>
    </g>
    ${car(290, 120, 90, '#2563eb', { label: 'А' })}
    ${car(160, 120, 90, '#64748b', { blink: 'hazard', label: 'Б' })}
    ${dim(181, 164, 269, 164, '? м')}
    ${chip(12, 12, 'Гнучке зчеплення')}`);

  // Вантаж, що виступає (металік + литі диски + дерева на горизонті)
  S['scene-cargo-overhang'] = scene(400, 205, `
    <rect x="0" y="164" width="400" height="41" fill="url(#p3-asph)"/>
    <rect x="0" y="164" width="400" height="41" fill="url(#p3-grain)"/>
    <ellipse cx="168" cy="172" rx="134" ry="8" fill="#0f172a" opacity="0.28"/>
    <rect x="116" y="64" width="270" height="9" rx="3" fill="#b48a5a" stroke="#785630" stroke-width="1.2"/>
    <rect x="135" y="73" width="5" height="11" fill="#334155"/><rect x="225" y="73" width="5" height="11" fill="#334155"/>
    <path d="M28 152 V128 Q30 112 52 110 L92 106 L120 84 Q128 79 138 79 H226 Q239 79 248 90 L266 108 L294 113 Q306 117 306 132 V152 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.6"/>
    <path d="M28 152 V128 Q30 112 52 110 L92 106 L120 84 Q128 79 138 79 H226 Q239 79 248 90 L266 108 L294 113 Q306 117 306 132 V152 Z" fill="url(#p3-gloss)"/>
    <path d="M100 107 L125 87 H172 V107 Z" fill="url(#p3-glass)"/><path d="M180 87 H224 Q233 87 239 95 L250 107 H180 Z" fill="url(#p3-glass)"/>
    <circle cx="82" cy="153" r="19" fill="#111827"/><circle cx="82" cy="153" r="10" fill="#cbd5e1"/><circle cx="82" cy="153" r="4" fill="#475569"/>
    <circle cx="252" cy="153" r="19" fill="#111827"/><circle cx="252" cy="153" r="10" fill="#cbd5e1"/><circle cx="252" cy="153" r="4" fill="#475569"/>
    ${dim(306, 46, 386, 46, 'понад 1 м')}
    ${chip(372, 96, '?', { center: true, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Виступаючий вантаж')}`, 'plain');

  // Занос задньої осі — окремі наочні схеми для ПЕРЕДНЬОГО та ЗАДНЬОГО приводу (без спойлерів!)
  function skidScene(isFront) {
    const bodyColor = isFront ? '#2563eb' : '#dc2626';
    const driveColor = isFront ? '#38bdf8' : '#facc15';
    const wheelY = isFront ? -14 : 13;
    const wheelGlow = `
      <rect x="-14.5" y="${wheelY - 5}" width="4.2" height="10" rx="1.6" fill="${driveColor}" stroke="#0f172a" stroke-width="0.8"/>
      <rect x="10.3" y="${wheelY - 5}" width="4.2" height="10" rx="1.6" fill="${driveColor}" stroke="#0f172a" stroke-width="0.8"/>
      <line x1="-10" y1="${wheelY}" x2="10" y2="${wheelY}" stroke="${driveColor}" stroke-width="2" stroke-dasharray="3 2" opacity="0.85"/>`;
    const title = isFront ? 'Передній привід · занос задньої осі' : 'Задній привід · занос задньої осі';
    const driveTag = isFront ? 'Ведучі передні колеса' : 'Ведучі задні колеса';
    return scene(400, 220, `
      ${hroad({ top: 48, bottom: 172, fill: '#334155', trees: [[36, 20, 14, 0], [358, 22, 15, 1], [44, 198, 14, 2], [350, 198, 13, 0]] })}
      <!-- Слизька ділянка дороги (лід / мокрий асфальт) -->
      <ellipse cx="218" cy="112" rx="126" ry="44" fill="#38bdf8" opacity="0.16"/>
      <!-- Чорні сліди заносу задніх коліс -->
      <path d="M36 130 C110 130 156 122 198 100" fill="none" stroke="#0f172a" stroke-width="4.5" opacity="0.62"/>
      <path d="M36 144 C112 144 164 138 214 116" fill="none" stroke="#0f172a" stroke-width="4.5" opacity="0.62"/>
      <!-- Напрямок заносу задньої осі (дуга) -->
      ${arrow('M192 144 Q168 112 188 74', 'o', { solid: true })}
      ${chip(150, 74, 'Занос', { center: true, fs: 10, bg: '#ea580c', fg: '#ffffff', stroke: '#ffffff' })}
      <!-- Авто в заносі з підсвіченою ведучою віссю -->
      ${car(228, 118, 122, bodyColor, { extra: wheelGlow })}
      ${chip(324, 154, driveTag, { center: true, fs: 9.5, bg: '#0f172a', fg: driveColor, stroke: driveColor })}
      ${chip(12, 12, title)}`);
  }
  S['scene-skid'] = skidScene(true);
  S['scene-skid-fwd'] = skidScene(true);
  S['scene-skid-rwd'] = skidScene(false);

  // Аквапланування — наочний бічний розріз колеса на водяному клині (миттєво зрозуміло!)
  (function () {
    let rain = '';
    for (let i = 0; i < 24; i += 1) {
      const x = (i * 47 + 18) % 440;
      const y = (i * 29 + 8) % 148;
      rain += `<line x1="${x}" y1="${y}" x2="${x - 8}" y2="${y + 18}" stroke="#93c5fd" stroke-width="1.3" stroke-linecap="round" opacity="0.52"/>`;
    }
    // Реалістичні спиці диска (5 подвійних спиць)
    let spokes = '';
    for (let i = 0; i < 5; i += 1) {
      const a = (i * 72 - 18) * (Math.PI / 180);
      const a1 = a - 0.14;
      const a2 = a + 0.14;
      spokes += `<path d="M210 112 L${(210 + Math.cos(a1) * 42).toFixed(1)} ${(112 + Math.sin(a1) * 42).toFixed(1)} L${(210 + Math.cos(a2) * 42).toFixed(1)} ${(112 + Math.sin(a2) * 42).toFixed(1)} Z" fill="#cbd5e1" stroke="#475569" stroke-width="0.9"/>`;
    }
    // Зубці протектора по зовнішньому краю шини
    let treads = '';
    for (let deg = 0; deg < 360; deg += 15) {
      const rad = (deg * Math.PI) / 180;
      const x1 = 210 + Math.cos(rad) * 68;
      const y1 = 112 + Math.sin(rad) * 68;
      const x2 = 210 + Math.cos(rad) * 72.5;
      const y2 = 112 + Math.sin(rad) * 72.5;
      treads += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0f172a" stroke-width="4.2" stroke-linecap="round"/>`;
    }

    S['scene-aquaplaning'] = `<svg viewBox="0 0 440 240" xmlns="http://www.w3.org/2000/svg" role="img" class="pdr-scene" font-family="IBM Plex Sans, Arial, sans-serif">${DEFS}
      <defs>
        <linearGradient id="aq-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1e293b"/><stop offset="0.65" stop-color="#334155"/><stop offset="1" stop-color="#475569"/>
        </linearGradient>
        <linearGradient id="aq-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#38bdf8" stop-opacity="0.92"/><stop offset="1" stop-color="#0284c7" stop-opacity="0.95"/>
        </linearGradient>
        <radialGradient id="aq-tire" cx="42%" cy="36%" r="60%">
          <stop offset="0" stop-color="#374151"/><stop offset="0.6" stop-color="#1f2937"/><stop offset="1" stop-color="#0f172a"/>
        </radialGradient>
        <radialGradient id="aq-rim" cx="40%" cy="35%" r="60%">
          <stop offset="0" stop-color="#f8fafc"/><stop offset="0.6" stop-color="#94a3b8"/><stop offset="1" stop-color="#475569"/>
        </radialGradient>
      </defs>

      <!-- Дощове небо та дощ -->
      <rect width="440" height="240" rx="14" fill="url(#aq-sky)"/>
      ${rain}

      <!-- Дорожнє покриття (асфальт у розрізі) -->
      <rect x="0" y="196" width="440" height="44" fill="#272e3a"/>
      <rect x="0" y="196" width="440" height="44" fill="url(#p3-grain)"/>
      <line x1="0" y1="196" x2="440" y2="196" stroke="#64748b" stroke-width="2"/>
      <text x="22" y="223" font-size="11" font-weight="700" fill="#94a3b8" letter-spacing="0.06em">АСФАЛЬТ</text>

      <!-- Бризові дуги води спереду (праворуч) і ззаду (ліворуч) -->
      <path d="M276 184 Q306 164 334 152" fill="none" stroke="#7dd3fc" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
      <path d="M282 188 Q318 176 352 170" fill="none" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
      <path d="M144 182 Q108 158 76 132" fill="none" stroke="#7dd3fc" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>
      <path d="M138 186 Q96 170 60 156" fill="none" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
      <circle cx="342" cy="148" r="2.6" fill="#e0f2fe"/><circle cx="322" cy="142" r="2" fill="#bae6fd"/>
      <circle cx="66" cy="124" r="3" fill="#e0f2fe"/><circle cx="84" cy="118" r="2.2" fill="#bae6fd"/><circle cx="52" cy="148" r="2.2" fill="#7dd3fc"/>

      <!-- Шар води + чіткий ВОДЯНИЙ КЛИН під колесом -->
      <path d="M0 183 Q70 180 138 184 Q176 186 210 185 Q248 184 282 174 Q308 182 360 183 L440 183 V196 H0 Z" fill="url(#aq-water)"/>
      <!-- Виділена світла плівка клина між шиною і дорогою -->
      <path d="M168 185 Q210 186 276 177 L276 196 H168 Z" fill="#38bdf8" opacity="0.55"/>
      <path d="M166 190 H268" stroke="#e0f2fe" stroke-width="2" stroke-dasharray="6 4"/>

      <!-- Колесо (ПІДНЯТЕ на 11px над асфальтом!) -->
      <g filter="url(#p3-sh)">
        ${treads}
        <circle cx="210" cy="112" r="70" fill="url(#aq-tire)" stroke="#0f172a" stroke-width="2"/>
        <circle cx="210" cy="112" r="56" fill="none" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Литий диск -->
        <circle cx="210" cy="112" r="44" fill="#1e293b" stroke="#cbd5e1" stroke-width="3.5"/>
        ${spokes}
        <circle cx="210" cy="112" r="14" fill="url(#aq-rim)" stroke="#334155" stroke-width="1.5"/>
        <circle cx="210" cy="112" r="5" fill="#1e293b"/>
      </g>

      <!-- Стрілка напрямку руху авто (праворуч) + обертання -->
      <path d="M294 64 H362" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" marker-end="url(#pdrx-ab)"/>
      <text x="328" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#bae6fd">ВИСОКА ШВИДКІСТЬ</text>

      <!-- Стрілка підйомної сили води під колесом -->
      <path d="M210 194 V178" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round" marker-end="url(#pdrx-ao)"/>

      <!-- Зрозумілі підписи-виноски -->
      <g>
        <line x1="258" y1="186" x2="310" y2="122" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="258" cy="186" r="3.5" fill="#fde047"/>
        <rect x="294" y="96" width="134" height="36" rx="9" fill="rgba(15,23,42,0.88)" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="361" y="111" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7dd3fc">ВОДЯНИЙ КЛИН</text>
        <text x="361" y="124" text-anchor="middle" font-size="9.5" font-weight="600" fill="#e2e8f0">піднімає шину вгору</text>
      </g>

      <g>
        <line x1="188" y1="189" x2="108" y2="96" stroke="#f87171" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="188" cy="189" r="3.5" fill="#f87171"/>
        <rect x="14" y="64" width="128" height="36" rx="9" fill="rgba(15,23,42,0.88)" stroke="#f87171" stroke-width="1.2"/>
        <text x="78" y="79" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fca5a5">НЕМАЄ ЗЧЕПЛЕННЯ</text>
        <text x="78" y="92" text-anchor="middle" font-size="9.5" font-weight="600" fill="#e2e8f0">колесо «спливло»</text>
      </g>

      ${chip(14, 14, 'Аквапланування (розріз колеса)')}
    </svg>`;
  })();

  // Порівняння табличок 7.1.1 vs 7.2.1 (обидві поруч на стійках, без підказок)
  S['scene-plates-compare'] = scene(400, 200, `
    <rect x="0" y="168" width="400" height="32" fill="url(#p3-grass)"/>
    <line x1="0" y1="168" x2="400" y2="168" stroke="#5b7c47" stroke-width="1.5"/>
    <!-- Ліва стійка: 7.1.1 -->
    <ellipse cx="106" cy="182" rx="18" ry="4" fill="#0f172a" opacity="0.22"/>
    <rect x="101" y="128" width="6" height="54" rx="2" fill="#475569"/>
    <g filter="url(#p3-sh)">
      <image href="assets/signs/7.1.1.svg" x="34" y="64" width="140" height="70" preserveAspectRatio="xMidYMid meet"/>
    </g>
    ${chip(104, 34, '7.1.1', { center: true, fs: 11.5 })}
    <!-- Розділювач VS -->
    <line x1="200" y1="24" x2="200" y2="160" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.7"/>
    <g filter="url(#p3-sh-sm)">
      <circle cx="200" cy="99" r="14" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="200" y="103" text-anchor="middle" font-size="10.5" font-weight="800" fill="#f8fafc">VS</text>
    </g>
    <!-- Права стійка: 7.2.1 -->
    <ellipse cx="298" cy="182" rx="18" ry="4" fill="#0f172a" opacity="0.22"/>
    <rect x="293" y="128" width="6" height="54" rx="2" fill="#475569"/>
    <g filter="url(#p3-sh)">
      <image href="assets/signs/7.2.1.svg" x="226" y="64" width="140" height="70" preserveAspectRatio="xMidYMid meet"/>
    </g>
    ${chip(296, 34, '7.2.1', { center: true, fs: 11.5 })}`, 'plain');

  // Комбінація знака 3.29 «50» + табличка 7.5.1 (вантажівка) на одній опорі
  S['scene-329-751'] = scene(400, 230, `
    <rect x="0" y="190" width="400" height="40" fill="url(#p3-grass)"/>
    <rect x="0" y="212" width="400" height="18" fill="url(#p3-asph)"/>
    <line x1="0" y1="212" x2="400" y2="212" stroke="#cbd5e1" stroke-width="2"/>
    <ellipse cx="204" cy="204" rx="24" ry="5" fill="#0f172a" opacity="0.24"/>
    <rect x="196" y="110" width="8" height="94" rx="3" fill="#475569"/>
    <rect x="198" y="110" width="2" height="94" fill="#94a3b8" opacity="0.5"/>
    <g filter="url(#p3-sh)">
      <image href="assets/signs/3.29.svg" x="152" y="18" width="96" height="96" preserveAspectRatio="xMidYMid meet"/>
    </g>
    <g filter="url(#p3-sh)">
      <image href="assets/signs/7.5.1.svg" x="140" y="120" width="120" height="60" preserveAspectRatio="xMidYMid meet"/>
    </g>
    <line x1="256" y1="66" x2="294" y2="66" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="268" y1="150" x2="294" y2="150" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/>
    ${chip(322, 66, '3.29', { center: true, fs: 11 })}
    ${chip(322, 150, '7.5.1', { center: true, fs: 11 })}
    ${chip(12, 12, 'Комбінація знаків')}`, 'plain');

  // Розмітка 1.22 (білі прямокутники в шаховому порядку перед пристроєм зниження швидкості)
  S['scene-marking-1-22'] = scene(400, 205, `
    ${hroad({ top: 52, bottom: 152, trees: [[36, 22, 14, 0], [356, 22, 15, 1], [48, 180, 14, 2], [350, 180, 13, 0]] })}
    <!-- Шахова розмітка 1.22 на правій смузі -->
    <g fill="#f8fafc" opacity="0.95">
      <rect x="214" y="106" width="12" height="10" rx="1"/><rect x="214" y="128" width="12" height="10" rx="1"/>
      <rect x="228" y="117" width="12" height="10" rx="1"/><rect x="228" y="139" width="12" height="9" rx="1"/>
      <rect x="242" y="106" width="12" height="10" rx="1"/><rect x="242" y="128" width="12" height="10" rx="1"/>
    </g>
    <!-- Попереду прихована зона зі знаком ? (без спойлера) -->
    <rect x="308" y="104" width="18" height="46" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
    ${chip(317, 127, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${car(114, 127, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(234, 84, '1.22', { center: true, fs: 10 })}
    ${chip(12, 12, 'Горизонтальна розмітка 1.22')}`);

  // Внутрішній червоний світлофор + стоп-лінія 1.12 всередині великого перехрестя (п. 16.8)
  S['scene-internal-stop'] = scene(400, 260, `
    ${rect(0, 74, 400, 112, 'url(#p3-asph)')}${rect(0, 74, 400, 112, 'url(#p3-grain)')}
    ${rect(162, 0, 76, 260, 'url(#p3-asph-v)')}${rect(162, 0, 76, 260, 'url(#p3-grain)')}
    <!-- Центральна розділювальна смуга (газон) по горизонтальному бульвару -->
    ${rect(0, 118, 162, 24, 'url(#p3-grass)')}<line x1="0" y1="118" x2="162" y2="118" stroke="#cbd5e1" stroke-width="2"/><line x1="0" y1="142" x2="162" y2="142" stroke="#cbd5e1" stroke-width="2"/>
    ${rect(238, 118, 162, 24, 'url(#p3-grass)')}<line x1="238" y1="118" x2="400" y2="118" stroke="#cbd5e1" stroke-width="2"/><line x1="238" y1="142" x2="400" y2="142" stroke="#cbd5e1" stroke-width="2"/>
    ${tree(42, 34, 15, 0)}${tree(352, 34, 16, 1)}${tree(44, 226, 15, 2)}${tree(348, 224, 15, 0)}
    ${ln(200, 0, 200, 72)}${ln(200, 188, 200, 260)}
    <!-- Внутрішня стоп-лінія 1.12 + табличка СТОП + червоний світлофор посередині перехрестя -->
    ${rect(202, 117, 34, 5, '#f8fafc')}
    <rect x="244" y="122" width="32" height="14" rx="2.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    <text x="260" y="132" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">СТОП</text>
    ${tlight(282, 108, { r: true, k: 0.42, pole: 18 })}
    <!-- Поперечний потік зверху їде на свій зелений -->
    ${arrow('M320 96 H70', 'o')}
    ${car(338, 96, 270, '#ea580c')}
    <!-- Ваше авто всередині перехрестя перед внутрішньою стоп-лінією -->
    ${arrow('M218 144 V82')}
    ${car(218, 162, 0, '#2563eb', { label: 'ВИ', lx: -28, ly: 6 })}
    ${chip(218, 108, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Внутрішній світлофор + СТОП')}`);

  // Розворот біля залізничного переїзду: траєкторії А (до), Б (на), В (після) — однаковий колір без спойлера!
  S['scene-uturn-rail'] = scene(400, 235, `
    ${tree(34, 26, 14, 0)}${tree(364, 26, 15, 1)}${tree(38, 208, 14, 2)}${tree(358, 206, 15, 0)}
    ${railwayV(204, 0, 235, rect(176, 76, 56, 84, 'url(#p3-asph)'))}
    ${rect(0, 76, 176, 84, 'url(#p3-asph)')}${rect(232, 76, 168, 84, 'url(#p3-asph)')}
    ${rect(0, 76, 400, 84, 'url(#p3-grain)')}
    ${ln(0, 118, 170, 118)}${ln(238, 118, 400, 118)}
    <line x1="192" y1="76" x2="192" y2="160" stroke="#cbd5e1" stroke-width="3"/><line x1="216" y1="76" x2="216" y2="160" stroke="#cbd5e1" stroke-width="3"/>
    ${sign('1.29', 156, 192, 26)}
    <!-- 3 однакові за кольором траєкторії розвороту А, Б, В -->
    ${arrow('M74 139 H104 C132 139 132 97 104 97 H76', 'b')}
    ${arrow('M104 139 H192 C220 139 220 97 192 97 H162', 'b')}
    ${arrow('M192 139 H292 C320 139 320 97 292 97 H256', 'b')}
    ${badge(124, 118, 'А', '#38bdf8')}
    ${badge(204, 118, 'Б', '#38bdf8')}
    ${badge(312, 118, 'В', '#38bdf8')}
    ${car(52, 139, 90, '#2563eb', { label: 'ВИ', ly: 28 })}
    ${chip(12, 12, 'Розворот біля ж/д переїзду')}`);

  // Зупинка на лівому боці в місті (3-панельне порівняння 1 / 2 / 3 за п. 15.3)
  S['scene-left-stop'] = scene(400, 270, `
    <!-- Варіант 1: переривчаста осьова 1.5 -->
    ${hroad({ top: 14, bottom: 82, cy: 48, center: 'dash', edge: false })}
    ${car(224, 31, 90, '#2563eb')}
    ${badge(32, 48, '1', '#38bdf8')}
    ${chip(386, 54, 'Переривчаста', { right: true, center: false, fs: 9.5 })}
    <!-- Варіант 2: суцільна осьова 1.1 -->
    ${hroad({ top: 100, bottom: 168, cy: 134, center: 'solid', edge: false })}
    ${car(224, 117, 90, '#2563eb')}
    ${badge(32, 134, '2', '#38bdf8')}
    ${chip(386, 140, 'Суцільна 1.1', { right: true, center: false, fs: 9.5 })}
    <!-- Варіант 3: трамвайні колії посередині -->
    ${hroad({ top: 186, bottom: 254, cy: 220, center: 'none', edge: false })}
    ${tracksH(220, 0, 400)}
    ${car(224, 200, 90, '#2563eb')}
    ${badge(32, 220, '3', '#38bdf8')}
    ${chip(386, 226, 'Трамвайна колія', { right: true, center: false, fs: 9.5 })}`);

  // Посадка/висадка пасажирів трамвая посередині проїзної частини (п. 18.8)
  S['scene-tram-doors'] = scene(400, 220, `
    ${hroad({ top: 44, bottom: 164, cy: 86, center: 'none', sw: 18, trees: [[36, 18, 13, 0], [356, 18, 14, 1]] })}
    ${tracksH(70, 0, 400)}${tracksH(96, 0, 400)}
    ${tram(248, 96, 90)}
    <!-- Відкриті двері трамвая + пасажири йдуть на тротуар -->
    <rect x="218" y="106" width="16" height="4" rx="1" fill="#facc15"/>
    <rect x="262" y="106" width="16" height="4" rx="1" fill="#facc15"/>
    ${person(226, 132, 180, '#0ea5e9')}${person(268, 144, 180, '#f59e0b')}${person(246, 174, 0, '#10b981')}
    ${arrow('M124 138 H186', 'b')}
    ${car(98, 138, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(186, 138, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Посадка пасажирів у трамвай')}`);

  // Сусіднє авто зупинилося перед нерегульованим пішохідним переходом (п. 18.4)
  S['scene-crosswalk-blind'] = scene(400, 215, `
    ${hroad({ top: 54, bottom: 158, cy: 106, center: 'dash', sw: 16, trees: [[36, 20, 14, 0], [356, 20, 14, 1], [46, 192, 14, 2]] })}
    ${zebraH(54, 158, 286, 28)}
    ${sign('5.38.1', 332, 184, 26)}
    <!-- Вантажівка в правій смузі зупинилась перед переходом (затуляє огляд!) -->
    ${truck(214, 132, 90, '#f97316')}
    <!-- Пішохід виходить на зебру з-за вантажівки -->
    ${person(286, 136, 0, '#0ea5e9')}${person(286, 164, 0, '#ef4444')}
    <!-- Ваше авто наближається в лівій попутній смузі -->
    ${arrow('M140 82 H258', 'b')}
    ${car(114, 82, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(252, 82, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Сусіднє авто зупинилося перед переходом')}`);

  // Гірська дорога (крутий підйом 1.6) + перешкода на вашій смузі (п. 28.1)
  S['scene-mountain-yield'] = scene(400, 215, `
    ${hroad({ top: 56, bottom: 152, trees: [[32, 22, 15, 0], [362, 24, 16, 1], [354, 188, 15, 0]] })}
    <!-- Кам’яниста гірська перешкода на вашій смузі (підйом вправо →) -->
    ${rect(198, 108, 48, 38, 'url(#p3-hatch)')}<rect x="198" y="108" width="48" height="38" fill="none" stroke="#ea580c" stroke-width="2"/>
    ${cone(190, 114)}${cone(190, 140)}${cone(254, 114)}${cone(254, 140)}
    <!-- Знак 1.6 «Крутий підйом» + стрілки напрямку ухилу -->
    ${sign('1.6', 78, 184, 28)}
    ${chip(142, 184, 'ПІДЙОМ →', { center: true, fs: 9.5, bg: '#1d4ed8', fg: '#ffffff', stroke: '#93c5fd' })}
    ${chip(266, 26, '← СПУСК', { center: true, fs: 9.5, bg: '#b45309', fg: '#ffffff', stroke: '#fde68a' })}
    ${car(122, 128, 90, '#2563eb', { label: 'ВИ', blink: 'left' })}
    ${car(316, 80, 270, '#ea580c', { label: 'З' })}
    ${chip(12, 12, 'Гірська дорога · знак 1.6')}`);

  // Очікування перед переїздом без шлагбаума і світлофора (10 м до найближчої рейки, п. 20.4)
  S['scene-rail-wait'] = scene(400, 215, `
    ${tree(34, 24, 15, 0)}${tree(362, 24, 16, 1)}${tree(44, 188, 14, 2)}${tree(354, 188, 15, 0)}
    ${railwayV(308, 0, 215, rect(280, 62, 56, 92, 'url(#p3-asph)'))}
    ${rect(0, 62, 280, 92, 'url(#p3-asph)')}${rect(336, 62, 64, 92, 'url(#p3-asph)')}
    ${rect(0, 62, 400, 92, 'url(#p3-grain)')}
    ${ln(0, 108, 274, 108)}${ln(342, 108, 400, 108)}
    <line x1="296" y1="62" x2="296" y2="154" stroke="#cbd5e1" stroke-width="3.2"/><line x1="320" y1="62" x2="320" y2="154" stroke="#cbd5e1" stroke-width="3.2"/>
    ${sign('1.29', 262, 182, 26)}
    <!-- Лінії орієнтиру від переднього бампера авто до найближчої рейки -->
    <line x1="168" y1="130" x2="168" y2="34" stroke="#fde047" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.8"/>
    <line x1="296" y1="62" x2="296" y2="34" stroke="#fde047" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.8"/>
    ${dim(168, 38, 296, 38, '? м до рейки')}
    ${car(142, 130, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(12, 184, 'Переїзд без шлагбаума й світлофора', { fs: 10 })}`);

  // Виїзд автобуса із заїзного «кишені» зупинки в населеному пункті (п. 17.4)
  S['scene-bus-exit'] = scene(400, 220, `
    ${hroad({ top: 46, bottom: 138, cy: 92, sw: 14, trees: [[36, 18, 14, 0], [356, 18, 14, 1], [44, 194, 14, 2]] })}
    <!-- Заїзний «кишень» зупинки праворуч -->
    <path d="M168 138 L188 168 H326 L346 138 Z" fill="url(#p3-asph)"/>
    <path d="M168 138 L188 168 H326 L346 138" fill="none" stroke="#94a3b8" stroke-width="2.2"/>
    <rect x="218" y="176" width="84" height="20" rx="4" fill="#93c5fd" stroke="#1d4ed8"/><rect x="218" y="172" width="84" height="6" rx="2" fill="#1e3a8a"/>
    ${busStopSign(324, 184, 24)}
    <!-- Автобус виїжджає з «кишені» із лівим поворотником -->
    ${arrow('M286 150 C318 148 326 116 368 116', 'o')}
    <g transform="translate(254 150) rotate(90)" filter="url(#p3-sh)">
      <rect x="-13" y="-34" width="26" height="68" rx="6" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.1"/>
      <rect x="-10" y="-28" width="20" height="54" rx="3" fill="#38bdf8" opacity="0.32"/>
      <rect x="-10" y="-32" width="20" height="7" rx="2" fill="url(#p3-glass)"/>
      ${blinkDot(-12, -31)}${blinkDot(-12, 31)}
    </g>
    ${badge(254, 184, 'А', '#0284c7')}
    ${arrow('M136 116 H204', 'b')}
    ${car(112, 116, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(12, 12, 'Населений пункт · виїзд із «кишені»')}`);

  // Протитуманні фари та задній протитуманний ліхтар у тумані (<300 м, п. 19.5, 19.9)
  S['scene-fog-lights'] = scene(400, 215, `
    ${hroad({ top: 56, bottom: 156, fill: '#334155', trees: [[34, 22, 15, 0], [358, 22, 15, 1], [44, 188, 14, 2], [352, 188, 14, 0]] })}
    <!-- Густий туман (молочні напівпрозорі смуги) -->
    <rect x="0" y="0" width="400" height="215" rx="14" fill="#cbd5e1" opacity="0.22"/>
    <ellipse cx="100" cy="80" rx="90" ry="26" fill="#e2e8f0" opacity="0.28"/>
    <ellipse cx="300" cy="140" rx="100" ry="28" fill="#e2e8f0" opacity="0.26"/>
    <!-- Передній світловий пучок і яскравий червоний задній протитуманний ліхтар -->
    <polygon points="222,120 222,138 352,158 352,100" fill="url(#p3-beamR)"/>
    <polygon points="178,122 178,136 106,150 106,108" fill="#ef4444" opacity="0.42"/>
    ${car(200, 129, 90, '#2563eb', { label: 'ВИ' })}
    <circle cx="177" cy="129" r="5" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
    ${chip(116, 129, 'Задній ПТФ', { center: true, fs: 9.5, bg: '#b91c1c', fg: '#ffffff', stroke: '#fca5a5' })}
    ${chip(12, 12, 'Задній протитуманний ліхтар')}`);

  // Посадка/висадка пасажирів з боку суміжної смуги (ПДР п. 5.1)
  S['scene-passenger-boarding'] = scene(400, 215, `
    ${hroad({ top: 46, bottom: 156, cy: 101, center: 'dash', sw: 18, trees: [[34, 18, 13, 0], [358, 18, 14, 1], [360, 194, 13, 2]] })}
    <!-- Припарковане авто біля правого краю, відчинені ліві двері з боку суміжної смуги! -->
    ${car(258, 136, 90, '#1e293b')}
    <line x1="252" y1="124" x2="240" y2="110" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Пасажири стоять на суміжній смузі руху ліворуч від авто -->
    ${person(232, 108, 180, '#ef4444')}${person(214, 114, 160, '#f59e0b')}
    <!-- Попутна машина наближається по суміжній смузі -->
    ${arrow('M124 80 H206', 'o')}
    ${car(98, 80, 90, '#2563eb', { label: 'А' })}
    ${chip(224, 80, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 186, 'Посадка пасажирів із боку суміжної смуги', { fs: 10 })}`);

  // Реверсивний світлофор вимкнений над смугою з подвійною переривчастою розміткою 1.9 (п. 8.7.4)
  S['scene-reversible-light'] = scene(400, 225, `
    ${hroad({ top: 52, bottom: 182, center: 'none', edge: true })}
    <!-- Подвійна переривчаста лінія 1.9 по краях центральної реверсивної смуги -->
    ${ln(0, 92, 400, 92, 'dash', '#f8fafc', 2)}${ln(0, 97, 400, 97, 'dash', '#f8fafc', 2)}
    ${ln(0, 137, 400, 137, 'dash', '#f8fafc', 2)}${ln(0, 142, 400, 142, 'dash', '#f8fafc', 2)}
    <!-- Надсмуговий реверсивний світлофор (обидві секції ВИМКНЕНІ!) -->
    <line x1="264" y1="44" x2="264" y2="190" stroke="#64748b" stroke-width="3" opacity="0.75"/>
    <g filter="url(#p3-sh)">
      <rect x="238" y="96" width="52" height="28" rx="6" fill="#0f172a" stroke="#475569" stroke-width="1.6"/>
      <rect x="244" y="102" width="16" height="16" rx="3" fill="#1e293b"/>
      <path d="M248 106 L256 114 M256 106 L248 114" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
      <rect x="268" y="102" width="16" height="16" rx="3" fill="#1e293b"/>
      <path d="M276 105 V114 M272 111 L276 115 L280 111" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${chip(264, 136, 'Вимкнено', { center: true, fs: 9.5, bg: '#334155', fg: '#e2e8f0', stroke: '#64748b' })}
    ${arrow('M124 162 C158 162 164 117 206 117', 'b')}
    ${car(98, 162, 90, '#2563eb', { label: 'ВИ', blink: 'left' })}
    ${chip(186, 117, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Реверсивна смуга 1.9 · світлофор вимкнено')}`);

  // Т-подібний біло-місячний світлофор для трамваїв (горять ТІЛЬКИ 3 верхні сигнали, п. 8.7.5)
  S['scene-tram-light'] = scene(400, 230, `
    ${rect(0, 0, 146, 230, 'url(#p3-sky)', 'rx="14"')}
    <!-- Т-подібний корпус трамвайного світлофора -->
    <g transform="translate(26 30)" filter="url(#p3-sh)">
      <rect x="44" y="100" width="6" height="68" fill="#475569"/>
      <rect x="4" y="8" width="86" height="36" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
      <rect x="30" y="34" width="34" height="68" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
      <!-- 3 верхні біло-місячні сигнали ГОРЯТЬ -->
      <circle cx="22" cy="26" r="9" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>
      <circle cx="47" cy="26" r="9" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>
      <circle cx="72" cy="26" r="9" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>
      <!-- Нижній сигнал ВИМКНЕНИЙ -->
      <circle cx="47" cy="80" r="9" fill="#334155" stroke="#475569" stroke-width="1.5"/>
    </g>
    ${chip(73, 204, 'Світлофор п. 8.7.5', { center: true, fs: 10 })}
    ${inset(154, 10, 238, 210, `
      ${cross({ W: 238, H: 210, cx: 119, cy: 105, rw: 66, v: 'none', env: false })}
      <line x1="115" y1="0" x2="115" y2="210" stroke="#cbd5e1" stroke-width="1.8"/><line x1="123" y1="0" x2="123" y2="210" stroke="#cbd5e1" stroke-width="1.8"/>
      ${tram(119, 166, 0)}
      ${chip(119, 105, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}`)}`);

  // Зупинка на мосту: заборонена в Україні незалежно від кількості смуг (п. 15.9 «в»)
  S['scene-bridge-stop'] = scene(400, 235, `
    <!-- Річка під мостом -->
    <rect x="118" y="0" width="164" height="235" fill="#0284c7" opacity="0.72"/>
    <path d="M136 28 Q160 22 184 28 T232 28 M148 206 Q172 200 196 206 T252 206" fill="none" stroke="#bae6fd" stroke-width="2" opacity="0.6"/>
    <!-- Міст із 3 попутними смугами знизу -->
    <rect x="0" y="54" width="400" height="128" fill="url(#p3-asph)"/>
    <rect x="0" y="54" width="400" height="128" fill="url(#p3-grain)"/>
    <!-- Перила моста -->
    <rect x="108" y="48" width="184" height="7" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
    <rect x="108" y="181" width="184" height="7" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
    ${ln(0, 82, 400, 82, 'double', '#f8fafc', 2)}
    ${ln(0, 115, 400, 115, 'dash')}${ln(0, 148, 400, 148, 'dash')}
    <text x="44" y="102" font-size="11" font-weight="800" fill="#f8fafc" opacity="0.55">1 →</text>
    <text x="44" y="135" font-size="11" font-weight="800" fill="#f8fafc" opacity="0.55">2 →</text>
    <text x="44" y="168" font-size="11" font-weight="800" fill="#f8fafc" opacity="0.55">3 →</text>
    ${car(200, 165, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(254, 165, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Міст · 3 смуги в одному напрямку')}`);

  // Шкільний автобус зі знаком «Діти» та аварійкою (п. 18.9)
  S['scene-children-bus'] = scene(400, 215, `
    ${hroad({ top: 54, bottom: 152, sw: 16, trees: [[34, 20, 14, 0], [358, 20, 15, 1], [44, 190, 14, 2]] })}
    <!-- Жовтий автобус «ДІТИ» з увімкненою аварійкою біля узбіччя -->
    <g transform="translate(244 134) rotate(90)" filter="url(#p3-sh)">
      <rect x="-13" y="-36" width="26" height="72" rx="6" fill="#eab308" stroke="#854d0e" stroke-width="1.2"/>
      <rect x="-10" y="-30" width="20" height="58" rx="3" fill="#fef08a" opacity="0.35"/>
      <rect x="-10" y="-34" width="20" height="7" rx="2" fill="url(#p3-glass)"/>
      ${blinkDot(-12, -33)}${blinkDot(12, -33)}${blinkDot(-12, 33)}${blinkDot(12, 33)}
    </g>
    ${chip(244, 174, 'ДІТИ · аварійка', { center: true, fs: 9.5, bg: '#facc15', fg: '#0f172a', stroke: '#dc2626' })}
    ${person(296, 158, 0, '#0ea5e9')}${person(312, 164, 0, '#ec4899')}
    ${arrow('M124 128 H178', 'b')}
    ${car(98, 128, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(12, 12, 'Автобус зі знаком «Діти»')}`);

  // Сліпий пішохід із білою тростиною поза переходом (п. 18.5)
  S['scene-blind-pedestrian'] = scene(400, 215, `
    ${hroad({ top: 54, bottom: 152, sw: 16, trees: [[34, 20, 14, 0], [358, 20, 14, 1], [44, 190, 14, 2], [352, 190, 13, 0]] })}
    <!-- Пішохід на краю тротуару з витягнутою вперед білою тростиною (зебри НЕМАЄ!) -->
    ${person(254, 154, 0, '#0ea5e9')}
    <line x1="258" y1="150" x2="258" y2="122" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="258" cy="122" r="2.6" fill="#ef4444"/>
    ${chip(254, 184, 'Біла тростина', { center: true, fs: 9.5, bg: '#ffffff', fg: '#0f172a', stroke: '#0f172a' })}
    ${arrow('M136 128 H222', 'b')}
    ${car(110, 128, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(206, 102, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Поза пішохідним переходом')}`);

  // Вертикальна розмітка 2.2.1 — нижній край прогону мосту/тунелю (висота ≤ 5 м)
  S['scene-marking-2-2'] = scene(400, 225, `
    <!-- Небо та бетонна конструкція шляхопроводу/тунелю (вид спереду) -->
    <rect x="0" y="0" width="400" height="225" fill="#cbd5e1"/>
    <rect x="0" y="0" width="400" height="58" fill="#64748b"/>
    <!-- Бокові опори тунелю -->
    <rect x="0" y="58" width="52" height="167" fill="#475569"/>
    <rect x="348" y="58" width="52" height="167" fill="#475569"/>
    <!-- Внутрішній отвір тунелю -->
    <rect x="52" y="76" width="296" height="149" fill="#1e293b"/>
    <!-- Перспектива асфальту дороги всередині прогону -->
    <polygon points="52,225 110,136 290,136 348,225" fill="#334155"/>
    <line x1="200" y1="136" x2="200" y2="225" stroke="#f8fafc" stroke-width="2.5" stroke-dasharray="10 8"/>
    <line x1="56" y1="225" x2="112" y2="136" stroke="#f8fafc" stroke-width="2" opacity="0.7"/>
    <line x1="344" y1="225" x2="288" y2="136" stroke="#f8fafc" stroke-width="2" opacity="0.7"/>
    <!-- Світло в кінці тунелю -->
    <rect x="132" y="102" width="136" height="34" rx="4" fill="#94a3b8" opacity="0.45"/>
    <!-- Нижня балка прогону з чіткою ВЕРТИКАЛЬНОЮ РОЗМІТКОЮ 2.2.1 (чорно-білі вертикальні смуги) -->
    <rect x="48" y="56" width="304" height="22" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="56" y="57" width="16" height="20" fill="#0f172a"/><rect x="88" y="57" width="16" height="20" fill="#0f172a"/>
    <rect x="120" y="57" width="16" height="20" fill="#0f172a"/><rect x="152" y="57" width="16" height="20" fill="#0f172a"/>
    <rect x="184" y="57" width="16" height="20" fill="#0f172a"/><rect x="216" y="57" width="16" height="20" fill="#0f172a"/>
    <rect x="248" y="57" width="16" height="20" fill="#0f172a"/><rect x="280" y="57" width="16" height="20" fill="#0f172a"/>
    <rect x="312" y="57" width="16" height="20" fill="#0f172a"/>
    <!-- Жовта стрілка-акцент на розмітці + розмір висоти ? м -->
    <path d="M200 42 V54" stroke="#facc15" stroke-width="3" marker-end="url(#pdrx-ao)"/>
    ${dim(326, 80, 326, 214, '? м')}
    <!-- Автомобіль (вид ззаду), що під’їжджає до тунелю по правій смузі -->
    <g transform="translate(248 188)" filter="url(#p3-sh)">
      <rect x="-20" y="-12" width="40" height="22" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.2"/>
      <rect x="-14" y="-21" width="28" height="11" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1"/>
      <rect x="-11" y="-19" width="22" height="7" rx="2" fill="#93c5fd"/>
      <rect x="-17" y="-5" width="7" height="5" rx="1" fill="#ef4444"/><rect x="10" y="-5" width="7" height="5" rx="1" fill="#ef4444"/>
      <rect x="-16" y="10" width="7" height="5" rx="1.5" fill="#0f172a"/><rect x="9" y="10" width="7" height="5" rx="1.5" fill="#0f172a"/>
    </g>
    ${chip(12, 12, 'Вертикальна розмітка 2.2.1')}`);

  // Знак 5.20 «Початок додаткової смуги руху» на підйомі зі знаком 4.12 «40» на основній смузі
  S['scene-sign-5-20'] = scene(400, 230, `
    <!-- Асфальт із розширенням праворуч (початок додаткової смуги на підйомі) -->
    <rect x="0" y="0" width="400" height="230" fill="url(#p3-grass)"/>
    <polygon points="154,0 326,0 326,112 276,178 276,230 154,230" fill="url(#p3-asph)"/>
    <polygon points="154,0 326,0 326,112 276,178 276,230 154,230" fill="url(#p3-grain)"/>
    <!-- Розмітка смуг: зустрічна ліворуч, основна по центру, додаткова праворуч -->
    ${ln(212, 0, 212, 230, 'solid', '#f8fafc', 2.2)}
    ${ln(272, 0, 272, 168, 'dash', '#f8fafc', 2)}
    <line x1="156" y1="0" x2="156" y2="230" stroke="#f8fafc" stroke-width="2" opacity="0.85"/>
    <path d="M324 0 V112 L274 178 V230" fill="none" stroke="#f8fafc" stroke-width="2" opacity="0.85"/>
    <!-- Великий чіткий український знак 5.20 (ліворуч у вставці) -->
    <g transform="translate(18 46)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="112" height="142" rx="10" fill="#1d4ed8" stroke="#ffffff" stroke-width="3.5"/>
      <!-- Стрілка основної лівої смуги зі знаком 4.12 «40» -->
      <path d="M36 124 V26" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <polygon points="36,14 23,34 49,34" fill="#ffffff"/>
      <circle cx="36" cy="76" r="19" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.6"/>
      <text x="36" y="82.5" text-anchor="middle" font-size="17" font-weight="800" fill="#ffffff" font-family="system-ui,sans-serif">40</text>
      <!-- Стрілка початку правої додаткової смуги -->
      <path d="M36 118 C64 114 78 96 78 72 V34" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <polygon points="78,20 66,40 90,40" fill="#ffffff"/>
    </g>
    <!-- Напрямки смуг: зустрічна ліворуч (↓), основна по центру (↑), додаткова праворуч (↑) -->
    <text x="184" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="#f8fafc" opacity="0.55">↓</text>
    <text x="298" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="#f8fafc" opacity="0.55">↑</text>
    <!-- Потік на дорозі: авто у головній смузі + повільне авто перед початком додаткової смуги (без підказки) -->
    ${truck(244, 184, 0)}
    ${chip(272, 126, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${car(244, 54, 0, '#2563eb')}
    ${chip(12, 12, 'Підйом · знак 5.20', { fs: 9.5 })}`);

  // Т-подібне перехрестя із суцільною осьовою 1.3 (виняток п. 15.9 «ґ»)
  S['scene-t-stop-ok'] = scene(400, 235, `
    <rect x="0" y="0" width="400" height="235" fill="url(#p3-grass)"/>
    ${tree(42, 34, 15, 0)}${tree(356, 32, 16, 1)}${tree(60, 200, 14, 2)}${tree(342, 202, 15, 0)}
    <!-- Головна горизонтальна дорога + боковий проїзд знизу (Т-подібне перехрестя) -->
    <rect x="0" y="52" width="400" height="106" fill="url(#p3-asph)"/>
    <rect x="160" y="150" width="80" height="85" fill="url(#p3-asph-v)"/>
    <rect x="0" y="52" width="400" height="106" fill="url(#p3-grain)"/>
    <!-- Суцільна подвійна лінія 1.3 без розриву навпроти бокового проїзду -->
    <line x1="0" y1="54" x2="400" y2="54" stroke="#f8fafc" stroke-width="2"/>
    <line x1="0" y1="156" x2="160" y2="156" stroke="#f8fafc" stroke-width="2"/>
    <line x1="240" y1="156" x2="400" y2="156" stroke="#f8fafc" stroke-width="2"/>
    <line x1="162" y1="156" x2="162" y2="235" stroke="#f8fafc" stroke-width="2"/>
    <line x1="238" y1="156" x2="238" y2="235" stroke="#f8fafc" stroke-width="2"/>
    ${ln(0, 105, 400, 105, 'double', '#f8fafc', 2.2)}
    ${ln(200, 162, 200, 235, 'dash')}
    <!-- Автомобіль ВИ зупинився навпроти бокового проїзду біля верхнього краю (рух вліво) -->
    ${car(200, 72, 270, '#2563eb', { label: 'ВИ', lx: -34, ly: 0 })}
    ${dim(258, 72, 258, 104, '≥ 3 м')}
    ${chip(200, 128, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Т-подібне перехрестя · лінія 1.3')}`);

  // Знак 5.28 (раніше 5.25) «Смуга руху для аварійної зупинки» на крутому спуску
  S['scene-sign-5-28'] = scene(400, 230, `
    <rect x="0" y="0" width="400" height="230" fill="url(#p3-grass)"/>
    <!-- Дорога на спуск + гравійна аварійна смуга праворуч -->
    <rect x="172" y="0" width="110" height="230" fill="url(#p3-asph)"/>
    <rect x="172" y="0" width="110" height="230" fill="url(#p3-grain)"/>
    <!-- Гравійна кишеня аварійної зупинки -->
    <polygon points="282,118 352,66 352,14 314,14 282,58" fill="#d97706" opacity="0.65" stroke="#f8fafc" stroke-width="2"/>
    <rect x="314" y="14" width="38" height="10" fill="#dc2626"/>
    <rect x="323" y="14" width="10" height="10" fill="#ffffff"/>
    <rect x="342" y="14" width="10" height="10" fill="#ffffff"/>
    ${ln(227, 0, 227, 230, 'dash')}
    <line x1="174" y1="0" x2="174" y2="230" stroke="#f8fafc" stroke-width="2"/>
    <line x1="280" y1="0" x2="280" y2="230" stroke="#f8fafc" stroke-width="2"/>
    <!-- Офіційний синій знак 5.28 (5.25) із білою стрілкою та червоно-білою шаховою зоною -->
    <g transform="translate(22 50)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="116" height="136" rx="10" fill="#1d4ed8" stroke="#ffffff" stroke-width="3.5"/>
      <!-- Основна біла стрілка прямо -->
      <path d="M36 118 V24" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
      <polygon points="36,12 22,32 50,32" fill="#ffffff"/>
      <!-- Відгалуження праворуч в аварійний тупик із червоно-білими шашками -->
      <path d="M36 96 L78 58" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <rect x="64" y="30" width="32" height="32" rx="2" fill="#ffffff" stroke="#ffffff" stroke-width="1"/>
      <rect x="65" y="31" width="10" height="10" fill="#dc2626"/><rect x="85" y="31" width="10" height="10" fill="#dc2626"/>
      <rect x="75" y="41" width="10" height="10" fill="#dc2626"/>
      <rect x="65" y="51" width="10" height="10" fill="#dc2626"/><rect x="85" y="51" width="10" height="10" fill="#dc2626"/>
    </g>
    ${truck(254, 174, 0)}
    ${chip(12, 12, 'Крутий спуск · знак 5.28', { fs: 9.5 })}`);

  // Спецавтомобіль із синім і ЧЕРВОНИМ проблисковими маячками на дорозі з розділювальною смугою (п. 3.2)
  S['scene-red-beacon'] = scene(400, 225, `
    ${hroad({ top: 38, bottom: 186, cy: 112, center: 'none', trees: [[36, 16, 12, 0], [360, 16, 12, 1], [44, 208, 12, 2], [354, 208, 12, 0]] })}
    <!-- Розділювальна смуга (газон + бордюр) посередині -->
    <rect x="0" y="102" width="400" height="20" fill="#4d7c0f" stroke="#e2e8f0" stroke-width="2"/>
    ${ln(0, 70, 400, 70, 'dash')}${ln(0, 154, 400, 154, 'dash')}
    <!-- Зустрічне авто вгорі (рух ліворуч) -->
    ${car(288, 54, 270, '#94a3b8', { label: 'А' })}
    <!-- Патрульне авто знизу з СИНІМ і ЧЕРВОНИМ маячками (рух праворуч) -->
    ${car(112, 138, 90, '#f8fafc')}
    <!-- Синьо-червона проблискова балка + сяйво -->
    <circle cx="110" cy="133" r="10" fill="#3b82f6" opacity="0.38"/><circle cx="110" cy="143" r="10" fill="#ef4444" opacity="0.44"/>
    <rect x="108" y="130" width="5" height="8" rx="1.5" fill="#2563eb"/><rect x="108" y="138" width="5" height="8" rx="1.5" fill="#dc2626"/>
    ${chip(112, 174, 'Синій + ЧЕРВОНИЙ', { center: true, fs: 8.8, bg: '#dc2626', fg: '#ffffff', stroke: '#fca5a5' })}
    <!-- Ваше авто попереду в попутному напрямку -->
    ${car(280, 138, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(336, 168, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 10, 'Розділювальна смуга · спецсигнал')}`);

  // 1. Багатоколійний ж/д переїзд (1.30) + стовпчики 50 м (1.31.3 / 1.31.6) та 4 місця стоянки А/Б/В/Г
  S['scene-rail-50m-markers'] = scene(400, 230, `
    ${hroad({ top: 72, bottom: 158, trees: [[26, 26, 13, 0], [372, 26, 13, 1], [30, 206, 13, 2], [370, 206, 13, 0]] })}
    ${railwayV(200, 0, 230, rect(170, 72, 60, 86, 'url(#p3-asph)'))}
    <!-- Друга пара рейок (багатоколійний переїзд) -->
    <line x1="176" y1="0" x2="176" y2="230" stroke="#cbd5e1" stroke-width="2.4"/><line x1="192" y1="0" x2="192" y2="230" stroke="#cbd5e1" stroke-width="2.4"/>
    <line x1="208" y1="0" x2="208" y2="230" stroke="#cbd5e1" stroke-width="2.4"/><line x1="224" y1="0" x2="224" y2="230" stroke="#cbd5e1" stroke-width="2.4"/>
    ${sign('1.30', 156, 178, 24)}
    <!-- Односмугові знаки наближення до переїзду 50 м (1.31.3 / 1.31.6) з обох боків -->
    <g filter="url(#p3-sh-sm)">
      <rect x="86" y="166" width="12" height="24" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1"/><path d="M87 180 L97 174 V178 L87 184 Z" fill="#dc2626"/>
      <rect x="302" y="166" width="12" height="24" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1"/><path d="M313 180 L303 174 V178 L313 184 Z" fill="#dc2626"/>
    </g>
    ${chip(92, 202, '50 м', { center: true, fs: 9, bg: '#0f172a', fg: '#fde047', stroke: '#fde047' })}
    ${chip(308, 202, '50 м', { center: true, fs: 9, bg: '#0f172a', fg: '#fde047', stroke: '#fde047' })}
    <!-- 4 місця стоянки: А (до 50 м), Б (всередині 50 м), В (всередині 50 м), Г (за 50 м) -->
    ${car(46, 140, 90, '#2563eb', { label: 'А', ly: -23 })}
    ${car(134, 140, 90, '#ea580c', { label: 'Б', ly: -23 })}
    ${car(266, 140, 90, '#10b981', { label: 'В', ly: -23 })}
    ${car(354, 140, 90, '#a855f7', { label: 'Г', ly: -23 })}
    ${chip(12, 12, 'Стоянка біля ж/д переїзду')}`);

  // 2. Знак 2.1 «Дати дорогу» + трикутна розмітка 1.13 (місце зупинки А/Б/В)
  S['scene-yield-1-13'] = scene(400, 245, `
    ${cross({ cy: 96, env: false })}
    ${tree(42, 202, 16, 0)}${tree(354, 204, 15, 1)}
    <!-- Трикутники розмітки 1.13 поперек правої смуги -->
    <polygon points="204,136 213,136 208.5,146" fill="#f8fafc"/>
    <polygon points="217,136 226,136 221.5,146" fill="#f8fafc"/>
    ${sign('2.1', 262, 164, 28)}
    ${car(114, 112, 90, '#ea580c')}
    ${arrow('M140 112 H274', 'o')}
    ${car(216, 206, 0, '#2563eb', { label: 'ВИ', lx: -26 })}
    ${badge(256, 138, 'Б', '#38bdf8')}
    <line x1="236" y1="139" x2="244" y2="139" stroke="#38bdf8" stroke-width="2"/>
    ${chip(216, 158, '1.13', { center: true, fs: 9, bg: '#0f172a', fg: '#fde047', stroke: '#fde047' })}
    ${chip(12, 12, 'Знак 2.1 + розмітка 1.13')}`);

  // 3. Знаки 3.36 (непарні) і 3.37 (парні) одночасно з обох боків — час перестановки 19–24 год
  S['scene-336-337-swap'] = scene(400, 225, `
    ${hroad({ top: 68, bottom: 158, sw: 16, trees: [[36, 22, 14, 0], [362, 22, 14, 1], [42, 204, 13, 2], [358, 204, 13, 0]] })}
    ${sign('3.36', 120, 38, 34, true)}
    ${sign('3.37', 280, 186, 34, true)}
    ${car(198, 92, 270, '#64748b')}
    ${arrow('M198 112 V136', 'b')}
    ${car(198, 136, 90, '#2563eb', { label: 'ВИ', lx: 34, ly: 0 })}
    ${chip(200, 30, 'Час перестановки: ? : 00', { center: true, fs: 10, bg: '#0f172a', fg: '#fde047', stroke: '#fde047' })}
    ${chip(12, 196, '3.36 (непарні) + 3.37 (парні)', { fs: 9.5 })}`);

  // 4. Постійний синій знак 5.29 vs тимчасовий на жовтому фоні 4.1 «Рух прямо» (п. 8.2)
  S['scene-temp-41-vs-529'] = scene(400, 230, `
    <rect x="0" y="0" width="400" height="230" fill="url(#p3-grass)"/>
    <!-- Дорога з розділювальною смугою та розривом для розвороту -->
    <rect x="136" y="0" width="160" height="230" fill="url(#p3-asph)"/>
    <rect x="136" y="0" width="160" height="230" fill="url(#p3-grain)"/>
    <rect x="210" y="0" width="12" height="72" fill="#4d7c0f" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="210" y="128" width="12" height="102" fill="#4d7c0f" stroke="#e2e8f0" stroke-width="1.5"/>
    ${ln(172, 0, 172, 230, 'dash')}${ln(258, 0, 258, 230, 'dash')}
    <!-- Постійний знак 5.29 «Місце для розвороту» ліворуч -->
    <g transform="translate(22 46)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="46" height="46" rx="6" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.2"/>
      <path d="M31 35 V18 C31 11 15 11 15 18 V27" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="15,34 9,23 21,23" fill="#ffffff"/>
    </g>
    ${chip(45, 104, 'Постійний 5.29', { center: true, fs: 8.5 })}
    <!-- Тимчасовий знак 4.1 на ЖОВТОМУ фоні -->
    <g transform="translate(22 128)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="46" height="46" rx="6" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
      <circle cx="23" cy="23" r="17" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.8"/>
      <path d="M23 33 V15" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <polygon points="23,9 16,18 30,18" fill="#ffffff"/>
    </g>
    ${chip(45, 186, 'Тимчасовий 4.1', { center: true, fs: 8.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${arrow('M240 166 V100 C240 86 190 86 190 120', 'o')}
    ${car(240, 190, 0, '#2563eb', { label: 'ВИ', lx: 28 })}
    ${chip(216, 100, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 10, 'Тимчасовий vs постійний знак')}`);

  // 5. Знак 5.7.1 «Виїзд на дорогу з одностороннім рухом» (праворуч) — траєкторії А/Б/В/Г
  S['scene-sign-571-cross'] = scene(400, 255, `
    ${cross({ cy: 120, env: false })}
    ${tree(36, 34, 15, 0)}${tree(364, 34, 15, 1)}${tree(38, 224, 14, 2)}${tree(362, 224, 14, 0)}
    <!-- Великий чіткий знак 5.7.1 (біла стрілка праворуч на синьому прямокутнику) -->
    <g transform="translate(254 166)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="62" height="24" rx="4" fill="#1d4ed8" stroke="#ffffff" stroke-width="2"/>
      <path d="M10 12 H44" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
      <polygon points="54,12 40,5 40,19" fill="#ffffff"/>
    </g>
    <!-- 4 траєкторії: А (ліворуч - назустріч!), Б (прямо), В (праворуч), Г (розворот) -->
    ${arrow('M216 184 C216 122 184 104 94 104', 'r')}
    ${arrow('M216 184 V32', 'b')}
    ${arrow('M216 184 C216 146 238 136 312 136', 'b')}
    ${arrow('M216 184 V144 C216 124 184 124 184 150 V214', 'o')}
    ${badge(114, 104, 'А', '#ef4444')}
    ${badge(216, 52, 'Б', '#38bdf8')}
    ${badge(292, 136, 'В', '#38bdf8')}
    ${badge(162, 184, 'Г', '#fb923c')}
    ${car(216, 212, 0, '#2563eb', { label: 'ВИ', lx: 26 })}
    ${chip(12, 12, 'Знак 5.7.1 · виїзд', { fs: 9.5 })}`);

  // 6. Знак 5.29 «Місце для розвороту» — розворот (Б) vs поворот ліворуч у двір (А)
  S['scene-sign-529-left'] = scene(400, 230, `
    <rect x="0" y="0" width="400" height="230" fill="url(#p3-grass)"/>
    ${building(14, 24, 58, 42, true)}${tree(356, 36, 16, 1)}${tree(354, 194, 15, 0)}
    <!-- Вертикальна дорога + заїзд у двір ліворуч -->
    <rect x="148" y="0" width="112" height="230" fill="url(#p3-asph)"/>
    <rect x="0" y="88" width="152" height="46" fill="url(#p3-asph)"/>
    <rect x="148" y="0" width="112" height="230" fill="url(#p3-grain)"/>
    ${ln(204, 0, 204, 84, 'double', '#f8fafc', 2)}${ln(204, 136, 204, 230, 'double', '#f8fafc', 2)}
    <line x1="150" y1="0" x2="150" y2="88" stroke="#f8fafc" stroke-width="2"/><line x1="150" y1="134" x2="150" y2="230" stroke="#f8fafc" stroke-width="2"/>
    <line x1="258" y1="0" x2="258" y2="230" stroke="#f8fafc" stroke-width="2"/>
    <!-- Знак 5.29 праворуч -->
    <g transform="translate(278 134)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="48" height="48" rx="6" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.2"/>
      <path d="M32 37 V19 C32 11 16 11 16 19 V28" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="16,35 10,24 22,24" fill="#ffffff"/>
    </g>
    ${arrow('M232 168 C232 118 204 110 88 110', 'o')}
    ${arrow('M232 168 V116 C232 96 176 96 176 126 V190', 'b')}
    ${badge(110, 110, 'А', '#fb923c')}
    ${badge(176, 174, 'Б', '#38bdf8')}
    ${car(232, 192, 0, '#2563eb', { label: 'ВИ', lx: 28 })}
    ${chip(12, 12, 'Знак 5.29 · двір ліворуч')}`);

  // 7. Коробчаста розмітка 1.10.3 («вафельниця») жовтого кольору на перехресті
  S['scene-marking-1-10-3'] = scene(400, 250, `
    ${cross({ cy: 125, rw: 76 })}
    <!-- Жовта коробчаста «вафельна» сітка 1.10.3 у центрі перехрестя -->
    <rect x="163" y="88" width="74" height="74" fill="rgba(250,204,21,0.14)" stroke="#facc15" stroke-width="2.6"/>
    <g stroke="#facc15" stroke-width="1.8" opacity="0.92">
      <line x1="163" y1="112" x2="187" y2="88"/><line x1="163" y1="138" x2="213" y2="88"/><line x1="163" y1="162" x2="237" y2="88"/>
      <line x1="187" y1="162" x2="237" y2="112"/><line x1="213" y1="162" x2="237" y2="138"/>
      <line x1="163" y1="138" x2="187" y2="162"/><line x1="163" y1="112" x2="213" y2="162"/><line x1="163" y1="88" x2="237" y2="162"/>
      <line x1="187" y1="88" x2="237" y2="138"/><line x1="213" y1="88" x2="237" y2="112"/>
    </g>
    ${tlight(260, 162, { g: true, k: 0.45, pole: 20 })}
    ${car(218, 56, 0, '#64748b')}${car(218, 16, 0, '#94a3b8')}
    ${car(218, 212, 0, '#2563eb', { label: 'ВИ', lx: -26 })}
    ${chip(200, 125, '1.10.3', { center: true, fs: 10, bg: '#0f172a', fg: '#facc15', stroke: '#facc15' })}
    ${chip(12, 12, 'Жовта коробчаста розмітка')}`);

  // 8. Вертикальна розмітка 2.7 (чорно-білий бордюр на небезпечному повороті)
  S['scene-marking-2-7'] = scene(400, 220, `
    <rect x="0" y="0" width="400" height="220" fill="url(#p3-grass)"/>
    ${tree(46, 36, 15, 0)}${tree(350, 34, 16, 1)}${tree(344, 188, 15, 2)}
    <!-- Плавно вигнута дорога -->
    <path d="M-20 170 Q190 120 420 155" fill="none" stroke="#454d5b" stroke-width="104"/>
    <path d="M-20 170 Q190 120 420 155" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-dasharray="14 10"/>
    <!-- Чорно-білий підвищений бордюр — ВЕРТИКАЛЬНА РОЗМІТКА 2.7 по нижньому краю -->
    <path d="M-10 220 Q190 172 410 206" fill="none" stroke="#ffffff" stroke-width="10"/>
    <path d="M-10 220 Q190 172 410 206" fill="none" stroke="#0f172a" stroke-width="9" stroke-dasharray="16 16"/>
    ${car(196, 162, 82, '#2563eb', { label: 'ВИ', ly: -26 })}
    ${chip(200, 198, 'Розмітка 2.7', { center: true, fs: 9.5, bg: '#0f172a', fg: '#fde047', stroke: '#fde047' })}
    ${chip(12, 12, 'Чорно-білий бордюр на повороті')}`);

  // 9. Регулювальник (руки в сторони) поверх ЧЕРВОНОГО світлофора + авто та трамвай із правим поворотом
  S['scene-ctrl-tram-right'] = scene(400, 260, `
    ${cross({ cy: 126, rw: 76, v: 'none', h: 'none' })}
    <!-- Трамвайні колії по центру + поворот колії праворуч -->
    <line x1="184" y1="0" x2="184" y2="260" stroke="#cbd5e1" stroke-width="1.8"/><line x1="192" y1="0" x2="192" y2="260" stroke="#cbd5e1" stroke-width="1.8"/>
    <path d="M188 180 C188 140 212 130 274 130" fill="none" stroke="#cbd5e1" stroke-width="3.6"/>
    <path d="M188 180 C188 140 212 130 274 130" fill="none" stroke="#454d5b" stroke-width="1.4"/>
    <!-- Червоний світлофор (показує СТОП, але регулювальник головніший!) -->
    ${tlight(260, 152, { r: true, k: 0.48, pole: 20 })}
    <!-- Регулювальник у центрі: лівий бік до нас, руки в сторони -->
    <g transform="translate(200 126) rotate(270)" filter="url(#p3-sh-sm)">
      <ellipse rx="11" ry="6" fill="#1e3a8a"/>
      <line x1="-11" y1="0" x2="-26" y2="0" stroke="#1e3a8a" stroke-width="4.4" stroke-linecap="round"/>
      <line x1="11" y1="0" x2="26" y2="0" stroke="#1e3a8a" stroke-width="4.4" stroke-linecap="round"/>
      <line x1="26" y1="0" x2="36" y2="0" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="26" y1="0" x2="36" y2="0" stroke="#0f172a" stroke-width="3.2" stroke-dasharray="3.5 3.5"/>
      <circle r="5" fill="#f2c9a0"/><rect x="-4" y="-8" width="8" height="3.2" rx="1" fill="#0f172a"/>
    </g>
    ${tram(186, 212, 0, { label: 'Т' }).replace('cx="212"', 'cx="154"').replace('x="212"', 'x="154"')}
    ${car(224, 212, 0, '#2563eb', { label: 'А', lx: 26, blink: 'right' })}
    ${arrow('M194 176 C204 148 228 134 274 134', 'o')}
    ${chip(12, 12, 'Червоний + регулювальник', { fs: 9.5 })}`);

  // 10. Основний червоний + зелена стрілка ЛІВОРУЧ у додатковій секції (поворот А + розворот Б)
  S['scene-left-arrow-uturn'] = scene(400, 250, `
    ${cross({ cy: 112, rw: 76, env: false })}
    ${tree(34, 34, 15, 0)}${tree(366, 34, 15, 1)}${tree(36, 220, 14, 2)}
    <!-- Світлофор із основним ЧЕРВОНИМ та зеленою ЛІВОЮ додатковою секцією -->
    <g transform="translate(260 144) scale(0.56)" filter="url(#p3-sh)">
      <rect x="28" y="0" width="28" height="76" rx="7" fill="#1e293b" stroke="#0f172a"/>
      <circle cx="42" cy="15" r="8.5" fill="#ef4444" stroke="#ef4444" stroke-opacity="0.45" stroke-width="5"/>
      <circle cx="42" cy="38" r="8.5" fill="#334155"/><circle cx="42" cy="61" r="8.5" fill="#334155"/>
      <!-- Ліва додаткова секція з зеленою стрілкою ліворуч -->
      <rect x="0" y="46" width="28" height="28" rx="6" fill="#1e293b" stroke="#0f172a"/>
      <circle cx="14" cy="60" r="10" fill="#14532d"/>
      <path d="M21 60 H9 M13 55 L8 60 L13 65" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${arrow('M210 176 C210 116 176 96 86 96', 'b')}
    ${arrow('M210 176 V128 C210 108 176 108 176 136 V206', 'o')}
    ${badge(114, 96, 'А', '#38bdf8')}
    ${badge(154, 174, 'Б', '#fb923c')}
    ${car(210, 206, 0, '#2563eb', { label: 'ВИ', lx: 26, blink: 'left' })}
    ${chip(12, 12, 'Червоний + зелена дод. секція ліворуч', { fs: 9.5 })}`);

  // 11. Ж/Д переїзд: два поперемінно миготливих ЧЕРВОНИХ вогні при піднятому шлагбаумі (п. 20.5 «в»)
  S['scene-rail-red-open'] = scene(400, 225, `
    ${hroad({ top: 76, bottom: 162, trees: [[32, 26, 14, 0], [364, 26, 14, 1], [36, 204, 13, 2]] })}
    ${railwayV(268, 0, 225, rect(240, 76, 56, 86, 'url(#p3-asph)'))}
    <!-- Піднятий шлагбаум (вертикально відкритий біля колій) -->
    <g transform="translate(232 174)" filter="url(#p3-sh-sm)">
      <rect x="-5" y="-5" width="10" height="10" rx="2" fill="#475569"/>
      <line x1="0" y1="0" x2="0" y2="-36" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="0" y2="-36" stroke="#dc2626" stroke-width="5" stroke-dasharray="7 7" stroke-linecap="round"/>
    </g>
    <!-- Залізничний світлофор 8.7.6: ДВА миготливих ЧЕРВОНИХ сигнали -->
    <g transform="translate(174 12)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="60" height="32" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="17" cy="16" r="9.5" fill="#ef4444" stroke="#ef4444" stroke-opacity="0.45" stroke-width="4"><animate attributeName="opacity" values="1;1;0.2;0.2" dur="0.9s" repeatCount="indefinite"/></circle>
      <circle cx="43" cy="16" r="9.5" fill="#ef4444" stroke="#ef4444" stroke-opacity="0.45" stroke-width="4"><animate attributeName="opacity" values="0.2;0.2;1;1" dur="0.9s" repeatCount="indefinite"/></circle>
    </g>
    ${chip(176, 56, 'Шлагбаум відкритий', { center: true, fs: 9, bg: '#0f172a', fg: '#fde047', stroke: '#fde047' })}
    ${car(114, 140, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(176, 140, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Світлофор 8.7.6', { fs: 9.5 })}`);

  // 12. Ж/Д переїзд без розмітки смуг — два авто поруч у два ряди (п. 20.4)
  S['scene-rail-two-rows'] = scene(400, 225, `
    ${hroad({ top: 56, bottom: 174, center: 'none', trees: [[32, 20, 13, 0], [364, 20, 13, 1], [36, 206, 13, 2]] })}
    ${railwayV(288, 0, 225, rect(260, 56, 56, 118, 'url(#p3-asph)'))}
    <!-- Широка дорога БЕЗ розмітки смуг, два авто намагаються їхати в 2 ряди -->
    ${arrow('M178 100 H248', 'o')}
    ${arrow('M178 144 H248', 'b')}
    ${car(136, 100, 90, '#ea580c', { label: 'А', ly: -23 })}
    ${car(136, 144, 90, '#2563eb', { label: 'Б', ly: 24 })}
    ${chip(216, 122, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Переїзд без розмітки смуг')}`);

  // 13. Поворот ліворуч і праворуч на зелений — пішоходи на переходах (п. 16.2)
  S['scene-turn-yield-peds'] = scene(400, 255, `
    ${cross({ cy: 126, rw: 76 })}
    ${zebraH(88, 164, 144, 20)}
    ${zebraH(88, 164, 256, 20)}
    ${tlight(268, 166, { g: true, k: 0.44, pole: 18 })}
    ${arrow('M220 186 C220 144 242 142 308 142', 'b')}
    ${arrow('M184 68 C184 114 216 142 290 142', 'o')}
    ${car(220, 212, 0, '#2563eb', { label: 'А', lx: 25, blink: 'right' })}
    ${car(184, 46, 180, '#ea580c', { label: 'Б', lx: 34, ly: 2, blink: 'left' })}
    ${person(256, 118, 180, '#10b981')}${person(256, 148, 0, '#ec4899')}
    ${person(144, 126, 0, '#0ea5e9')}
    ${chip(12, 12, 'Поворот на зелений', { fs: 9.5 })}`);

  // 14. Панель приладів (Тема 45): ЧЕРВОНИЙ індикатор перегріву охолоджувальної рідини
  S['scene-dash-coolant'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="#0b1120"/>
    <!-- Приладова панель з м’яким підсвічуванням -->
    <rect x="26" y="24" width="348" height="167" rx="20" fill="#111827" stroke="#334155" stroke-width="2"/>
    <!-- Сусідні приглушені шкали для реалізму приладки -->
    <circle cx="94" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M62 130 A38 38 0 1 1 126 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <line x1="94" y1="112" x2="112" y2="86" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="306" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M274 130 A38 38 0 1 1 338 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <line x1="306" y1="112" x2="328" y2="96" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Центральне вікно попередження із ЧЕРВОНИМ термометром над хвилями -->
    <rect x="150" y="54" width="100" height="108" rx="14" fill="#1f1116" stroke="#ef4444" stroke-width="2"/>
    <g transform="translate(200 108)" fill="none" stroke="#ef4444" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
      <!-- Стрижень термометра + мітки -->
      <line x1="0" y1="-32" x2="0" y2="6"/>
      <line x1="2" y1="-24" x2="12" y2="-24"/><line x1="2" y1="-15" x2="12" y2="-15"/><line x1="2" y1="-6" x2="12" y2="-6"/>
      <circle cx="0" cy="10" r="6.5" fill="#ef4444"/>
      <!-- Хвилі рідини знизу -->
      <path d="M-24 16 Q-16 11 -8 16 T8 16 T24 16"/>
      <path d="M-26 28 Q-17 22 -8 28 T8 28 T26 28"/>
    </g>
    ${chip(12, 12, 'Панель приладів · індикатор')}`, 'night');

  // 15. Панель приладів (Тема 45): ЧЕРВОНИЙ індикатор відчинених дверей
  S['scene-dash-door'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="#0b1120"/>
    <rect x="26" y="24" width="348" height="167" rx="20" fill="#111827" stroke="#334155" stroke-width="2"/>
    <circle cx="94" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M62 130 A38 38 0 1 1 126 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <circle cx="306" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M274 130 A38 38 0 1 1 338 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <!-- Центральний екран із ЧЕРВОНОЮ піктограмою авто з відчиненими дверима -->
    <rect x="150" y="54" width="100" height="108" rx="14" fill="#1f1116" stroke="#ef4444" stroke-width="2"/>
    <g transform="translate(200 108)" fill="none" stroke="#ef4444" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <!-- Контур авто згори -->
      <path d="M-12 -30 Q0 -36 12 -30 L14 -14 V-12 M14 10 V24 Q0 32 -14 24 V10 M-14 -12 V-14 L-12 -30"/>
      <!-- Лобове і заднє скло -->
      <path d="M-9 -16 Q0 -21 9 -16 M-8 14 Q0 18 8 14" stroke-width="2.4"/>
      <!-- Відчинені бокові двері ліворуч і праворуч -->
      <path d="M-14 -10 L-30 6 L-14 8" fill="rgba(239,68,68,0.22)"/>
      <path d="M14 -10 L30 6 L14 8" fill="rgba(239,68,68,0.22)"/>
    </g>
    ${chip(12, 12, 'Панель приладів · індикатор')}`, 'night');

  // 16. Знак сервісу 6.7.2 із БЛАКИТНОЮ паливною колонкою (Газова заправна станція)
  S['scene-sign-672-gas'] = scene(400, 220, `
    <!-- Чіткий офіційний синій сервісний знак 6.7.2 із блакитним символом колонки -->
    <g transform="translate(158 18)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="136" height="184" rx="14" fill="#1d4ed8" stroke="#ffffff" stroke-width="3.5"/>
      <rect x="14" y="16" width="108" height="108" rx="10" fill="#ffffff"/>
      <!-- Блакитна заправна колонка (колір палива за ДСТУ: блакитний = газ) -->
      <g transform="translate(68 72)">
        <rect x="-24" y="-34" width="34" height="62" rx="5" fill="#0284c7"/>
        <rect x="-18" y="-26" width="22" height="18" rx="2.5" fill="#e0f2fe"/>
        <rect x="-28" y="28" width="42" height="6" rx="2" fill="#0284c7"/>
        <!-- Шланг і пістолет -->
        <path d="M10 -14 H18 Q24 -14 24 -6 V14 Q24 22 18 22 Q12 22 12 14 V2" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
        <path d="M12 -24 L24 -16" stroke="#0284c7" stroke-width="5.5" stroke-linecap="round"/>
      </g>
      <text x="68" y="158" text-anchor="middle" font-size="16" font-weight="800" fill="#ffffff" font-family="JetBrains Mono, monospace">6.7.2</text>
    </g>
    ${chip(12, 12, 'Знак сервісу', { fs: 9.5 })}`, 'plain');

  // 17. Пішохідний світлофор зі звуковим сигналом для людей із порушенням зору (ПДР п. 8.7.7)
  S['scene-ped-audio-light'] = scene(400, 220, `
    <!-- Стовп і корпус пішохідного світлофора -->
    <g transform="translate(154 20)" filter="url(#p3-sh)">
      <rect x="41" y="146" width="10" height="58" rx="3" fill="#475569"/>
      <rect x="10" y="6" width="72" height="142" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <!-- Верхня секція (червоний силует пішохода — вимкнено) -->
      <circle cx="46" cy="46" r="26" fill="#0f172a" stroke="#334155" stroke-width="2"/>
      <circle cx="46" cy="34" r="4.5" fill="#475569"/>
      <rect x="41" y="40" width="10" height="14" rx="3" fill="#475569"/>
      <line x1="43" y1="54" x2="43" y2="64" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="49" y1="54" x2="49" y2="64" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Нижня секція (силует пішохода, що крокує — активний режим зі звуком) -->
      <circle cx="46" cy="110" r="26" fill="#0f172a" stroke="#475569" stroke-width="2"/>
      <circle cx="46" cy="96" r="4.5" fill="#e2e8f0"/>
      <path d="M46 102 L44 114 M44 105 L37 111 M45 105 L53 109 M44 114 L38 125 M44 114 L52 124" fill="none" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Звуковий динамік і хвилі праворуч -->
      <g transform="translate(88 110)" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round">
        <path d="M8 -12 A16 16 0 0 1 8 12"/>
        <path d="M18 -20 A26 26 0 0 1 18 20" opacity="0.8"/>
        <path d="M28 -28 A36 36 0 0 1 28 28" opacity="0.55"/>
      </g>
    </g>
    ${chip(12, 12, 'Світлофор · п. 8.7.7', { fs: 9.5 })}`, 'plain');

  // 18. Зупинка ПЕРЕД в’їздом у тунель (ПДР п. 15.9 «в») — зовні тунелю, узбіччя/край, без знака 3.34
  S['scene-stop-before-tunnel'] = scene(400, 225, `
    <rect x="0" y="0" width="400" height="225" fill="url(#p3-grass)"/>
    ${tree(34, 34, 15, 0)}${tree(36, 194, 14, 2)}
    <!-- Вхідний портал тунелю праворуч -->
    <rect x="248" y="0" width="152" height="225" fill="#475569"/>
    <rect x="256" y="42" width="144" height="142" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
    <rect x="260" y="54" width="140" height="118" fill="#0f172a" opacity="0.65"/>
    <!-- Дорога перед тунелем та всередині -->
    <rect x="0" y="64" width="400" height="98" fill="url(#p3-asph)"/>
    <rect x="0" y="64" width="400" height="98" fill="url(#p3-grain)"/>
    <!-- Суцільна крайова лінія 1.2 + узбіччя -->
    <rect x="0" y="162" width="248" height="18" fill="#9b9687"/>
    <line x1="0" y1="68" x2="400" y2="68" stroke="#f8fafc" stroke-width="1.8"/>
    <line x1="0" y1="158" x2="400" y2="158" stroke="#f8fafc" stroke-width="1.8"/>
    ${ln(0, 113, 400, 113, 'dash')}
    <!-- Скельна/бетонна арка порталу зверху -->
    <rect x="244" y="42" width="14" height="142" rx="3" fill="#64748b" stroke="#334155" stroke-width="1.5"/>
    <!-- Автомобіль ВИ зупинився ПЕРЕД в’їздом у тунель біля правого краю -->
    ${car(162, 150, 90, '#2563eb', { label: 'ВИ', ly: -26 })}
    ${chip(162, 196, 'Перед тунелем', { center: true, fs: 9, bg: '#0f172a', fg: '#fde047', stroke: '#fde047' })}
    ${chip(324, 24, 'Тунель', { center: true, fs: 9.5 })}
    ${chip(12, 12, 'Зупинка перед тунелем', { fs: 9.5 })}`);

  // 19. Панель приладів (Тема 45): ЖОВТИЙ індикатор ABS
  S['scene-dash-abs'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="#0b1120"/>
    <rect x="26" y="24" width="348" height="167" rx="20" fill="#111827" stroke="#334155" stroke-width="2"/>
    <circle cx="94" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M62 130 A38 38 0 1 1 126 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <circle cx="306" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M274 130 A38 38 0 1 1 338 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <rect x="150" y="54" width="100" height="108" rx="14" fill="#1e1b10" stroke="#f59e0b" stroke-width="2"/>
    <g transform="translate(200 108)">
      <circle cx="0" cy="0" r="24" fill="none" stroke="#f59e0b" stroke-width="3.6"/>
      <path d="M-29 -17 A34 34 0 0 0 -29 17" fill="none" stroke="#f59e0b" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M29 -17 A34 34 0 0 1 29 17" fill="none" stroke="#f59e0b" stroke-width="3.6" stroke-linecap="round"/>
      <text x="0" y="5.5" text-anchor="middle" font-size="14" font-weight="800" fill="#f59e0b" font-family="JetBrains Mono, monospace">ABS</text>
    </g>
    ${chip(12, 12, 'Панель приладів · індикатор')}`, 'night');

  // 20. Панель приладів (Тема 45): ЖОВТИЙ індикатор Check Engine
  S['scene-dash-engine'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="#0b1120"/>
    <rect x="26" y="24" width="348" height="167" rx="20" fill="#111827" stroke="#334155" stroke-width="2"/>
    <circle cx="94" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M62 130 A38 38 0 1 1 126 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <circle cx="306" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M274 130 A38 38 0 1 1 338 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <rect x="150" y="54" width="100" height="108" rx="14" fill="#1e1b10" stroke="#f59e0b" stroke-width="2"/>
    <g transform="translate(200 110)" fill="none" stroke="#f59e0b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-18 -14 H10 L16 -6 H26 V16 H14 L8 22 H-14 L-18 14 H-24 V-6 H-18 Z"/>
      <line x1="-8" y1="-22" x2="6" y2="-22"/><line x1="-1" y1="-22" x2="-1" y2="-14"/>
      <line x1="-29" y1="-2" x2="-29" y2="10"/><line x1="-29" y1="4" x2="-24" y2="4"/>
      <line x1="26" y1="0" x2="31" y2="0"/><line x1="31" y1="-7" x2="31" y2="9"/>
    </g>
    ${chip(12, 12, 'Панель приладів · індикатор')}`, 'night');

  // 21. Панель приладів (Тема 45): ЧЕРВОНИЙ індикатор подушки безпеки (SRS / Airbag)
  S['scene-dash-airbag'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="#0b1120"/>
    <rect x="26" y="24" width="348" height="167" rx="20" fill="#111827" stroke="#334155" stroke-width="2"/>
    <circle cx="94" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M62 130 A38 38 0 1 1 126 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <circle cx="306" cy="112" r="44" fill="#0f172a" stroke="#1e293b" stroke-width="3"/>
    <path d="M274 130 A38 38 0 1 1 338 130" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <rect x="150" y="54" width="100" height="108" rx="14" fill="#1f1116" stroke="#ef4444" stroke-width="2"/>
    <g transform="translate(200 110)" fill="none" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <!-- Сидяча людина + ремінь + розкрита подушка безпеки -->
      <circle cx="14" cy="-24" r="6" fill="#ef4444"/>
      <path d="M12 -14 L6 10 L-12 10 L-16 24"/>
      <path d="M9 -4 L-6 -4"/>
      <circle cx="-12" cy="-14" r="11" fill="rgba(239,68,68,0.22)"/>
      <line x1="16" y1="-12" x2="-4" y2="10" stroke-width="2.6"/>
    </g>
    ${chip(12, 12, 'Панель приладів · індикатор')}`, 'night');

  // Коробчаста розмітка 1.10.3 («вафельниця») на перехресті
  S['scene-marking-1-10-3'] = scene(400, 245, `
    ${cross({ H: 245, cy: 122, rw: 76 })}
    <!-- Жовта коробчаста розмітка 1.10.3 (сітка) по центру перехрестя -->
    <g stroke="#facc15" stroke-width="2.2" fill="none">
      <rect x="164" y="86" width="72" height="72"/>
      <line x1="164" y1="86" x2="236" y2="158"/><line x1="236" y1="86" x2="164" y2="158"/>
      <line x1="164" y1="122" x2="200" y2="86"/><line x1="200" y1="158" x2="236" y2="122"/>
      <line x1="200" y1="86" x2="236" y2="122"/><line x1="164" y1="122" x2="200" y2="158"/>
    </g>
    ${tlight(254, 162, { g: true, k: 0.44, pole: 20 })}
    ${car(218, 60, 0, '#64748b')}${car(218, 22, 0, '#94a3b8')}
    ${car(218, 208, 0, '#2563eb', { label: 'ВИ', lx: -26 })}
    ${chip(200, 122, '?', { center: true, fs: 11, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Жовта розмітка 1.10.3')}`);

  // Знаки наближення до ж/д переїзду 1.31.1–1.31.3 (3 / 2 / 1 червона смуга)
  S['scene-rail-stripes'] = scene(400, 220, `
    ${hroad({ top: 44, bottom: 132, trees: [[38, 18, 13, 0], [160, 16, 12, 1], [280, 18, 13, 2]] })}
    ${railwayV(356, 0, 220, rect(332, 44, 48, 88, 'url(#p3-asph)'))}
    <!-- 3 білі щити з 3, 2 та 1 діагональною червоною смугою вздовж узбіччя -->
    <g filter="url(#p3-sh-sm)">
      <!-- 1.31.1 (3 смуги) -->
      <rect x="44" y="148" width="24" height="52" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M45 162 L67 154 V160 L45 168 Z M45 174 L67 166 V172 L45 180 Z M45 186 L67 178 V184 L45 192 Z" fill="#dc2626"/>
      <!-- 1.31.2 (2 смуги) -->
      <rect x="148" y="148" width="24" height="52" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M149 168 L171 160 V166 L149 174 Z M149 180 L171 172 V178 L149 186 Z" fill="#dc2626"/>
      <!-- 1.31.3 (1 смуга — виділена жовтою рамкою) -->
      <rect x="252" y="148" width="24" height="52" rx="3" fill="#ffffff" stroke="#facc15" stroke-width="2.6"/>
      <path d="M253 174 L275 166 V173 L253 181 Z" fill="#dc2626"/>
    </g>
    ${dim(276, 174, 348, 174, '? м')}
    ${car(98, 108, 90, '#2563eb', { label: 'ВИ' })}
    ${chip(12, 12, 'Наближення до переїзду (1.31.1–1.31.3)')}`);

  // Знаки 3.36 (I) та 3.37 (II) з протилежних боків вулиці
  S['scene-signs-336-337'] = scene(400, 225, `
    <rect x="0" y="0" width="400" height="225" fill="url(#p3-grass)"/>
    <rect x="136" y="0" width="128" height="225" fill="url(#p3-asph)"/>
    <rect x="136" y="0" width="128" height="225" fill="url(#p3-grain)"/>
    ${ln(200, 0, 200, 225, 'dash')}
    <line x1="138" y1="0" x2="138" y2="225" stroke="#f8fafc" stroke-width="2"/>
    <line x1="262" y1="0" x2="262" y2="225" stroke="#f8fafc" stroke-width="2"/>
    <!-- Знак 3.36 ліворуч (I — непарні) -->
    <g transform="translate(68 112)" filter="url(#p3-sh)">
      <circle r="38" fill="#1d4ed8" stroke="#dc2626" stroke-width="8"/>
      <rect x="-5" y="-21" width="10" height="42" rx="1.5" fill="#ffffff"/>
      <line x1="-26" y1="-26" x2="26" y2="26" stroke="#dc2626" stroke-width="7"/>
    </g>
    ${chip(68, 170, 'Знак 3.36 (I)', { center: true, fs: 9.5 })}
    <!-- Знак 3.37 праворуч (II — парні) -->
    <g transform="translate(332 112)" filter="url(#p3-sh)">
      <circle r="38" fill="#1d4ed8" stroke="#dc2626" stroke-width="8"/>
      <rect x="-13" y="-21" width="9" height="42" rx="1.5" fill="#ffffff"/>
      <rect x="4" y="-21" width="9" height="42" rx="1.5" fill="#ffffff"/>
      <line x1="-26" y1="-26" x2="26" y2="26" stroke="#dc2626" stroke-width="7"/>
    </g>
    ${chip(332, 170, 'Знак 3.37 (II)', { center: true, fs: 9.5 })}
    ${car(168, 146, 180, '#94a3b8')}${car(232, 146, 0, '#2563eb', { label: 'ВИ' })}
    ${chip(200, 68, 'Перестановка: ? год', { center: true, fs: 9.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}
    ${chip(12, 12, 'Одночасне встановлення 3.36 і 3.37', { fs: 9.5 })}`);

  // Знак 5.29 «Місце для розвороту» — траєкторія А (розворот) vs Б (поворот ліворуч у двір)
  S['scene-sign-5-29'] = scene(400, 235, `
    <rect x="0" y="0" width="400" height="235" fill="url(#p3-grass)"/>
    <!-- Дорога з розділювальною смугою + заїзд у двір ліворуч -->
    <rect x="132" y="0" width="160" height="235" fill="url(#p3-asph)"/>
    <rect x="0" y="76" width="136" height="54" fill="url(#p3-asph)"/>
    <rect x="132" y="0" width="160" height="235" fill="url(#p3-grain)"/>
    <!-- Розділювальна смуга з розривом посередині -->
    <rect x="206" y="0" width="12" height="72" fill="#4d7c0f" stroke="#f8fafc" stroke-width="1.5"/>
    <rect x="206" y="132" width="12" height="103" fill="#4d7c0f" stroke="#f8fafc" stroke-width="1.5"/>
    <!-- Траєкторія А (розворот) та Траєкторія Б (поворот ліворуч) -->
    ${arrow('M252 162 V112 C252 94 176 94 176 116 V164', 'b')}
    ${arrow('M252 162 C252 114 236 102 88 102', 'o')}
    ${chip(176, 178, 'А', { center: true, fs: 10, bg: '#2563eb', fg: '#ffffff', stroke: '#ffffff' })}
    ${chip(66, 102, 'Б', { center: true, fs: 10, bg: '#ea580c', fg: '#ffffff', stroke: '#ffffff' })}
    ${car(252, 188, 0, '#2563eb', { label: 'ВИ', lx: 26 })}
    <!-- Чіткий український знак 5.29 праворуч -->
    <g transform="translate(316 74)" filter="url(#p3-sh)">
      <rect x="0" y="0" width="66" height="66" rx="8" fill="#1d4ed8" stroke="#ffffff" stroke-width="3"/>
      <path d="M44 52 V24 C44 15 22 15 22 24 V38" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>
      <polygon points="22,49 12,35 32,35" fill="#ffffff"/>
    </g>
    ${chip(349, 156, '5.29', { center: true, fs: 9.5 })}
    ${chip(12, 12, 'Місце для розвороту (знак 5.29)', { fs: 9.5 })}`);

  // Залізничний світлофор п. 8.7.6 (верхній біло-місячний миготливий + 2 нижніх червоних)
  S['scene-rail-light-876'] = scene(400, 220, `
    <rect x="0" y="0" width="400" height="220" fill="#1e293b"/>
    <!-- Зліва: крупний залізничний світлофор із біло-місячним миготливим зверху -->
    <g transform="translate(50 38) scale(0.86)" filter="url(#p3-sh)">
      <rect x="52" y="138" width="10" height="64" fill="#64748b"/>
      <!-- Хрест Андріївський (1.29) -->
      <path d="M26 144 L88 180 M88 144 L26 180" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/>
      <path d="M26 144 L88 180 M88 144 L26 180" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 9" stroke-linecap="round"/>
      <!-- Корпус світлофора -->
      <rect x="34" y="6" width="46" height="44" rx="12" fill="#0f172a" stroke="#475569" stroke-width="1.8"/>
      <rect x="10" y="52" width="94" height="46" rx="12" fill="#0f172a" stroke="#475569" stroke-width="1.8"/>
      <!-- Біло-місячний ГОРИТЬ (сяйво) -->
      <circle cx="57" cy="28" r="16" fill="#e0f2fe" opacity="0.28"/>
      <circle cx="57" cy="28" r="11" fill="#f8fafc" stroke="#bae6fd" stroke-width="2.5"/>
      <!-- Два червоних ВИМКНЕНІ -->
      <circle cx="34" cy="75" r="11" fill="#450a0a" stroke="#7f1d1d" stroke-width="1.8"/>
      <circle cx="80" cy="75" r="11" fill="#450a0a" stroke="#7f1d1d" stroke-width="1.8"/>
    </g>
    <!-- Справа: залізнична колія і авто -->
    ${inset(194, 16, 192, 188, `
      ${hroad({ W: 192, H: 188, top: 44, bottom: 140, env: false })}
      ${railwayV(138, 0, 188, rect(114, 44, 48, 96, 'url(#p3-asph)'))}
      ${car(64, 114, 90, '#2563eb', { label: 'ВИ' })}
      ${chip(138, 162, '?', { center: true, fs: 10.5, bg: '#facc15', fg: '#0f172a', stroke: '#0f172a' })}`)}
    ${chip(12, 12, 'Біло-місячний сигнал · п. 8.7.6', { fs: 9.5 })}`);

  // Горизонтальна розмітка 1.26 (номер дороги / маршруту на асфальті: E40)
  S['scene-marking-1-26'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="url(#p3-grass)"/>
    <rect x="64" y="0" width="272" height="215" fill="url(#p3-asph)"/>
    <rect x="64" y="0" width="272" height="215" fill="url(#p3-grain)"/>
    ${ln(200, 0, 200, 215, 'dash')}
    <line x1="68" y1="0" x2="68" y2="215" stroke="#f8fafc" stroke-width="2.4"/>
    <line x1="332" y1="0" x2="332" y2="215" stroke="#f8fafc" stroke-width="2.4"/>
    <!-- Великий білий напис маршруту E40 на правій смузі -->
    <g transform="translate(266 106)">
      <rect x="-42" y="-32" width="84" height="64" rx="8" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="0" y="13" text-anchor="middle" font-size="38" font-weight="900" fill="#f8fafc" opacity="0.92" font-family="system-ui,sans-serif" letter-spacing="1">E40</text>
    </g>
    ${car(266, 178, 0, '#2563eb', { label: 'ВИ', lx: -26 })}
    ${car(134, 54, 0, '#94a3b8')}
    ${chip(12, 12, 'Розмітка на проїзній частині')}`);

  // Тема 45 — Червоний індикатор відчинених дверей на панелі приладів
  S['scene-dash-door'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="#090d16"/>
    <!-- Темний циферблат панелі приладів -->
    <circle cx="200" cy="122" r="74" fill="#0f172a" stroke="#334155" stroke-width="3"/>
    <circle cx="200" cy="122" r="65" fill="none" stroke="#1e293b" stroke-width="2" stroke-dasharray="4 6"/>
    <!-- Сяйво червоного індикатора -->
    <circle cx="200" cy="122" r="46" fill="#ef4444" opacity="0.14"/>
    <!-- Чітка червона піктограма автомобіля з відчиненими бічними дверима -->
    <g transform="translate(200 122) scale(0.92)" stroke="#ef4444" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <!-- Корпус авто зверху -->
      <path d="M-16 -36 C-16 -44 16 -44 16 -36 L18 -14 M18 16 L16 36 C16 44 -16 44 -16 36 L-18 16 M-18 -14 L-16 -36"/>
      <!-- Лобове і заднє скло -->
      <path d="M-11 -22 H11 M-10 24 H10" stroke-width="3"/>
      <!-- Відчинені передні та задні двері з обох боків -->
      <path d="M-18 -14 L-40 -2"/><path d="M18 -14 L40 -2"/>
      <path d="M-18 8 L-38 18"/><path d="M18 8 L38 18"/>
    </g>
    ${chip(12, 12, 'Панель приладів · червоний індикатор')}`);

  // Тема 45 — Червоний індикатор перегріву охолоджувальної рідини на панелі приладів
  S['scene-dash-coolant'] = scene(400, 215, `
    <rect x="0" y="0" width="400" height="215" fill="#090d16"/>
    <circle cx="200" cy="122" r="74" fill="#0f172a" stroke="#334155" stroke-width="3"/>
    <circle cx="200" cy="122" r="65" fill="none" stroke="#1e293b" stroke-width="2" stroke-dasharray="4 6"/>
    <circle cx="200" cy="122" r="46" fill="#ef4444" opacity="0.15"/>
    <!-- Чітка червона піктограма термометра в хвилястій рідині -->
    <g transform="translate(200 124) scale(0.92)" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <!-- Стрижень термометра + позначки -->
      <line x1="0" y1="-40" x2="0" y2="12"/>
      <line x1="0" y1="-30" x2="14" y2="-30"/><line x1="0" y1="-18" x2="14" y2="-18"/><line x1="0" y1="-6" x2="14" y2="-6"/>
      <circle cx="0" cy="14" r="8" fill="#ef4444"/>
      <!-- Хвилясті лінії охолоджувальної рідини -->
      <path d="M-38 16 Q-26 8 -14 16 M14 16 Q26 8 38 16"/>
      <path d="M-36 32 Q-18 22 0 32 T36 32"/>
    </g>
    ${chip(12, 12, 'Панель приладів · червоний індикатор')}`);

  // 10 перевірених реалістичних фото-ілюстрацій (лише ті, що точно й без двозначності відповідають питанню)
  const PHOTO_SCENES = {
    'scene-cpr': { src: 'assets/scenes/scene-cpr.jpg', alt: 'Серцево-легенева реанімація дорослого' },
    'scene-tourniquet': { src: 'assets/scenes/scene-tourniquet.jpg', alt: 'Накладання кровоспинного турнікета на кінцівку' },
    'scene-child-seat': { src: 'assets/scenes/scene-child-seat.jpg', alt: 'Дитина біля автокрісла та ростоміра' },
    'scene-hand-signals': { src: 'assets/scenes/scene-hand-signals.jpg', alt: 'Сигнали лівою рукою з автомобіля (1, 2, 3)' },
    'scene-tread': { src: 'assets/scenes/scene-tread.jpg', alt: 'Вимірювання залишкової глибини протектора шини' },
    'scene-steering-play': { src: 'assets/scenes/scene-steering-play.jpg', alt: 'Сумарний люфт рульового керування' },
    'scene-oil-lamp': { src: 'assets/scenes/scene-oil-lamp.jpg', alt: 'Червона лампа тиску масла на панелі приладів' },
    'scene-aquaplaning': { src: 'assets/scenes/scene-aquaplaning.jpg', alt: 'Аквапланування автомобіля на мокрій дорозі під час зливи' },
    'scene-emergency': { src: 'assets/scenes/scene-emergency.jpg', alt: 'Патрульна поліція України з увімкненим синім проблисковим маячком' },
    'scene-light-red-yellow': { src: 'assets/scenes/scene-light-red-yellow.jpg', alt: 'Світлофор із одночасно увімкненим червоним і жовтим сигналами' }
  };
  Object.entries(PHOTO_SCENES).forEach(([k, info]) => {
    S[k] = `<img src="${info.src}" alt="${info.alt}" class="real-scene-photo" loading="lazy" />`;
  });

  window.PDR_SCENES = Object.assign(window.PDR_SCENES || {}, S);

  /** Додаткові ілюстрації до питань, що раніше були без картинок. */
  window.PDR_VISUAL_OVERRIDES = {
    q1: 'scene-drl', q3: 'scene-child-seat', q9: 'scene-emergency', q10: 'scene-yard-exit',
    q22: 'scene-marking-1-3', q23: 'scene-marking-1-1', q24: 'scene-marking-1-4', q25: 'scene-marking-1-17',
    q27: 'scene-stop-line', q28: 'scene-marking-1-6', q29: 'scene-temp-marking',
    q37: 'scene-light-yellow-blink', q38: 'scene-light-yellow', q39: 'scene-light-red-yellow',
    q41: 'scene-turn-signal', q42: 'scene-lane-change', q44: 'scene-reverse-cross', q46: 'scene-tram-left',
    q47: 'scene-hand-signals', q51: 'sign:5.45', q57: 'scene-distance',
    q61: 'scene-overtake-vs-pass', q62: 'scene-overtake-crosswalk', q63: 'scene-overtake-railway',
    q65: 'scene-overtake-cross', q68: 'scene-double-overtake', q70: 'scene-obstacle-pass',
    q72: 'scene-stop-3m', q73: 'scene-bus-stop-30m', q75: 'scene-sidewalk-2m', q77: 'scene-stop-10m-cross',
    q85: 'scene-left-turn-green', q87: 'scene-jam-cross', q90: 'scene-asphalt-dirt',
    q92: 'scene-high-beam-250', q93: 'scene-warning-triangle', q94: 'scene-towing',
    q96: 'scene-tread', q97: 'scene-steering-play', q101: 'scene-oil-lamp', q107: 'scene-cargo-overhang',
    q111: 'scene-cpr', q112: 'scene-tourniquet', q117: 'scene-skid-fwd', q118: 'scene-skid-rwd', q119: 'scene-aquaplaning'
  };

  /* ==================== РЕГУЛЮВАЛЬНИК: РЕАЛІСТИЧНЕ ФОТО ПОЛІЦЕЙСЬКОГО + СХЕМА ЗГОРИ ==================== */

  window.renderControllerSvg = function renderControllerSvg(pose, side, vehicle, opts = {}) {
    const navy = '#1e3a8a';
    const skin = '#f2c9a0';
    const isSide = side === 'left' || side === 'right';
    const isTram = vehicle === 'tram';

    const key = `${pose}-${side}`;
    const validKeys = new Set([
      'up-front', 'up-left',
      'sides-front', 'sides-back', 'sides-left', 'sides-right',
      'forward-front', 'forward-left', 'forward-right'
    ]);
    const photoKey = validKeys.has(key) ? key : (pose === 'up' ? 'up-front' : 'sides-front');
    const photoSrc = `assets/controller/${photoKey}.jpg`;

    const rot = { front: 180, back: 0, left: 270, right: 90 }[side] || 0;
    let miniArms = '';
    if (pose === 'up') miniArms = `<circle cx="9" cy="-1" r="3" fill="${skin}" stroke="#0f172a" stroke-width="0.8"/>`;
    else if (pose === 'sides') miniArms = `<line x1="-9" y1="0" x2="-21" y2="0" stroke="${navy}" stroke-width="3.4" stroke-linecap="round"/><line x1="9" y1="0" x2="21" y2="0" stroke="${navy}" stroke-width="3.4" stroke-linecap="round"/><line x1="21" y1="0" x2="29" y2="0" stroke="#0f172a" stroke-width="2.4"/>`;
    else miniArms = `<line x1="9" y1="0" x2="9" y2="-15" stroke="${navy}" stroke-width="3.4" stroke-linecap="round"/><line x1="9" y1="-15" x2="9" y2="-24" stroke="#0f172a" stroke-width="2.4"/>`;

    const sx = isTram ? 54 : 62;
    let arrows = '';
    if (opts.reveal) {
      const allowed = opts.allowed || [];
      const P = {
        straight: `M${sx} 92 V10`,
        right: `M${sx} 92 C${sx} 72 ${sx + 10} 62 106 62`,
        left: `M${sx} 92 C${sx} 58 40 46 4 46`,
        uturn: `M${sx} 92 V66 C${sx} 52 46 52 46 66 V104`
      };
      arrows = allowed.map((d) => `<path d="${P[d]}" fill="none" stroke="#22c55e" stroke-width="3.4" stroke-linecap="round" marker-end="url(#pdrx-ag)"/>`).join('');
      if (!allowed.length) arrows = `<line x1="${sx - 12}" y1="88" x2="${sx + 12}" y2="88" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/>`;
    }
    const miniVehicle = isTram
      ? `<line x1="51" y1="54" x2="51" y2="118" stroke="#cbd5e1" stroke-width="1.4"/><line x1="57" y1="54" x2="57" y2="118" stroke="#cbd5e1" stroke-width="1.4"/><rect x="48" y="96" width="12" height="26" rx="3" fill="#dc2626"/>`
      : `<g transform="translate(${sx} 104) scale(0.45)">${car(0, 0, 0, '#2563eb')}</g>`;

    const miniMapSvg = `<svg viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg" class="ctrl-minimap-svg" aria-label="Схема перехрестя згори">${DEFS}
      <rect width="112" height="112" rx="10" fill="url(#p3-grass)"/>
      <rect x="0" y="40" width="112" height="32" fill="url(#p3-asph)"/><rect x="40" y="0" width="32" height="112" fill="url(#p3-asph-v)"/>
      ${miniVehicle}
      <g transform="translate(56 56) rotate(${rot})"><ellipse rx="9" ry="5" fill="${navy}"/>${miniArms}<circle r="4.2" fill="${skin}"/><rect x="-3.5" y="-7.5" width="7" height="3" rx="1" fill="#0f172a"/></g>
      ${arrows}
    </svg>`;

    const sideText = { front: 'Груди до вас', back: 'Спина до вас', left: 'Лівий бік до вас', right: 'Правий бік до вас' }[side] || '';
    const poseText = { up: 'Рука піднята вгору', sides: isSide ? 'Руки опущені' : 'Руки в сторони', forward: 'Права рука вперед' }[pose] || '';

    return `<div class="ctrl-photo-stage">
      <img src="${photoSrc}" alt="${sideText} — ${poseText}" class="ctrl-real-photo" />
      <div class="ctrl-minimap-card" title="Схема перехрестя згори">
        ${miniMapSvg}
        <span>Схема згори</span>
      </div>
      <div class="ctrl-photo-tags">
        <span>${sideText}</span>
        <span>${poseText}</span>
        <span class="${isTram ? 'tag-tram' : 'tag-car'}">${isTram ? '🚃 Ви у трамваї' : '🚗 Ви в авто'}</span>
      </div>
    </div>`;
  };
})();
