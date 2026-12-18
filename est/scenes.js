/* Reto 5 · Parte 1 (Estudiante) · escenario 1920x1080, estilo tutorial.
   html(T,lang) marca inicial; frame(a) anima (a.u fracción, a.c(k)/a.ce(k) inicio/fin de la oración k). */
{
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const DATE='17/12/2026', HOUR='9:29';
/* fondo cyber */
const bg=`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 25%,#0f2a4a 0%,#06101f 55%,#03070f 100%)"></div>
<svg style="position:absolute;inset:0" width="1920" height="1080"><defs><pattern id="gr" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="rgba(34,211,238,.07)" stroke-width="1"/></pattern></defs><rect width="1920" height="1080" fill="url(#gr)"/></svg>`;
/* chrome de ventana genérica */
const WIN=(id,x,y,w,h,title,body,cls='',ico='🪟')=>`<div class="win ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden">
 <div class="tb"><span style="margin-left:2px">${ico}</span><div class="tt">${title}</div><div class="wb">&#8212;</div><div class="wb">&#9744;</div><div class="wb">&#10005;</div></div><div class="body">${body}</div></div>`;
const TERM=(id,x,y,w,h,inner,title='Windows PowerShell')=>`<div class="win dark" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden">
 <div class="tabs"><div class="tab">&gt;_ ${title} <span style="opacity:.6;margin-left:10px">✕</span></div><div style="flex:1"></div><div style="color:#ccc;display:flex;gap:26px;padding:0 14px 10px">— ☐ ✕</div></div>
 <div class="body" style="top:40px"><div class="term">${inner}</div></div></div>`;
const PS=p=>`<span class="p">PS C:\\Forense&gt; </span>`;
const cmd=(id,p='')=>`<div><span class="p">PS C:\\Forense&gt; </span><span class="c" id="${id}"></span><span class="caret"></span></div>`;
const out=(id,lines)=>`<div id="${id}">${lines.map(l=>`<div>${l===''?'&nbsp;':l}</div>`).join('')}</div>`;
const tag=(id,x,y,txt,c='')=>`<div class="tag ${c}" id="${id}" style="left:${x}px;top:${y}px;opacity:0;visibility:hidden">${txt}</div>`;
const box=(id,x,y,w,h)=>`<div class="hl-box" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden"></div>`;
const kick=(t,x=150,y=120)=>`<div class="kicker" style="position:absolute;left:${x}px;top:${y}px">${t}</div>`;
const H=(t,x=150,y=168,s=50)=>`<div style="position:absolute;left:${x}px;top:${y}px;font:700 ${s}px Chakra;color:#fff;max-width:1620px">${t}</div>`;
/* paneles de apps forenses (cuerpo) */
const tree=rows=>`<div style="height:100%;background:#1f2430;color:#dfe6f2;font:14px/1.9 'Segoe UI',Plex;display:grid;grid-template-columns:300px 1fr">
 <div style="background:#262b38;border-right:1px solid #10131b;padding:10px 8px">${rows}</div>
 <div id="rp" style="padding:14px;color:#9fb0c8">Panel de contenido</div></div>`;
/* evidencia chip */
const evchip=(id,cls,code,icon,name,x,y)=>`<div class="card2" id="${id}" style="left:${x}px;top:${y}px;width:300px;padding:26px 28px;text-align:center;opacity:0;border-color:${cls}">
 <div style="font:700 22px JB;color:${cls};letter-spacing:1px">${code}</div>
 <div style="font-size:64px;margin:12px 0">${icon}</div>
 <div style="font:600 24px Plex;color:#fff">${name}</div></div>`;

const S=[];

/* 00 · Bienvenida */
S.push({html:T=>`${bg}
 <svg id="mag" style="position:absolute;left:150px;top:300px;opacity:0" width="320" height="320" viewBox="0 0 100 100"><circle cx="42" cy="42" r="30" fill="rgba(34,211,238,.08)" stroke="#22d3ee" stroke-width="5"/><line x1="64" y1="64" x2="88" y2="88" stroke="#22d3ee" stroke-width="9" stroke-linecap="round"/><circle cx="42" cy="42" r="12" fill="#22d3ee" opacity=".25"/></svg>
 <div style="position:absolute;left:520px;top:300px;width:900px">
  <div class="kicker" id="k1" style="opacity:0">${T('Digital Forensics · 203028123 · Maestría en Ciberseguridad · UNAD','Digital Forensics · 203028123 · Master\'s in Cybersecurity · UNAD')}</div>
  <div class="ttl" id="t1" style="opacity:0;margin:18px 0 20px">${T('Reto 5<br>Análisis de un equipo <em>comprometido</em>','Challenge 5<br>Analysis of a <em>compromised</em> computer')}</div>
  <div id="s1" style="opacity:0;font:400 27px Plex;color:#9fb3d6">${T('Parte 1 · Lo que hace el estudiante · Disco + Red','Part 1 · What the student does · Disk + Network')}</div></div>
 ${evchip('ev1','#67e8f9','EV-01','🌐',T('Tráfico de red','Network traffic'),560,640)}
 ${evchip('ev2','#ffc98a','EV-02','💽',T('Imagen de disco','Disk image'),900,640)}`,
 frame:a=>{a.show('#mag',.03,null,'pop');a.set('#mag','transform',`rotate(${(Math.sin(a.u*6)*5).toFixed(2)}deg)`);
  a.show('#k1',.05,null,'up');a.show('#t1',.1,null,'up');a.show('#s1',.2,null,'up');
  a.show('#ev1',a.c(3),null,'up');a.show('#ev2',a.c(3)+.06,null,'up');}});

/* 01 · Qué recibes y la hipótesis */
S.push({html:T=>`${bg}${kick(T('Lo que recibes','What you receive'))}${H(T('Dos evidencias y una hipótesis que probar','Two evidences and a hypothesis to test'))}
 ${evchip('f1','#67e8f9','EV-01','🌐','.pcapng',170,300)}
 ${evchip('f2','#ffc98a','EV-02','💽','.vmdk',170,640)}
 <div class="card2" id="hok" style="left:620px;top:300px;width:520px;padding:24px 28px;opacity:0;border-color:#34d399"><div style="font:700 26px Chakra;color:#34d399">✔ ${T('Confirmar','Confirm')}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:6px">${T('¿Hubo robo de documentos?','Was there document theft?')}</div></div>
 <div class="card2" id="hno" style="left:620px;top:470px;width:520px;padding:24px 28px;opacity:0;border-color:#f87171"><div style="font:700 26px Chakra;color:#f87171">✘ ${T('Descartar','Refute')}</div><div style="font:500 22px Plex;color:#e6eefc;margin-top:6px">${T('¿Entró por Escritorio Remoto (RDP)?','Did it enter via Remote Desktop (RDP)?')}</div></div>
 <div id="scale" style="position:absolute;left:1200px;top:360px;font-size:150px;opacity:0">⚖️</div>
 ${tag('warn',620,660,T('Parte de la hipótesis es FALSA — pruébalo con evidencia','Part of the hypothesis is FALSE — prove it'),'r')}`,
 frame:a=>{a.show('#f1',.05,null,'left');a.show('#f2',.12,null,'left');
  a.show('#hok',a.c(3),null,'up');a.show('#hno',a.c(3)+.06,null,'up');
  const sc=a.show('#scale',a.c(4),null,'pop');a.set('#scale','transform',`rotate(${(Math.sin(a.u*5)*7).toFixed(1)}deg)`);
  a.show('#warn',a.c(5),null,'up');}});

/* 02 · Paso 1 · Hashes (PowerShell) */
S.push({html:T=>`${bg}${kick('C:\\Forense')}
 ${TERM('w',150,120,1620,760,
   cmd('c1')+out('o1',['','<span class="g">Algorithm       Hash</span>','<span class="dim">---------       ----</span>','SHA256   ...80393CD8...B4A55478   EV-01 (.pcapng)','SHA256   ...0294D850...81183ECD   EV-02 (.vmdk)',''])
   +cmd('c2'))}
 ${box('bx',360,300,1180,70)}
 ${tag('tg',360,250,T('Coincide con el hash publicado → evidencia ÍNTEGRA','Matches the published hash → evidence is INTACT'),'g')}`,
 frame:a=>{a.win('#w',.02);
  a.cur([[0,500,400],[.1,'#w .term',200,40],[.18,'#w .term',200,40,1]]);
  a.type('#c1','Get-FileHash .\\EV-01.pcapng,.\\EV-02.vmdk -Algorithm SHA256',a.c(1),a.c(1)+.18);
  a.lines('#o1',a.c(2)-.02,a.c(2)+.12);
  a.show('#bx',a.c(2)+.1);a.pin('#bx','#o1',{box:1,pad:4});
  a.show('#tg',a.c(3));}});

/* 03 · Paso 2 · FTK Imager (recreación animada) */
S.push({html:T=>`${bg}${kick('FTK Imager · EV-02')}
 ${WIN('w',150,110,1620,790,'AccessData FTK Imager 4.7.1',
  `<div style="height:40px;background:#eef1f5;border-bottom:1px solid #d7dbe2;display:flex;gap:4px;align-items:center;padding:0 10px;color:#333;font-size:14px"><span id="mFile" style="padding:6px 10px;border-radius:5px">File</span><span style="padding:6px 10px">View</span><span style="padding:6px 10px">Mode</span><span style="padding:6px 10px">Help</span></div>
   <div style="position:absolute;left:0;top:40px;width:300px;bottom:0;background:#f7f9fc;border-right:1px solid #e5e8ee;padding:12px;font-size:15px;color:#333">
     <div style="font-weight:600;margin-bottom:10px">Evidence Tree</div>
     <div style="line-height:2.1">
      <div id="n0" style="opacity:0">▾ 💽 EV-02.vmdk</div>
      <div id="n1" style="opacity:0;padding-left:18px">▾ Partition 1 [NTFS]</div>
      <div id="n2" style="opacity:0;padding-left:36px">▾ 📁 Users</div>
      <div id="ncme" style="opacity:0;padding-left:54px;border-radius:5px">▾ 📁 cmendez</div>
      <div id="n4" style="opacity:0;padding-left:72px">📁 Downloads</div>
      <div id="n5" style="opacity:0;padding-left:72px">📁 Documents</div></div></div>
   <div style="position:absolute;left:300px;top:40px;right:0;bottom:0;background:#fff" id="rp"></div>`,'','💽')}
 <div class="ctx" id="menu" style="left:168px;top:200px;opacity:0;visibility:hidden"><div id="mAdd" class="on">Add Evidence Item…</div><div>Add All Attached Devices…</div><div>Image Mounting…</div><div>Create Disk Image…</div></div>
 <div class="dlg" id="dlg" style="left:650px;top:300px;width:560px;opacity:0;visibility:hidden"><h4>Select Source</h4>
   <div style="line-height:2.4;font-size:17px"><div>◯ Physical Drive</div><div>◯ Logical Drive</div><div id="rImg">◉ <b>Image File</b></div><div>◯ Contents of a Folder</div></div>
   <div class="bt"><span id="next" class="pri">Next ›</span><span>Cancel</span></div></div>
 <div class="dlg" id="dlg2" style="left:650px;top:330px;width:620px;opacity:0;visibility:hidden"><h4>Select File</h4>
   <div style="display:flex;gap:10px;align-items:center"><span>Evidence:</span><div style="flex:1;height:34px;background:#0a1020;border:1px solid #2a3b63;border-radius:6px;display:flex;align-items:center;padding:0 10px;font:14px JB"><span class="c" id="pathf"></span><span class="caret"></span></div></div>
   <div class="bt"><span id="finish" class="pri">Finish</span><span>Cancel</span></div></div>
 ${box('bx',168,200,264,34)}
 ${tag('tg',470,640,T('FTK abre la copia SIN modificar el original','FTK opens the copy WITHOUT changing the original'),'g')}`,
 frame:a=>{a.win('#w',.02);
  a.cur([[0,600,320],
   [a.c(2),'#mFile',8,14],[a.c(2)+.05,'#mFile',8,14,1],
   [a.c(2)+.12,'#mAdd',20,0],[a.c(2)+.17,'#mAdd',20,0,1],
   [a.c(3),'#rImg',40,0],[a.c(3)+.05,'#rImg',40,0,1],[a.c(3)+.1,'#next',0,0],[a.c(3)+.14,'#next',0,0,1],
   [a.c(4),'#finish',0,0],[a.c(4)+.06,'#finish',0,0,1],
   [a.c(5)+.1,'#ncme',30,0]]);
  a.cls('#mFile','on',a.u>=a.c(2)+.05&&a.u<a.c(2)+.17);
  a.show('#menu',a.c(2)+.03,a.c(2)+.2);
  a.show('#dlg',a.c(2)+.2,a.c(3)+.16,'pop');
  a.show('#dlg2',a.c(3)+.16,a.c(4)+.06,'pop');
  a.type('#pathf','D:\\\\EV-02.vmdk',a.c(3)+.22,a.c(4));
  // árbol se arma nodo por nodo tras Finish
  const base=a.c(4)+.08,step=(a.ce(5)-base)/6;
  for(let j=0;j<6;j++)a.show(['#n0','#n1','#n2','#ncme','#n4','#n5'][j],base+j*step);
  a.show('#bx',a.c(5)+.05);a.pin('#bx','#ncme',{box:1,pad:3});
  a.show('#tg',a.c(1),a.c(2)+.15);}});

/* 04 · Paso 3 · Autopsy (recreación animada) */
S.push({html:T=>`${bg}${kick('Autopsy · EV-02')}
 ${WIN('w',150,110,1620,790,'Autopsy 4.21',
  `<div style="display:grid;grid-template-columns:330px 1fr;height:100%;background:#2b2f3a;color:#dfe6f2;font-size:15px">
    <div style="background:#242833;border-right:1px solid #11141c;padding:14px">
      <div style="opacity:.6;margin-bottom:10px">Data Sources</div>
      <div id="t0" style="opacity:0">▾ 💽 EV-02.vmdk</div>
      <div id="t1" style="opacity:0;margin-top:12px;color:#9fe6ff">▾ Data Artifacts</div>
      <div id="t1b" style="opacity:0;padding-left:18px;color:#cfd8e6;line-height:1.9">Web Downloads<br>Recent Documents</div>
      <div id="t2" style="opacity:0;margin-top:10px;color:#9fe6ff">▾ OS Accounts</div>
      <div id="t3" style="opacity:0;margin-top:10px;color:#ffd79a;padding:4px 8px;border-radius:5px">⏱ Timeline</div>
    </div>
    <div style="padding:18px;position:relative">
     <div style="height:36px;background:#1c1f28;border-radius:6px;margin-bottom:14px;display:flex;align-items:center;padding:0 12px;gap:18px"><span id="btNew">＋ New Case</span><span id="btDS">＋ Add Data Source</span><span id="btTL" style="padding:4px 10px;border-radius:5px;color:#ffd79a">⏱ Timeline</span></div>
     <div id="ingest" style="opacity:0"><div style="color:#9fb0c8;margin-bottom:8px">Ingest modules… <span id="pct">0%</span></div><div style="height:14px;background:#1c1f28;border-radius:7px;overflow:hidden"><div id="pbar" style="height:100%;width:0;background:linear-gradient(90deg,#22d3ee,#67e8f9)"></div></div></div>
     <div id="donem" style="opacity:0;margin-top:16px;color:#34d399">✓ Ingest finished — 4 módulos</div>
    </div>
   </div>`,'','🔬')}
 <div class="dlg" id="nc" style="left:640px;top:300px;width:560px;opacity:0;visibility:hidden"><h4>New Case Information</h4>
   <div style="display:flex;gap:10px;align-items:center"><span>Case Name:</span><div style="flex:1;height:34px;background:#0a1020;border:1px solid #2a3b63;border-radius:6px;display:flex;align-items:center;padding:0 10px;font:15px JB"><span class="c" id="cn"></span><span class="caret"></span></div></div>
   <div class="bt"><span id="ncok" class="pri">OK</span></div></div>
 <div class="dlg" id="ds" style="left:640px;top:330px;width:600px;opacity:0;visibility:hidden"><h4>Add Data Source — Disk Image or VM File</h4>
   <div style="display:flex;gap:10px;align-items:center"><span>File:</span><div style="flex:1;height:34px;background:#0a1020;border:1px solid #2a3b63;border-radius:6px;display:flex;align-items:center;padding:0 10px;font:14px JB"><span class="c" id="dsf"></span><span class="caret"></span></div></div>
   <div class="bt"><span id="dsok" class="pri">Next ›</span></div></div>
 ${box('bx',0,0,0,0)}
 ${tag('tg',440,660,T('La línea de tiempo (Timeline) será tu mejor amiga','The Timeline will be your best friend'),'g')}`,
 frame:a=>{a.win('#w',.02);
  // New Case
  a.show('#nc',a.c(1),a.c(1)+.22,'pop');a.type('#cn','RETO 5',a.c(1)+.04,a.c(1)+.14);
  // Add Data Source
  a.show('#ds',a.c(2),a.c(2)+.26,'pop');a.type('#dsf','D:\\\\EV-02.vmdk',a.c(2)+.04,a.c(2)+.18);
  a.show('#t0',a.c(2)+.22);
  // ingest corriendo (cue 3)
  a.show('#ingest',a.c(3)-.02);const pr=Math.min(1,a.prog(a.c(3),a.c(4)));a.set('#pbar','width',(pr*100)+'%');a.text('#pct',Math.round(pr*100)+'%');
  a.show('#donem',a.c(4));
  // paneles aparecen (cue 4)
  a.show('#t1',a.c(4)+.02);a.show('#t1b',a.c(4)+.05);a.show('#t2',a.c(4)+.09);a.show('#t3',a.c(5)-.02);
  // cursor a Timeline (cue 5)
  a.cur([[0,620,300],[a.c(1)+.16,'#ncok',0,0],[a.c(1)+.2,'#ncok',0,0,1],[a.c(2)+.2,'#dsok',0,0],[a.c(2)+.24,'#dsok',0,0,1],[a.c(5),'#btTL',0,0],[a.c(5)+.05,'#btTL',0,0,1]]);
  a.cls('#btTL','on',a.u>=a.c(5)+.05);a.cls('#t3','on',a.u>=a.c(5)+.05);
  a.show('#tg',a.c(5));}});

/* 05 · Paso 4 · La descarga sospechosa (EL MÉTODO) */
S.push({html:T=>`${bg}${kick(T('¿Dónde y cuándo mirar? Deja que la evidencia te guíe','Where and when to look? Let the evidence guide you'))}
 <div class="card2" id="net" style="left:150px;top:260px;width:720px;padding:22px 26px;opacity:0;border-color:#67e8f9">
   <div style="font:700 22px JB;color:#67e8f9">EV-01 · Wireshark · http</div>
   <div style="margin-top:12px;font:600 20px JB;color:#e6eefc;background:#0a1830;border-radius:8px;padding:12px">GET /Factura_Noviembre.pdf.bat<br><span style="color:#9fb3d6;font-weight:400">17/12/2026 09:27:42 · 192.168.56.1 → .101</span></div>
   <div style="margin-top:10px;color:#34d399;font:600 18px Plex">${T('→ fecha, hora, nombre e IP = tu ANCLA','→ date, time, name and IP = your ANCHOR')}</div></div>
 <div id="arrow" style="position:absolute;left:900px;top:380px;font-size:60px;color:#22d3ee;opacity:0">➜</div>
 <div class="card2" id="disk" style="left:1010px;top:300px;width:760px;padding:18px 20px;opacity:0;border-color:#ffc98a">
   <div style="font:700 20px JB;color:#ffc98a">EV-02 · Autopsy Timeline · 09:27</div>
   <div style="margin-top:10px;background:#fff;border-radius:8px;padding:10px;color:#222;font:14px 'Segoe UI'">
    <div style="display:grid;grid-template-columns:1fr 150px 150px;font-weight:600;color:#555;border-bottom:1px solid #eee;padding-bottom:4px">Name<span>Type</span><span>Created</span></div>
    <div id="row" style="display:grid;grid-template-columns:1fr 150px 150px;padding:8px 0;background:#fff3cd;border-radius:4px"><b>Factura_Noviembre.pdf</b><span style="color:#b00">Windows Batch File</span><span>09:27</span></div></div></div>
 <div class="card2" id="dbl" style="left:150px;top:660px;width:1620px;padding:18px 24px;opacity:0;display:flex;align-items:center;gap:26px">
   <div style="font:700 30px JB;background:#0a1830;border:1px solid #1e2d4a;border-radius:8px;padding:10px 16px">Factura_Noviembre<span style="color:#8fa3c8">.pdf</span><span id="batx" style="color:#f87171">.bat</span></div>
   <div style="color:#e6eefc;font:500 20px Plex">${T('El ojo ve “.pdf”. El nombre real termina en .bat (un programa).','The eye sees “.pdf”. The real name ends in .bat (a program).')}</div></div>
 ${tag('em',150,600,T('No aparece en “Extension Mismatch”: su última extensión .bat SÍ coincide con su contenido','Not in “Extension Mismatch”: its last extension .bat DOES match its content'),'v')}`,
 frame:a=>{a.show('#net',a.c(0),null,'left');a.show('#arrow',a.c(1));a.show('#disk',a.c(1)+.03,null,'left');
  a.show('#dbl',a.c(2),null,'up');const on=a.u>=a.c(2)+.05;a.set('#batx','opacity',on?1:.15);
  a.show('#em',a.c(3));}});

/* 06 · Paso 5 · ¿Cuándo se ejecutó? (Prefetch) */
S.push({html:T=>`${bg}${kick('C:\\Windows\\Prefetch')}
 ${WIN('w',200,130,1520,720,'Prefetch',
  `<div class="exp" style="grid-template-columns:1fr"><div style="position:absolute;left:0;right:0;top:0;height:46px;display:flex;align-items:center;padding:0 16px;border-bottom:1px solid #e5e5e5;background:#f9f9f9;color:#222">📁 C:\\Windows\\Prefetch</div>
    <div style="padding:58px 0 0"><div class="hdr" style="display:grid;grid-template-columns:1fr 220px 150px">Nombre<span>Fecha</span><span>Tipo</span></div>
    <div id="pf">${['CMD.EXE-1F3A.pf','POWERSHELL.EXE-8821.pf','NET.EXE-77C2.pf','SC.EXE-0A19.pf'].map(n=>`<div class="it" style="display:grid;grid-template-columns:1fr 220px 150px"><div><i class="filei"></i>${n}</div><span>${DATE} 09:29</span><span>Archivo PF</span></div>`).join('')}</div></div></div>`,'','📂')}
 ${box('bx',230,420,1460,180)}
 ${tag('tg',230,370,T('CMD, PowerShell, NET y SC se ejecutaron a las 09:29 — junto al GET de la red','CMD, PowerShell, NET and SC ran at 09:29 — right after the network GET'),'g')}`,
 frame:a=>{a.win('#w',.02);a.lines('#pf',a.c(1)-.02,a.c(2));a.show('#bx',a.c(2));a.pin('#bx','#pf',{box:1});a.show('#tg',a.c(2)+.05);}});

/* 07 · Paso 6 · Usuario (4720/4732) */
S.push({html:T=>`${bg}${kick(T('Visor de eventos · Seguridad','Event Viewer · Security'))}
 ${WIN('w',150,120,1180,760,'Event Viewer',
  `<div style="height:48px;background:#f3f5f9;border-bottom:1px solid #e2e6ee;display:flex;align-items:center;gap:14px;padding:0 16px;color:#333;font-size:15px"><span id="logSec" style="padding:5px 10px;border-radius:5px">🗂 ${T('Seguridad','Security')}</span><span style="opacity:.6">Sistema</span><span style="opacity:.6">Aplicación</span></div>
   <div style="height:100%;background:#fff;font-size:16px;color:#222">
   <div id="e1" style="opacity:0;border-bottom:1px solid #eee;padding:16px 20px"><b style="color:#0b57d0">Event 4720</b> — ${esc('A user account was created')}<div style="color:#555;margin-top:5px">Account Name: <b>soporte_ti</b></div></div>
   <div id="e2" style="opacity:0;border-bottom:1px solid #eee;padding:16px 20px"><b style="color:#0b57d0">Event 4732</b> — ${esc('A member was added to a security-enabled local group')}<div style="color:#555;margin-top:5px">Group: <b>Administradores</b> · Member: <b>soporte_ti</b></div></div></div>`,'','📋')}
 ${box('hb',0,0,0,0)}
 <div class="card2" id="u" style="left:1380px;top:320px;width:380px;padding:26px;opacity:0;border-color:#f87171;text-align:center"><div style="font-size:60px">👤</div><div style="font:700 28px Chakra;color:#fff;margin-top:8px">soporte_ti</div><div style="color:#ff9aa4;margin-top:6px">${T('con permisos de administrador','with administrator rights')}</div></div>
 ${tag('tg',1380,560,T('Un usuario que nadie creó','A user nobody created'),'r')}`,
 frame:a=>{a.win('#w',.02);
  a.cur([[0,500,340],[a.c(1),'#logSec',10,0],[a.c(1)+.05,'#logSec',10,0,1],[a.c(2),'#e1',200,0],[a.c(3),'#e2',200,0]]);
  a.cls('#logSec','on',a.u>=a.c(1)+.05);
  a.show('#e1',a.c(2),null,'left');a.show('#e2',a.c(3),null,'left');
  const on1=a.u>=a.c(2)&&a.u<a.c(3),on2=a.u>=a.c(3);
  a.show('#hb',a.c(2));if(on2)a.pin('#hb','#e2',{box:1,pad:2});else if(on1)a.pin('#hb','#e1',{box:1,pad:2});
  a.show('#u',a.c(4),null,'pop');a.show('#tg',a.c(5));}});

/* 08 · Paso 7 · Persistencia (7045) */
S.push({html:T=>`${bg}${kick(T('Visor de eventos · Sistema','Event Viewer · System'))}
 ${WIN('w',150,120,1120,640,'Event Viewer',
  `<div style="height:48px;background:#f3f5f9;border-bottom:1px solid #e2e6ee;display:flex;align-items:center;gap:14px;padding:0 16px;color:#333;font-size:15px"><span style="opacity:.6">Seguridad</span><span id="logSys" style="padding:5px 10px;border-radius:5px">🗂 ${T('Sistema','System')}</span><span style="opacity:.6">Aplicación</span></div>
   <div style="height:100%;background:#fff;font-size:16px;color:#222"><div id="e1" style="opacity:0;padding:18px 20px"><b style="color:#0b57d0">Event 7045</b> — ${esc('A service was installed in the system')}
     <div id="dl" style="color:#555;margin-top:8px;line-height:1.9"><div id="l0">Service Name: <b>ActualizadorWin</b></div><div id="l1">Image Path: <b style="color:#b00">cmd.exe /c …</b></div><div id="l2">Start Type: <b>Auto start</b></div></div></div></div>`,'','📋')}
 ${box('hb',0,0,0,0)}
 <div class="card2" id="svc" style="left:1320px;top:300px;width:460px;padding:24px;opacity:0;border-color:#fbbf24"><div style="font:700 26px Chakra;color:#ffc98a">⚙️ ActualizadorWin</div><div style="color:#e6eefc;margin-top:10px;font:500 19px Plex">${T('Un servicio real NUNCA ejecuta cmd.exe ni arranca solo','A real service NEVER runs cmd.exe nor auto-starts')}</div><div id="bd" style="margin-top:12px;background:#3a1216;color:#ff9aa4;border-radius:8px;padding:8px 12px;font-size:16px;opacity:0">${T('🚪 Puerta trasera: volver tras reiniciar','🚪 Back door: return after reboot')}</div></div>`,
 frame:a=>{a.win('#w',.02);
  a.show('#e1',a.c(1),null,'left');a.lines('#dl',a.c(1)+.04,a.c(2));
  a.cur([[0,500,340],[a.c(1)-.05,'#logSys',10,0],[a.c(1),'#logSys',10,0,1],[a.c(2),'#l1',120,0]]);
  a.cls('#logSys','on',a.u>=a.c(1));
  a.show('#hb',a.c(2));if(a.u>=a.c(2))a.pin('#hb','#l1',{box:1,pad:3});
  a.show('#svc',a.c(3),null,'pop');a.show('#bd',a.c(4));}});

/* 09 · Paso 8 · Red (Wireshark) */
S.push({html:T=>`${bg}${kick('Wireshark · EV-01')}
 ${WIN('w',150,110,1620,560,'EV-01 · LAB05_RED.pcapng',
  `<div style="height:44px;background:#eef1f5;border-bottom:1px solid #d7dbe2;display:flex;align-items:center;gap:10px;padding:0 14px"><span>Filtro:</span><div style="flex:1;height:28px;background:#eaffea;border:1px solid #9bd39b;border-radius:5px;display:flex;align-items:center;padding:0 10px;font:14px JB"><span class="c" id="flt"></span><span class="caret" style="background:#333;height:16px"></span></div></div>
   <div style="position:absolute;left:0;right:0;top:44px;bottom:0;background:#fff;font:13px JB;color:#222">
    <div style="display:grid;grid-template-columns:70px 160px 160px 90px 1fr;background:#f3f3f3;color:#555;padding:6px 10px;font-weight:600">No.<span>Source</span><span>Destination</span><span>Proto</span><span>Info</span></div>
    <div id="rows">
     <div class="it" id="rGet" style="display:grid;grid-template-columns:70px 160px 160px 90px 1fr;padding:9px 10px;opacity:0">24<span>192.168.56.1</span><span>192.168.56.101</span><span>HTTP</span><span><b>GET</b> /Factura_Noviembre.pdf.bat</span></div>
     <div class="it" id="rPost" style="display:grid;grid-template-columns:70px 160px 160px 90px 1fr;padding:9px 10px;opacity:0">58<span>192.168.56.101</span><span>192.168.56.1</span><span>HTTP</span><span><b>POST</b> /subir  (application/zip)</span></div></div></div>`,'','🦈')}
 <div style="position:absolute;left:150px;top:710px;right:150px;height:150px">
  <div style="position:absolute;left:0;top:50px;font:600 18px Plex;color:#9fb3d6;text-align:center;width:150px">🖥️ ${T('Víctima','Victim')}<br><span style="font:13px JB">.101</span></div>
  <div style="position:absolute;right:0;top:50px;font:600 18px Plex;color:#ff9aa4;text-align:center;width:160px">🖴 ${T('Atacante','Attacker')}<br><span style="font:13px JB">.1:8000</span></div>
  <div style="position:absolute;left:170px;right:180px;top:70px;border-top:2px dashed #2a3b63"></div>
  <div id="pget" style="position:absolute;top:40px;background:#11386e;color:#9cc6ff;border-radius:8px;padding:4px 10px;font:600 14px JB;opacity:0">GET 📄</div>
  <div id="ppost" style="position:absolute;top:92px;background:#5e3a0e;color:#ffc98a;border-radius:8px;padding:4px 10px;font:600 14px JB;opacity:0">POST 📦 zip</div></div>`,
 frame:a=>{a.win('#w',.02);a.type('#flt','http',a.c(1),a.c(1)+.14);
  // filas aparecen al mencionarlas
  a.show('#rGet',a.c(3),null);a.set('#rGet','background',a.u>=a.c(3)&&a.u<a.c(4)?'#e7f0ff':'transparent');
  a.show('#rPost',a.c(4),null);a.set('#rPost','background',a.u>=a.c(4)?'#ffecec':'transparent');
  // paquete GET viaja atacante→víctima durante c3
  a.show('#pget',a.c(3),a.c(4));a.set('#pget','left',(170+a.prog(a.c(3),a.c(4))*1300)+'px');
  // paquete POST viaja víctima→atacante durante c4-c5
  a.show('#ppost',a.c(4),null);a.set('#ppost','right',(180+a.prog(a.c(4),a.ce(5))*1300)+'px');}});

/* 10 · Paso 9 · Recuperar y cruzar */
S.push({html:T=>`${bg}${kick(T('La prueba más fuerte','The strongest proof'))}${H(T('Exportar el ZIP del POST y cruzar hashes con el disco','Export the POST ZIP and cross-check hashes with the disk'),150,180,44)}
 <div class="ctx" id="menu" style="left:230px;top:320px;opacity:0;visibility:hidden"><div>File</div><div class="on" style="padding-left:30px">Export Objects ▸ HTTP…</div></div>
 <div class="card2" id="zip" style="left:230px;top:430px;width:620px;padding:22px;opacity:0"><div style="font:700 22px JB;color:#ffc98a">📦 exfil_cmendez.zip</div><div style="margin-top:10px;color:#e6eefc;line-height:1.9">📄 Clientes_2027.txt<br>📄 Propuesta_Comercial.txt<br>📄 Nomina_Diciembre.txt</div></div>
 <div id="eq" style="position:absolute;left:890px;top:470px;font-size:60px;color:#22d3ee;opacity:0">⟷</div>
 <div class="card2" id="hash" style="left:1010px;top:400px;width:760px;padding:22px;opacity:0;border-color:#34d399"><div style="font:600 19px Plex;color:#34d399">${T('Hash del documento en el ZIP (red) = en el disco','Hash of the doc in the ZIP (network) = on disk')}</div><div style="margin-top:10px;font:600 18px JB;color:#e6eefc">Clientes_2027.txt<br>…25ad76e3…255c0 <span style="color:#34d399">= </span>…25ad76e3…255c0 ✓</div></div>
 ${tag('tg',1010,640,T('Lo que salió por la red es EXACTAMENTE lo que estaba en el disco','What left over the network is EXACTLY what was on disk'),'g')}`,
 frame:a=>{a.show('#menu',a.c(1)-.02,a.c(1)+.2);a.show('#zip',a.c(1)+.05,null,'up');a.show('#eq',a.c(2));a.show('#hash',a.c(2)+.03,null,'left');a.show('#tg',a.c(3));}});

/* 11 · Paso 10 · Descartar RDP */
S.push({html:T=>`${bg}${kick(T('Pensamiento crítico','Critical thinking'))}${H(T('Descartar el Escritorio Remoto (RDP) con pruebas','Refute Remote Desktop (RDP) with evidence'),150,180,46)}
 <div class="card2" id="r1" style="left:150px;top:320px;width:1620px;padding:18px 24px;opacity:0;display:flex;align-items:center;justify-content:space-between"><span style="font:600 22px Plex;color:#e6eefc">${T('Red · filtro','Network · filter')} <code style="color:#9cc6ff">tcp.port==3389</code></span><span style="color:#f87171;font:700 22px Plex">✘ ${T('0 paquetes','0 packets')}</span></div>
 <div class="card2" id="r2" style="left:150px;top:430px;width:1620px;padding:18px 24px;opacity:0;display:flex;align-items:center;justify-content:space-between"><span style="font:600 22px Plex;color:#e6eefc">${T('Eventos · inicio de sesión remoto','Logs · remote logon')} (Logon Type 10)</span><span style="color:#f87171;font:700 22px Plex">✘ ${T('no existe','none')}</span></div>
 <div class="card2" id="v" style="left:560px;top:600px;width:800px;padding:26px;opacity:0;border-color:#f87171;text-align:center"><div style="font:700 40px Chakra;color:#f87171">${T('Hipótesis RDP: FALSA','RDP hypothesis: FALSE')}</div><div style="color:#e6eefc;margin-top:8px;font:500 20px Plex">${T('La entrada real fue el archivo de doble extensión','The real entry was the double-extension file')}</div></div>`,
 frame:a=>{a.show('#r1',a.c(2),null,'left');a.show('#r2',a.c(3),null,'left');a.show('#v',a.c(4),null,'pop');}});

/* 12 · Paso 11 · Línea de tiempo */
S.push({html:T=>`${bg}${kick(T('Une disco + red','Join disk + network'))}${H(T('Una sola línea de tiempo','A single timeline'),150,180,48)}
 <div style="position:absolute;left:260px;top:320px;bottom:120px;width:4px;background:#1e2d4a"></div>
 ${[['09:27:42','GET '+'descarga (red · EV-01)','GET download (net · EV-01)','#67e8f9'],['09:29:05',' ejecución (Prefetch · disco)','execution (Prefetch · disk)','#ffc98a'],['09:29:12',' usuario+servicio (4720/4732/7045)','user+service (4720/4732/7045)','#a78bfa'],['09:29:24',' envío POST (red · EV-01)','POST upload (net · EV-01)','#34d399']].map((e,i)=>`<div class="card2" id="t${i}" style="left:320px;top:${320+i*140}px;width:1300px;padding:16px 24px;opacity:0;display:flex;gap:20px;align-items:center;border-color:${e[3]}"><span style="font:700 22px JB;color:${e[3]}">${e[0]}</span><span style="font:600 22px Plex;color:#e6eefc">${T(e[1],e[2])}</span></div><div id="d${i}" style="position:absolute;left:252px;top:${338+i*140}px;width:20px;height:20px;border-radius:50%;background:${e[3]};opacity:0"></div>`).join('')}
 ${tag('tg',320,860,T('Las horas encajan: un mismo archivo, en segundos','Times fit: one single file, in seconds'),'g')}`,
 frame:a=>{for(let i=0;i<4;i++){a.show('#t'+i,a.c(1)+i*.09,null,'left');a.show('#d'+i,a.c(1)+i*.09);}a.show('#tg',a.c(2)+.1);}});

/* 13 · Paso 12 · Informe + cierre */
S.push({html:T=>`${bg}${kick(T('El informe (APA)','The report (APA)'))}
 <div class="win" id="w" style="left:150px;top:150px;width:720px;height:730px;opacity:0;visibility:hidden">
  <div class="tb">📄<div class="tt">Informe_Reto5.docx — Word</div><div class="wb">✕</div></div>
  <div class="body"><div class="wd"><div class="pg"><h3>${T('Informe forense · Reto 5','Forensic report · Challenge 5')}</h3>
   <div id="ln" >${['1. Integridad (hashes)','2. Hallazgos por pregunta + captura','3. Línea de tiempo','4. Conclusión: confirma robo / descarta RDP'].map(l=>`<div class="sec">${l}</div>`).join('')}</div>
   <div style="margin-top:16px;height:60px;border:1px dashed #9fb0d0;border-radius:6px;display:flex;align-items:center;justify-content:center;color:#5a6b86">🖼️ ${T('captura','screenshot')}</div></div></div></div></div>
 <div class="card2" id="go" style="left:960px;top:300px;width:800px;padding:40px;opacity:0;text-align:center"><div style="font:700 44px Chakra;color:#22d3ee">${T('Tu turno','Your turn')}</div><div style="font:500 24px Plex;color:#e6eefc;margin-top:14px">${T('Cada afirmación va con la captura que la demuestra. Descarga las evidencias, investiga y construye tu informe.','Every claim goes with the screenshot that proves it. Download the evidence, investigate and build your report.')}</div></div>`,
 frame:a=>{a.win('#w',.03);a.lines('#ln',a.c(1),a.c(2));a.show('#go',a.c(2)+.05,null,'pop');}});

window.SCENES=S;
}
