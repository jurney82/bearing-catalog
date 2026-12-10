/* 보조기호 번역기 — NSK·SKF·FAG·NTN·KOYO 접미 기호 대조
   NSK 기호: NSK 구름베어링 카탈로그(CAT.1102) A56~A57 호칭번호 표 근거.
   SKF·FAG·NTN·KOYO: 각 메이커의 일반 표기(앱에 카탈로그 미수록). null = 확인 필요, '' = 표기 없음. */
(function(){
  const MK = ['NSK','SKF','FAG','NTN','KOYO'];
  const ALL = ['ball','cyl','sph','other'];
  // id: [뜻, [NSK,SKF,FAG,NTN,KOYO], {입력기호: 쓰는 메이커}, 적용 형식, 분류]
  const C = {
    sh2:  ['양측 철판 실드', ['ZZ','2Z','2Z','ZZ','ZZ'], {ZZ:'NSK·NTN·KOYO','2Z':'SKF·FAG','2ZR':'FAG 구형',ZZS:'NSK 대형'}, ALL, 'seal'],
    sh1:  ['편측 철판 실드', ['Z','Z','Z','Z','Z'], {Z:'공통',ZR:'FAG 구형'}, ALL, 'seal'],
    cs2:  ['양측 접촉 고무씰', ['DDU','2RSH','2RSR','LLU','2RS'], {DDU:'NSK','2RSH':'SKF','2RS1':'SKF','2RSR':'FAG','2HRS':'FAG 신형',LLU:'NTN','2RS':'KOYO·SKF 구형'}, ALL, 'seal'],
    cs1:  ['편측 접촉 고무씰', ['DU','RSH','RSR','LU','RS'], {DU:'NSK',RSH:'SKF',RS1:'SKF',RSR:'FAG',HRS:'FAG 신형',LU:'NTN',RS:'KOYO·SKF 구형'}, ALL, 'seal'],
    ns2:  ['양측 비접촉 고무씰', ['VV','2RZ',null,'LLB','2RU'], {VV:'NSK','2RZ':'SKF',LLB:'NTN','2RU':'KOYO'}, ALL, 'seal'],
    ns1:  ['편측 비접촉 고무씰', ['V','RZ',null,'LB','RU'], {V:'NSK',RZ:'SKF',LB:'NTN',RU:'KOYO'}, ALL, 'seal'],
    lf2:  ['양측 저토크 접촉씰', [null,'2RSL',null,'LLH',null], {'2RSL':'SKF',LLH:'NTN'}, ALL, 'seal'],
    CN:   ['보통 틈새(CN)', ['','','','',''], {CN:'공통'}, ALL, 'clr'],
    C2:   ['내부틈새 C2 (보통보다 작음)', ['C2','C2','C2','C2','C2'], {C2:'공통'}, ALL, 'clr'],
    C3:   ['내부틈새 C3 (보통보다 큼)', ['C3','C3','C3','C3','C3'], {C3:'공통'}, ALL, 'clr'],
    C4:   ['내부틈새 C4 (C3보다 큼)', ['C4','C4','C4','C4','C4'], {C4:'공통'}, ALL, 'clr'],
    C5:   ['내부틈새 C5 (C4보다 큼)', ['C5','C5','C5','C5','C5'], {C5:'공통'}, ALL, 'clr'],
    CM:   ['전동기용 틈새', ['CM',null,null,'CM',null], {CM:'NSK·NTN'}, ALL, 'clr'],
    N:    ['외륜 스냅링 홈', ['N','N','N','N','N'], {N:'공통'}, ['ball','other'], 'ring'],
    NR:   ['스냅링 홈 + 스냅링 부착', ['NR','NR','NR','NR','NR'], {NR:'공통'}, ['ball','other'], 'ring'],
    K:    ['내경 테이퍼 구멍 1:12', ['K','K','K','K','K'], {K:'공통'}, ALL, 'ring'],
    K30:  ['내경 테이퍼 구멍 1:30', ['K30','K30','K30','K30','K30'], {K30:'공통'}, ALL, 'ring'],
    P6:   ['정밀도 6급 (ISO)', ['P6','P6','P6','P6','P6'], {P6:'공통'}, ALL, 'prec'],
    P5:   ['정밀도 5급 (ISO)', ['P5','P5','P5','P5','P5'], {P5:'공통'}, ALL, 'prec'],
    P4:   ['정밀도 4급 (ISO)', ['P4','P4','P4','P4','P4'], {P4:'공통'}, ALL, 'prec'],
    cylE: ['고부하 설계 (원통롤러)', ['E','EC','E','E','R'], {E:'NSK·FAG·NTN',EC:'SKF',R:'KOYO'}, ['cyl'], 'des'],
    cageM:['동합금(황동) 머신드 리테이너', ['M','M','M1',null,null], {M:'NSK·SKF',MA:'SKF',MB:'SKF',M1:'FAG'}, ['cyl','sph','other'], 'cage'],
    cageW:['강판 프레스 리테이너', ['W','J',null,null,null], {W:'NSK',J:'SKF'}, ['cyl'], 'cage'],
    cageT:['수지(폴리아미드) 리테이너', ['T','P','TVP2',null,null], {T:'NSK',P:'SKF',TVP2:'FAG',TVP:'FAG'}, ['cyl'], 'cage'],
    tn9:  ['수지(유리섬유 강화) 리테이너', [null,'TN9',null,null,null], {TN9:'SKF'}, ALL, 'cage'],
    lub:  ['외륜 오일홈·오일구멍', ['E4','W33','기본 포함','D1','W33'], {E4:'NSK',W33:'SKF·KOYO',D1:'NTN',S:'FAG 구형'}, ['sph'], 'des'],
    sphS: ['고부하형 · 강판 리테이너 설계', ['EA','E','E1',null,null], {EA:'NSK',C:'NSK',CD:'NSK',E:'SKF',CC:'SKF',E1:'FAG'}, ['sph'], 'des'],
    sphB: ['고부하형 · 동합금 리테이너 설계', ['CA','CA',null,null,null], {CA:'NSK·SKF'}, ['sph'], 'des'],
    kSph: ['KOYO 자동조심 내부설계', [null,null,null,null,'RHR · RR'], {RHR:'KOYO',RR:'KOYO'}, ['sph'], 'des'],
    grs:  ['봉입 그리스 지정 (메이커별 상이)', [null,null,null,null,null], {NS7S:'NSK',ENS:'NSK',AS2:'NSK',PS2:'NSK',GJN:'SKF',MT33:'SKF',MT47:'SKF',LHT23:'SKF','2AS':'NTN','5K':'NTN'}, ALL, 'grs'],
    xl:   ['FAG X-life 표기 (성능 등급)', [null,null,'XL',null,null], {XL:'FAG'}, ALL, 'des']
  };
  const NOTE = {cs2:{1:'크기에 따라 2RS1', 2:'신형 2HRS'}, sh2:{2:'구형 2ZR'}, lub:{2:'E1 설계 (구형 S)'}, sphS:{0:'C·CD형도 강판', 1:'구형 CC'}};
  // 입력 기호 사전
  const CODES = [];
  for(const id in C) for(const code in C[id][2]) CODES.push({code, id});
  const BRANDS = {NSK:'NSK',SKF:'SKF',FAG:'FAG',INA:'FAG',NTN:'NTN',KOYO:'KOYO','코요':'KOYO',NACHI:'NACHI','나찌':'NACHI','나치':'NACHI'};

  function ctxOf(pre, dg){
    if(pre && /^N/.test(pre)) return 'cyl';
    if(!pre && /^2[1-4]\d{3}$/.test(dg)) return 'sph';
    if(!pre && /^(6|16)\d{2,4}$/.test(dg)) return 'ball';
    return 'other';
  }
  function splitBase(raw){
    let s = String(raw||'').toUpperCase().replace(/\s+/g,'');
    const m = /^(NNU|NUP|NJ|NU|NF|NN|N)?(\d{3,6})(.*)$/.exec(s);
    if(!m) return null;
    let [, pre='', dg, rest] = m;
    // 62052RS 처럼 하이픈 없이 붙인 경우
    if(!pre && dg.length===5 && /^6/.test(dg) && /^(RS|Z|RZ|RU|HRS)/.test(rest)){ rest = dg.slice(4) + rest; dg = dg.slice(0,4); }
    return {pre, dg, base: pre+dg, rest};
  }
  function tokenize(rest, ctx){
    const s = rest.replace(/[\-\/.\s]/g,'');
    const cand = CODES.filter(c => C[c.id][3].includes(ctx));
    const n = s.length, best = Array(n+1).fill(null); best[0] = {cost:0, toks:[]};
    for(let i=0;i<n;i++){
      if(!best[i]) continue;
      const b = best[i];
      cand.forEach(c => { if(s.startsWith(c.code, i)){ const j = i+c.code.length, v = {cost:b.cost+1, toks:b.toks.concat([{code:c.code, id:c.id}])}; if(!best[j] || best[j].cost > v.cost) best[j] = v; } });
      const j = i+1, last = b.toks[b.toks.length-1];
      const toks = last && last.unk ? b.toks.slice(0,-1).concat([{code:last.code+s[i], unk:1}]) : b.toks.concat([{code:s[i], unk:1}]);
      const v = {cost:b.cost+10, toks};
      if(!best[j] || best[j].cost > v.cost) best[j] = v;
    }
    return best[n] ? best[n].toks : [];
  }
  function fmtMk(k, base, toks){
    const vals = {};
    for(const t of toks){ if(t.unk) return null; const v = C[t.id][1][MK.indexOf(k)]; if(v==null) return null; vals[C[t.id][4]] = (vals[C[t.id][4]]||'') + v; }
    if(toks.some(t => !['seal','clr'].includes(C[t.id][4]))) return null;
    const seal = vals.seal||'', clr = vals.clr||'';
    if(k==='NSK' || k==='NTN') return base + seal + clr;
    if(k==='SKF') return base + (seal?'-'+seal:'') + (clr?'/'+clr:'');
    if(k==='FAG') return base + (seal?'-'+seal:'') + (clr?'-'+clr:'');
    if(k==='KOYO') return base + (seal?(/^\d/.test(seal)?'-':'')+seal:'') + clr;
  }
  function parse(raw, hint){
    const b = splitBase(raw); if(!b) return null;
    const ctx = ctxOf(b.pre, b.dg);
    const toks = b.rest ? tokenize(b.rest, ctx) : [];
    const known = toks.filter(t => !t.unk), unk = toks.filter(t => t.unk).map(t => t.code);
    if(!known.length && !(hint && hint!=='NSK')) return null;
    // 입력 메이커 추정
    let mk = hint || null;
    if(!mk){
      const votes = {}; known.forEach(t => { const w = C[t.id][2][t.code]||''; MK.forEach(k => { if(w.includes(k)) votes[k] = (votes[k]||0)+1; }); });
      if(/[\-\/]/.test(b.rest) && !votes.SKF && !votes.FAG && /\//.test(b.rest)) votes.SKF = (votes.SKF||0)+1;
      const top = Object.entries(votes).sort((a,b) => b[1]-a[1]);
      if(top.length && (top.length===1 || top[0][1]>top[1][1])) mk = top[0][0];
    }
    let eq = unk.length ? null : MK.map(k => [k, fmtMk(k, b.base, known)]);
    if(eq && !eq.some(x => x[1])) eq = null;
    const nskEq = eq && eq[0][1];
    const foreign = (mk && mk!=='NSK') || /[\-\/]/.test(b.rest) || unk.length;
    return {raw, base:b.base, ctx, toks, known, unk, mk, eq, searchKey: foreign ? (nskEq || b.base) : null};
  }
  function stripBrands(q){
    let hint = null;
    const out = q.replace(/(^|\s)(NSK|SKF|FAG|INA|NTN|KOYO|코요|NACHI|나찌|나치)\s*-?\s*(?=[A-Za-z]{0,3}\d)/gi, (a, sp, b) => { hint = BRANDS[b.toUpperCase()] || BRANDS[b]; return sp; });
    return {q: out.trim(), hint};
  }
  function cell(v){ return v==null ? '<span class="sfx-q">확인</span>' : v==='' ? '<span class="hint">표기 없음</span>' : v; }
  function panel(sx, spec, esc, idx){
    const mkLab = sx.mk==='NACHI' ? 'NACHI (대조표 미지원)' : sx.mk ? sx.mk+' 표기로 보임' : '';
    if(!sx.known.length && !sx.unk.length) return `<div class="note info">${esc(sx.mk&&sx.mk!=='NACHI'?sx.mk+' ':'')}<b class="mono">${esc(sx.raw)}</b> → 기본 형번 <b class="mono">${esc(sx.base)}</b>${spec?` (${esc(spec)})`:''}. 표준 형번은 메이커가 달라도 치수가 같아 아래 NSK 표로 확인하면 됩니다. 정격하중·허용회전수는 메이커마다 조금씩 다릅니다.</div>`;
    let h = `<div class="panel sfx"><div class="sec-h"><span>보조기호 대조</span><b>${esc(sx.raw)}</b></div>`;
    h += `<p class="hint" style="margin:0 0 8px">기본 형번 <b class="mono">${esc(sx.base)}</b>${spec?` (${esc(spec)})`:''} — 표준 형번은 메이커가 달라도 치수가 같습니다.${mkLab?` · ${esc(mkLab)}`:''}</p>`;
    if(sx.known.length){
      h += `<div class="tw"><table class="st sfxt"><thead><tr><th>입력 기호</th>${MK.map(k=>`<th class="${k===sx.mk?'me':''}">${k}</th>`).join('')}</tr></thead><tbody>`;
      sx.known.forEach(t => {
        const c = C[t.id], nt = NOTE[t.id]||{};
        const vals = c[4]==='grs' ? MK.map(k => (c[2][t.code]||'').includes(k) ? t.code : null) : c[1];
        h += `<tr><td class="mean"><b class="mono">${esc(t.code)}</b><span>${esc(c[0])}</span></td>${vals.map((v,k)=>`<td class="mono${MK[k]===sx.mk?' me':''}">${cell(v)}${nt[k]?`<span class="sfx-n">${esc(nt[k])}</span>`:''}</td>`).join('')}</tr>`;
      });
      h += `</tbody></table></div>`;
    }
    if(sx.unk.length) h += `<div class="note" style="margin-top:8px">해석하지 못한 기호: <b class="mono">${esc(sx.unk.join(', '))}</b> — 그리스·특수사양·메이커 고유 기호일 수 있습니다. 메이커에 확인하세요.</div>`;
    if(sx.eq && sx.known.length){
      h += `<div class="sec-h" style="margin:12px 0 4px"><span>같은 사양 표기</span></div><div class="sfx-eq">${sx.eq.map(([k,v])=>`<div><span>${k}</span><b class="mono">${v?esc(v):'<span class="sfx-q">확인 필요</span>'}</b></div>`).join('')}</div>`;
    } else if(sx.known.length && !sx.unk.length){
      h += `<p class="hint" style="margin:8px 0 0">씰·틈새 외의 기호(리테이너·설계·테이퍼·스냅링·그리스 등)가 있어 전체 형번은 자동으로 만들지 않았습니다. 위 표의 기호를 각 메이커 표기 순서대로 붙여 쓰세요.</p>`;
    }
    h += `<div class="vnav" style="margin-top:10px"><button type="button" data-sfxr="${idx}">회신 문구 복사</button><button type="button" data-i="57">NSK 근거 (A56~A57)</button></div>`;
    h += `<div class="hintbox" style="margin-top:8px">NSK 기호는 NSK 카탈로그 호칭번호 표(A56~A57) 기준입니다. SKF·FAG·NTN·KOYO는 각 메이커의 일반 표기이며 이 앱에 원본 카탈로그가 없습니다. 제품 세대·크기에 따라 기호가 다를 수 있으니 견적 전 메이커 자료로 확인하세요. 「확인」 칸은 대응 기호를 확정하지 못한 곳입니다. 씰 재질·그리스는 메이커마다 다릅니다.</div></div>`;
    return h;
  }
  function reply(sx, spec){
    const L = [`문의 형번: ${sx.raw}${sx.mk&&sx.mk!=='NACHI'?` (${sx.mk} 표기)`:''}`, `기본 형번 ${sx.base}${spec?` — ${spec}`:''} (메이커 공통 표준 치수)`];
    if(sx.known.length) L.push('· ' + sx.known.map(t => C[t.id][0]).join(' / '));
    if(sx.eq && sx.known.length){ L.push('', '메이커별 표기'); sx.eq.forEach(([k,v]) => L.push(`${k} ${v||'(확인 필요)'}`)); }
    else if(sx.known.length){ L.push('', '기호 대조'); sx.known.forEach(t => L.push(`${t.code}: ` + MK.map((k,i)=>`${k} ${C[t.id][1][i]==null?'확인':C[t.id][1][i]||'표기없음'}`).join(' · '))); }
    if(sx.unk.length) L.push(`※ 확인 필요 기호: ${sx.unk.join(', ')}`);
    L.push('※ 씰 구조·그리스는 메이커마다 다를 수 있습니다.');
    return L.join('\n');
  }
  window.SFX = {parse, panel, reply, stripBrands, MK, C};
})();
