/* Reto 5 · Parte 2 (Docente) · cómo se construyó el escenario y se adquirió la evidencia. */
{
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const bg=`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 25%,#0f2a4a 0%,#06101f 55%,#03070f 100%)"></div>
<svg style="position:absolute;inset:0" width="1920" height="1080"><defs><pattern id="gr2" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="rgba(167,139,250,.07)" stroke-width="1"/></pattern></defs><rect width="1920" height="1080" fill="url(#gr2)"/></svg>`;
const kick=(t,x=150,y=120)=>`<div class="kicker" style="position:absolute;left:${x}px;top:${y}px;color:#c4b5fd">${t}</div>`;
const H=(t,x=150,y=168,s=50)=>`<div style="position:absolute;left:${x}px;top:${y}px;font:700 ${s}px Chakra;color:#fff;max-width:1620px">${t}</div>`;
const TERM=(id,x,y,w,h,inner,title='Símbolo del sistema (Administrador)')=>`<div class="win dark" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden">
 <div class="tabs"><div class="tab">&gt;_ ${title} <span style="opacity:.6;margin-left:10px">✕</span></div><div style="flex:1"></div><div style="color:#ccc;display:flex;gap:26px;padding:0 14px 10px">— ☐ ✕</div></div>
 <div class="body" style="top:40px"><div class="term" style="font-size:19px">${inner}</div></div></div>`;
const out=(id,lines)=>`<div id="${id}">${lines.map(l=>`<div>${l===''?'&nbsp;':l}</div>`).join('')}</div>`;
const tag=(id,x,y,txt,c='')=>`<div class="tag ${c}" id="${id}" style="left:${x}px;top:${y}px;opacity:0;visibility:hidden">${txt}</div>`;
const box=(id,x,y,w,h)=>`<div class="hl-box" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden"></div>`;
const S=[];

/* 00 · Visión general del montaje */
S.push({html:T=>`${bg}${kick(T('Para el docente','For the instructor'))}${H(T('Cómo se construyó el escenario','How the scenario was built'))}
 <div class="card2" id="vm" style="left:200px;top:360px;width:420px;padding:28px;opacity:0;text-align:center"><div style="font-size:70px">🪟</div><div style="font:700 26px Chakra;color:#fff;margin-top:8px">VM Windows 10</div><div style="font:14px JB;color:#9fb3d6">192.168.56.101</div></div>
 <div id="hon" style="position:absolute;left:640px;top:440px;width:360px;text-align:center;opacity:0"><div style="border-top:2px dashed #a78bfa;margin-top:30px"></div><div style="color:#c4b5fd;font:600 18px Plex;margin-top:8px">${T('red solo-anfitrión (aislada)','host-only network (isolated)')}</div></div>
 <div class="card2" id="srv" style="left:1020px;top:360px;width:420px;padding:28px;opacity:0;text-align:center;border-color:#f87171"><div style="font-size:70px">🖴</div><div style="font:700 26px Chakra;color:#fff;margin-top:8px">${T('Servidor de prácticas','Practice server')}</div><div style="font:14px JB;color:#9fb3d6">192.168.56.1:8000</div></div>
 ${tag('tg',200,660,T('Aislado de Internet · datos ficticios · artefacto inofensivo','Isolated from Internet · fictional data · harmless artifact'),'v')}`,
 frame:a=>{a.show('#vm',a.c(1),null,'up');a.show('#hon',a.c(1)+.08);a.show('#srv',a.c(1)+.12,null,'up');a.show('#tg',a.c(3));}});

/* 01 · Escena: documentos y red aislada */
S.push({html:T=>`${bg}${kick(T('Antes del incidente','Before the incident'))}${H(T('Los documentos que serán robados','The documents that will be stolen'))}
 ${['Clientes_2027.txt','Propuesta_Comercial.txt','Nomina_Diciembre.txt'].map((d,i)=>`<div class="card2" id="d${i}" style="left:${200+i*540}px;top:380px;width:480px;padding:30px;opacity:0;text-align:center"><div style="font-size:64px">📄</div><div style="font:600 24px JB;color:#fff;margin-top:10px">${d}</div></div>`).join('')}
 ${tag('tg',200,660,T('Red en modo solo-anfitrión: tráfico limpio para Wireshark, sin ruido de Internet','Host-only network: clean traffic for Wireshark, no Internet noise'),'v')}`,
 frame:a=>{for(let i=0;i<3;i++)a.show('#d'+i,a.c(0)+i*.08,null,'up');a.show('#tg',a.c(2));}});

/* 02 · El artefacto .bat */
S.push({html:T=>`${bg}${kick(T('El artefacto','The artifact'))}${H(T('Una factura falsa con doble extensión','A fake invoice with a double extension'))}
 <div class="card2" id="fn" style="left:150px;top:330px;width:900px;padding:26px;opacity:0"><div style="font:700 34px JB">Factura_Noviembre<span style="color:#8fa3c8">.pdf</span><span style="color:#f87171">.bat</span></div><div style="color:#9fb3d6;margin-top:10px;font:500 18px Plex">${T('Servido por el servidor de prácticas. No cifra, no se propaga, no sale de la red.','Served by the practice server. No encryption, no spreading, stays in the network.')}</div></div>
 <div style="position:absolute;left:1100px;top:300px;width:670px">
 ${['net user soporte_ti (admin)','sc create ActualizadorWin','Compress-Archive Documentos','POST al servidor'].map((x,i)=>`<div class="card2" id="a${i}" style="position:relative;margin-bottom:14px;padding:14px 20px;opacity:0;border-color:#fbbf24"><span style="color:#ffc98a;font:600 20px JB">▸ ${x}</span></div>`).join('')}</div>`,
 frame:a=>{a.show('#fn',a.c(0),null,'left');for(let i=0;i<4;i++)a.show('#a'+i,a.c(1)+i*.08,null,'left');}});

/* 03 · Grabar el tráfico (Wireshark) */
S.push({html:T=>`${bg}${kick('Wireshark')}${H(T('Grabar antes del incidente','Record before the incident'))}
 <div class="win" id="w" style="left:420px;top:280px;width:1080px;height:520px;opacity:0;visibility:hidden"><div class="tb">🦈<div class="tt">Wireshark — ${T('Capturar','Capture')}</div><div class="wb">✕</div></div>
  <div class="body" style="background:#fff;color:#222"><div style="padding:16px 22px"><div style="color:#555;margin-bottom:10px">${T('Elige la tarjeta de red:','Choose the network adapter:')}</div>
   <div style="font:16px 'Segoe UI'">
    <div style="padding:12px 14px;border-bottom:1px solid #eee">Wi-Fi</div>
    <div id="ad" style="padding:12px 14px;border-radius:6px">VirtualBox Host-Only Network <span id="rec" style="color:#d33;opacity:0">● REC</span></div>
    <div style="padding:12px 14px;border-top:1px solid #eee">Ethernet</div></div></div></div></div>
 ${box('bx',440,420,1040,52)}
 ${tag('tg',440,720,T('Es la tarjeta con la IP del servidor (192.168.56.1)','It is the adapter with the server IP (192.168.56.1)'),'v')}`,
 frame:a=>{a.win('#w',.04);a.cur([[0,700,350],[a.c(1),'#ad',0,0],[a.c(1)+.06,'#ad',0,0,1]]);a.show('#bx',a.c(1)+.04);a.pin('#bx','#ad',{box:1});a.set('#rec','opacity',a.u>=a.c(1)+.06?1:0);a.show('#tg',a.c(2));}});

/* 04 · Ejecutar: SmartScreen */
S.push({html:T=>`${bg}${kick(T('Dentro de la VM','Inside the VM'))}${H(T('Windows SmartScreen avisa','Windows SmartScreen warns'))}
 <div class="dlg" id="ss" style="left:610px;top:300px;width:700px;opacity:0;visibility:hidden;background:#1b2740;color:#e6eefc;border:1px solid #2a3b63">
  <h4 style="color:#ffd79a">⚠️ ${T('Windows protegió su PC','Windows protected your PC')}</h4>
  <div style="color:#9fb3d6;line-height:1.7">${T('SmartScreen impidió el inicio de una aplicación no reconocida. Editor: desconocido.','SmartScreen prevented an unrecognized app from starting. Publisher: unknown.')}</div>
  <div style="margin-top:10px;font:14px JB;color:#ffc98a">Factura_Noviembre.pdf.bat</div>
  <div class="bt" style="margin-top:18px"><span style="color:#9fb3d6">${T('No ejecutar','Don\'t run')}</span><span id="run" class="pri" style="background:#2d8cff">${T('Ejecutar de todos modos','Run anyway')}</span></div></div>
 ${tag('tg',610,640,T('El aviso confirma la Marca de la Web: el archivo vino de la red','The warning confirms the Mark-of-the-Web: the file came from the network'),'v')}`,
 frame:a=>{a.win('#ss',.05);a.cur([[0,800,360],[a.c(2),'#run',0,0],[a.c(2)+.06,'#run',0,0,1]]);a.cls('#run','on',a.u>=a.c(2)+.06);a.show('#tg',a.c(2)+.1);}});

/* 05 · UAC */
S.push({html:T=>`${bg}${kick('UAC')}${H(T('El permiso de administrador','The administrator prompt'))}
 <div class="dlg" id="u" style="left:660px;top:300px;width:600px;opacity:0;visibility:hidden;background:#10203e;color:#e6eefc;border:1px solid #2a3b63">
  <h4>${T('¿Permitir que esta app haga cambios?','Allow this app to make changes?')}</h4>
  <div style="font:14px JB;color:#ffc98a;margin:8px 0">Factura_Noviembre.pdf.bat</div>
  <div style="color:#9fb3d6">${T('Editor desconocido','Unknown publisher')}</div>
  <div class="bt" style="margin-top:20px"><span id="yes" class="pri" style="background:#2d8cff">${T('Sí','Yes')}</span><span style="color:#9fb3d6">No</span></div></div>
 ${tag('tg',660,630,T('La víctima acepta — así el archivo obtiene permisos de administrador','The victim accepts — this grants the file administrator rights'),'v')}`,
 frame:a=>{a.win('#u',.05);a.cur([[0,820,360],[a.c(1),'#yes',0,0],[a.c(1)+.06,'#yes',0,0,1]]);a.cls('#yes','on',a.u>=a.c(1)+.06);a.show('#tg',a.c(2));}});

/* 06 · Acciones del ataque (consola) */
S.push({html:T=>`${bg}${kick(T('La consola del ataque','The attack console'))}
 ${TERM('w',200,150,1520,760,
  `<div><span class="p">C:\\&gt;</span> <span class="c" id="c1"></span><span class="caret"></span></div>`+
  out('o1',['<span class="g">Se ha completado el comando correctamente.</span>',
    '<span class="p">C:\\&gt;</span> net localgroup Administradores soporte_ti /add',
    '<span class="g">Se ha completado el comando correctamente.</span>',
    '<span class="p">C:\\&gt;</span> sc create ActualizadorWin binPath= "cmd.exe /c ..." start= auto',
    '<span class="g">[SC] CreateService CORRECTO</span>',
    '<span class="p">C:\\&gt;</span> Compress-Archive Documentos\\* exfil.zip ; POST → 192.168.56.1',
    '<span class="s">zip enviado · 672 bytes</span>']))}
 ${tag('tg',220,840,T('Genera los eventos 4720, 4732 y 7045 · el envío queda como POST en la red','Generates events 4720, 4732 and 7045 · the upload appears as a POST'),'g')}`,
 frame:a=>{a.win('#w',.03);a.type('#c1','net user soporte_ti **** /add',a.c(0)+.05,a.c(1));a.lines('#o1',a.c(1),a.ce(3));a.show('#tg',a.c(3));}});

/* 07 · Apagar y clonar el disco */
S.push({html:T=>`${bg}${kick(T('Adquisición del disco','Disk acquisition'))}${H(T('Apagar la VM y clonar a VMDK','Shut down the VM and clone to VMDK'))}
 ${TERM('w',200,320,1520,320,
  `<div><span class="p">C:\\&gt;</span> <span class="c" id="c1"></span><span class="caret"></span></div>`+out('o1',['<span class="s">0%...10%...50%...90%...100%</span>','<span class="g">Clone medium created in format VMDK.</span>']),'Símbolo del sistema')}
 <div style="position:absolute;left:300px;top:720px;display:flex;align-items:center;gap:30px">
  <div class="card2" id="vdi" style="position:relative;padding:18px 26px;opacity:0"><span style="font:600 22px JB;color:#9fb3d6">Reto5.vdi</span></div>
  <div id="ar" style="font-size:44px;color:#22d3ee;opacity:0">➜</div>
  <div class="card2" id="vmdk" style="position:relative;padding:18px 26px;opacity:0;border-color:#ffc98a"><span style="font:600 22px JB;color:#ffc98a">EV-02 · .vmdk</span></div>
  <div id="note" style="color:#9fb3d6;font:500 18px Plex;opacity:0;max-width:520px">${T('VMDK abre en Autopsy y FTK (el VDI no abre en FTK)','VMDK opens in Autopsy and FTK (VDI does not open in FTK)')}</div></div>`,
 frame:a=>{a.win('#w',.04);a.type('#c1','VBoxManage clonemedium disk Reto5.vdi EV-02.vmdk --format VMDK',a.c(1)-.05,a.c(1)+.15);a.lines('#o1',a.c(1)+.15,a.c(2));a.show('#vdi',a.c(2),null,'up');a.show('#ar',a.c(2)+.05);a.show('#vmdk',a.c(2)+.08,null,'up');a.show('#note',a.c(3));}});

/* 08 · Hashes y cadena de custodia */
S.push({html:T=>`${bg}${kick(T('Cadena de custodia','Chain of custody'))}${H(T('Sellar e identificar cada evidencia','Seal and identify each evidence'))}
 <div class="win" id="w" style="left:260px;top:300px;width:1400px;height:420px;opacity:0;visibility:hidden"><div class="tb">🔗<div class="tt">${T('Cadena de custodia · Reto 5','Chain of custody · Challenge 5')}</div><div class="wb">✕</div></div>
  <div class="body" style="background:#fff;color:#222"><div class="xl"><table><tr><th>Evidencia</th><th>Archivo</th><th>MD5</th><th>SHA-256</th></tr>
   <tr id="rr0"><td>EV-01</td><td>LAB05_RED.pcapng</td><td>a43c…e653</td><td>…80393cd8…b4a55478</td></tr>
   <tr id="rr1"><td>EV-02</td><td>LAB05_DISCO.vmdk</td><td>3E43…35AB</td><td>…0294d850…81183ecd</td></tr></table></div></div></div>
 ${tag('tg',260,760,T('Se publican junto a los artefactos · al estudiante solo guía, plantilla y enlaces','Published next to the artifacts · student gets only guide, template and links'),'g')}`,
 frame:a=>{a.win('#w',.04);a.show('#tg',a.c(2));}});

window.SCENES=S;
}
