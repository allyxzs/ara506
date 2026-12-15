// UI-objeto: prancha de obra em papel milimetrado sobre a mesa de desenho —
// grade fina azul, planta cotada desenhada à tinta, fita métrica amarela
// marcando o avanço no topo e capacete amarelo no cabeçalho. Sem CDN,
// sem fonte externa.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 506 — Construção &amp; Reforma · Prancha da obra</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#3d4a4f;background-image:radial-gradient(#46565c 1px,transparent 1px);background-size:24px 24px;font-family:'Courier New',Courier,monospace;color:#23404f;padding:30px 12px}
.folha{max-width:940px;margin:0 auto;background-color:#f7f3e3;
 background-image:
  linear-gradient(#d7e2e8 1px,transparent 1px),
  linear-gradient(90deg,#d7e2e8 1px,transparent 1px),
  linear-gradient(#b3c9d4 1px,transparent 1px),
  linear-gradient(90deg,#b3c9d4 1px,transparent 1px);
 background-size:20px 20px,20px 20px,100px 100px,100px 100px;
 box-shadow:0 22px 48px rgba(0,0,0,.5);border:1px solid #cbbf9d;position:relative;padding:0 0 30px}
.adesivo{position:absolute;width:110px;height:28px;background:rgba(240,226,170,.75);border-left:1px dashed #c9b978;border-right:1px dashed #c9b978;top:-12px;z-index:3}
.adesivo.esq{left:36px;transform:rotate(-4deg)}
.adesivo.dir{right:36px;transform:rotate(3deg)}
.fita{position:relative;height:38px;background:#f2b705;border-bottom:3px solid #8a6d00;overflow:hidden}
.fita .preenchida{position:absolute;left:0;top:0;bottom:0;background:#d96c27;width:0;transition:width .5s}
.fita .marcas{position:absolute;inset:0;
 background-image:
  repeating-linear-gradient(90deg,#5c4a00 0 2px,transparent 2px 10%),
  repeating-linear-gradient(90deg,rgba(92,74,0,.55) 0 1px,transparent 1px 2%);
 background-size:100% 14px,100% 8px;background-repeat:no-repeat}
.fita .numeros{position:absolute;left:0;right:0;bottom:2px;display:flex;justify-content:space-between;padding:0 4px;font-size:11px;font-weight:bold;color:#5c4a00}
.fita .rotulo{position:absolute;right:10px;top:3px;font-size:12px;font-weight:bold;color:#3d3000;background:rgba(247,243,227,.85);padding:1px 7px;border:1px solid #8a6d00}
header{display:flex;gap:20px;align-items:center;padding:24px 40px 6px;position:relative}
header h1{margin:0;font-size:30px;letter-spacing:3px;text-transform:uppercase}
header p{margin:6px 0 0;font-size:14px;color:#4c6675}
.carimbo{position:absolute;right:40px;top:26px;transform:rotate(5deg);border:3px double #b03a2e;color:#b03a2e;padding:5px 13px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;background:rgba(247,243,227,.6)}
.secao{padding:14px 40px 4px}
h2{font-size:17px;letter-spacing:2px;text-transform:uppercase;border-bottom:2px solid #23404f;padding-bottom:5px}
h2 .cota{float:right;font-size:12px;letter-spacing:0;text-transform:none;color:#4c6675}
.planta{display:block;margin:6px auto;max-width:100%;height:auto}
.quantitativos{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:0;border:2px solid #23404f;background:rgba(255,254,248,.65)}
.quantitativos div{padding:12px 16px;border-right:1px solid #9db8c6}
.quantitativos div:last-child{border-right:0}
.quantitativos small{display:block;text-transform:uppercase;letter-spacing:1px;font-size:11px;color:#4c6675}
.quantitativos strong{font-size:22px}
table{width:100%;border-collapse:collapse;background:rgba(255,254,248,.55)}
th{text-align:left;font-size:12px;letter-spacing:1px;text-transform:uppercase;border-bottom:2px solid #23404f;padding:6px 8px}
td{padding:8px;border-bottom:1px solid #b3c9d4;font-variant-numeric:tabular-nums;vertical-align:middle}
tbody tr{cursor:pointer}
tbody tr:hover{background:rgba(242,183,5,.14)}
tbody tr.ativa{background:rgba(242,183,5,.28);outline:2px solid #d96c27;outline-offset:-2px}
.num{text-align:right}
.tag{display:inline-block;padding:1px 8px;border:1.5px solid;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px}
.tag.ok{color:#2e6b3e;border-color:#2e6b3e;transform:rotate(-2deg)}
.tag.andamento{color:#b3541e;border-color:#d96c27}
.tag.espera{color:#5c7280;border-color:#8fb0c0}
.pos{color:#b03a2e;font-weight:bold}.neg{color:#2e6b3e;font-weight:bold}
input[type=range]{width:120px;accent-color:#d96c27;vertical-align:middle}
#materiais{border:2px dashed #8fb0c0;background:rgba(255,254,248,.7);padding:12px 18px;margin-top:12px}
#materiais h3{margin:0 0 8px;font-size:15px;letter-spacing:1px;text-transform:uppercase}
#materiais ul{margin:0;padding-left:20px;line-height:1.7}
ol.proximas{line-height:1.9;font-size:15px}
.dica{font-size:13px;color:#4c6675}
.ressalva{margin:20px 40px 0;border:2px dashed #b3541e;background:#fdf0e2;padding:12px 16px;color:#6b3410}
.rodape{padding:16px 40px 0;font-size:12px;color:#5c7280;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
@media(max-width:680px){header,.secao{padding-left:18px;padding-right:18px}.carimbo{position:static;display:inline-block;margin-top:10px}.ressalva{margin-left:18px;margin-right:18px}input[type=range]{width:80px}}
</style></head><body>
<div class="folha">
<div class="adesivo esq"></div><div class="adesivo dir"></div>
<div class="fita" role="img" aria-label="Fita métrica do avanço da obra">
  <div class="preenchida" id="fita-preenchida"></div>
  <div class="marcas"></div>
  <div class="numeros"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span><span>50</span><span>60</span><span>70</span><span>80</span><span>90</span><span>100</span></div>
  <div class="rotulo" id="fita-rotulo">avanço …%</div>
</div>

<header>
<svg width="104" height="76" viewBox="0 0 104 76" role="img" aria-label="Capacete de obra amarelo">
  <path d="M18 58 a34 34 0 0 1 68 0 z" fill="#f2b705" stroke="#8a6d00" stroke-width="3"/>
  <rect x="44" y="14" width="16" height="46" rx="7" fill="#f7c948" stroke="#8a6d00" stroke-width="3"/>
  <rect x="4" y="56" width="96" height="11" rx="5" fill="#e0a400" stroke="#8a6d00" stroke-width="3"/>
  <path d="M30 40 a26 26 0 0 1 14-14" fill="none" stroke="#fff3c4" stroke-width="5" stroke-linecap="round"/>
</svg>
<div>
<h1>Prancha da obra</h1>
<p>ARA 506 — Construção &amp; Reforma · orçamentos, etapas e materiais, só nesta máquina</p>
<p>Obra: <strong id="obra-nome">…</strong> · <span id="obra-meta">…</span> · dados fictícios de exemplo</p>
</div>
<span class="carimbo">Prancha nº 506</span>
</header>

<div class="secao">
<h2>Planta baixa <span class="cota">esc. 1:50 · cotas em metros</span></h2>
<svg class="planta" width="640" height="330" viewBox="0 0 640 330" role="img" aria-label="Planta baixa cotada da cozinha, banheiro e sala">
  <defs><pattern id="hachura" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="9" stroke="#8fb0c0" stroke-width="1.4"/></pattern></defs>
  <!-- paredes externas -->
  <rect x="90" y="50" width="460" height="230" fill="rgba(255,254,248,.55)" stroke="#23404f" stroke-width="7"/>
  <!-- divisórias: cozinha | banheiro (cima) e sala (baixo) -->
  <line x1="330" y1="50" x2="330" y2="280" stroke="#23404f" stroke-width="5"/>
  <line x1="330" y1="165" x2="550" y2="165" stroke="#23404f" stroke-width="5"/>
  <rect x="334" y="54" width="212" height="107" fill="url(#hachura)"/>
  <!-- bancada da cozinha e pia -->
  <rect x="97" y="57" width="226" height="34" fill="none" stroke="#4c6675" stroke-width="2.5"/>
  <rect x="120" y="63" width="52" height="22" fill="none" stroke="#4c6675" stroke-width="2"/>
  <rect x="250" y="60" width="56" height="28" fill="none" stroke="#4c6675" stroke-width="2"/>
  <circle cx="264" cy="74" r="8" fill="none" stroke="#4c6675" stroke-width="2"/>
  <circle cx="292" cy="74" r="8" fill="none" stroke="#4c6675" stroke-width="2"/>
  <!-- banheiro: vaso e box -->
  <rect x="478" y="57" width="65" height="72" fill="none" stroke="#4c6675" stroke-width="2.5"/>
  <ellipse cx="380" cy="92" rx="17" ry="23" fill="none" stroke="#4c6675" stroke-width="2.5"/>
  <rect x="366" y="57" width="28" height="12" fill="none" stroke="#4c6675" stroke-width="2.5"/>
  <!-- portas com arco de abertura -->
  <path d="M330 230 A52 52 0 0 1 382 280" fill="none" stroke="#b3541e" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="330" y1="230" x2="382" y2="230" stroke="#b3541e" stroke-width="3"/>
  <path d="M415 165 A46 46 0 0 1 461 119" fill="none" stroke="#b3541e" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="415" y1="165" x2="415" y2="119" stroke="#b3541e" stroke-width="3"/>
  <!-- janelas -->
  <g stroke="#23404f" stroke-width="2.5">
    <line x1="150" y1="45" x2="260" y2="45"/><line x1="150" y1="55" x2="260" y2="55"/>
    <line x1="545" y1="200" x2="545" y2="255"/><line x1="555" y1="200" x2="555" y2="255"/>
  </g>
  <!-- rótulos dos ambientes -->
  <text x="210" y="180" text-anchor="middle" font-size="19" font-weight="bold" fill="#23404f">COZINHA</text>
  <text x="210" y="204" text-anchor="middle" font-size="13" fill="#4c6675">porcelanato 42 m²</text>
  <text x="415" y="140" text-anchor="middle" font-size="16" font-weight="bold" fill="#23404f">BANHEIRO</text>
  <text x="440" y="228" text-anchor="middle" font-size="19" font-weight="bold" fill="#23404f">SALA</text>
  <text x="440" y="252" text-anchor="middle" font-size="13" fill="#4c6675">pintura nova</text>
  <!-- cotas -->
  <g stroke="#b3541e" stroke-width="1.6">
    <line x1="90" y1="312" x2="550" y2="312"/>
    <line x1="90" y1="304" x2="90" y2="320"/><line x1="330" y1="304" x2="330" y2="320"/><line x1="550" y1="304" x2="550" y2="320"/>
    <line x1="62" y1="50" x2="62" y2="280"/>
    <line x1="54" y1="50" x2="70" y2="50"/><line x1="54" y1="280" x2="70" y2="280"/>
  </g>
  <text x="210" y="306" text-anchor="middle" font-size="14" fill="#b3541e">4,20 m</text>
  <text x="440" y="306" text-anchor="middle" font-size="14" fill="#b3541e">3,85 m</text>
  <text x="48" y="170" text-anchor="middle" font-size="14" fill="#b3541e" transform="rotate(-90 48 170)">4,00 m</text>
  <!-- norte -->
  <g transform="translate(600,66)">
    <circle r="21" fill="none" stroke="#23404f" stroke-width="2"/>
    <path d="M0 14 L6 -12 L0 -6 L-6 -12 Z" fill="#23404f"/>
    <text y="-27" text-anchor="middle" font-size="14" font-weight="bold" fill="#23404f">N</text>
  </g>
</svg>
</div>

<div class="secao">
<h2>Quadro de quantitativos</h2>
<div class="quantitativos">
  <div><small>Avanço ponderado</small><strong id="q-avanco">…</strong></div>
  <div><small>Total previsto</small><strong id="q-previsto">…</strong></div>
  <div><small>Já realizado</small><strong id="q-realizado">…</strong></div>
  <div><small>Projeção final</small><strong id="q-projecao">…</strong></div>
</div>
<p class="dica" id="q-desvio"></p>
</div>

<div class="secao">
<h2>Etapas da obra <span class="cota">arraste o avanço · clique numa etapa p/ ver os materiais</span></h2>
<table><thead><tr><th>#</th><th>Etapa</th><th>Avanço</th><th class="num">Previsto</th><th class="num">Realizado</th><th class="num">Desvio*</th></tr></thead>
<tbody id="corpo-etapas"></tbody></table>
<p class="dica">* Desvio proporcional: realizado menos o esperado para o avanço atual (positivo = gastando acima do ritmo).</p>
<div id="materiais" aria-live="polite"></div>
</div>

<div class="secao">
<h2>Próximas etapas</h2>
<ol class="proximas" id="proximas"></ol>
</div>

<div class="ressalva"><strong>Ressalva:</strong> <span id="ressalva"></span></div>
<div class="rodape"><span>Desenho: ARA 506 · folha 01/01</span><span>127.0.0.1:5060 · sem nuvem, sem telemetria</span></div>
</div>

<script>
var obraAtual=null, resumoAtual=null, etapaAtiva=2;
function brl(v){return (v<0?'-R$ ':'R$ ')+Math.abs(v).toFixed(2).replace('.',',').replace(/\\B(?=(\\d{3})+(?!\\d))/g,'.')}
function pct(v){return v.toFixed(1).replace('.',',')+'%'}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function classeTag(st){return st==='concluída'?'ok':(st==='em andamento'?'andamento':'espera')}
function render(r){
  resumoAtual=r;
  document.getElementById('obra-nome').textContent=r.nome;
  document.getElementById('obra-meta').textContent=r.responsavel+' · referência '+r.dataReferencia;
  document.getElementById('fita-preenchida').style.width=r.avancoPercentual+'%';
  document.getElementById('fita-rotulo').textContent='avanço '+pct(r.avancoPercentual);
  document.getElementById('q-avanco').textContent=pct(r.avancoPercentual);
  document.getElementById('q-previsto').textContent=brl(r.totalPrevisto);
  document.getElementById('q-realizado').textContent=brl(r.totalRealizado);
  document.getElementById('q-projecao').textContent=brl(r.projecaoCustoFinal);
  document.getElementById('q-desvio').textContent='Materiais '+brl(r.totalMateriais)+' + mão de obra '+brl(r.totalMaoDeObra)+
    ' · esperado até aqui '+brl(r.custoEsperadoAteAqui)+' · desvio proporcional '+brl(r.desvioProporcional)+' ('+pct(r.desvioProporcionalPercentual)+')'+
    ' · desvio total '+brl(r.desvioTotal)+' ('+pct(r.desvioPercentual)+' do previsto).';
  document.getElementById('corpo-etapas').innerHTML=r.etapas.map(function(e,i){
    return '<tr data-i="'+i+'" class="'+(i===etapaAtiva?'ativa':'')+'"><td>'+e.ordem+'</td>'+
      '<td><strong>'+esc(e.nome)+'</strong><br><span class="tag '+classeTag(e.status)+'">'+e.status+'</span> <small>peso '+pct(e.pesoPercentual)+'</small></td>'+
      '<td><input type="range" min="0" max="100" step="5" value="'+e.percentualConcluido+'" data-i="'+i+'" aria-label="Avanço de '+esc(e.nome)+'"> <span id="pct-'+i+'">'+e.percentualConcluido+'%</span></td>'+
      '<td class="num">'+brl(e.previsto)+'</td><td class="num">'+brl(e.realizado)+'</td>'+
      '<td class="num '+(e.desvioProporcional>0?'pos':'neg')+'">'+brl(e.desvioProporcional)+'</td></tr>';
  }).join('');
  document.getElementById('proximas').innerHTML=r.proximasEtapas.length?
    r.proximasEtapas.map(function(e){
      return '<li><strong>'+esc(e.nome)+'</strong> — '+e.status+', '+e.percentualConcluido+'% concluída · previsto '+brl(e.previsto)+'</li>';
    }).join('') : '<li>Obra concluída: nenhuma etapa pendente.</li>';
  document.getElementById('ressalva').textContent=r.ressalva;
  mostrarMateriais(etapaAtiva);
  ligarControles();
}
function mostrarMateriais(i){
  etapaAtiva=i;
  var e=resumoAtual.etapas[i];
  var linhas=e.materiais.map(function(m){
    return '<li>'+esc(m.nome)+': '+m.quantidade+' '+esc(m.unidade)+' × '+brl(m.precoUnitario)+' = <strong>'+brl(m.subtotal)+'</strong></li>';
  }).join('');
  document.getElementById('materiais').innerHTML='<h3>Materiais — '+e.ordem+'. '+esc(e.nome)+'</h3><ul>'+linhas+
    '<li>Mão de obra prevista: <strong>'+brl(e.maoDeObra)+'</strong></li></ul>'+
    '<p>Total da etapa: materiais '+brl(e.custoMateriais)+' + mão de obra '+brl(e.maoDeObra)+' = <strong>'+brl(e.previsto)+'</strong> · realizado '+brl(e.realizado)+'.</p>';
  var trs=document.querySelectorAll('#corpo-etapas tr');
  trs.forEach(function(tr){tr.classList.toggle('ativa',Number(tr.dataset.i)===i)});
}
function ligarControles(){
  document.querySelectorAll('#corpo-etapas tr').forEach(function(tr){
    tr.addEventListener('click',function(ev){
      if(ev.target.tagName!=='INPUT') mostrarMateriais(Number(tr.dataset.i));
    });
  });
  document.querySelectorAll('input[type=range]').forEach(function(s){
    s.addEventListener('input',function(){
      document.getElementById('pct-'+s.dataset.i).textContent=s.value+'%';
    });
    s.addEventListener('change',function(){
      obraAtual.etapas[Number(s.dataset.i)].percentualConcluido=Number(s.value);
      fetch('/api/orcamento',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(obraAtual)})
        .then(function(r){return r.json()}).then(function(d){ if(!d.erro) render(d); });
    });
  });
}
fetch('/api/demo').then(function(r){return r.json()}).then(function(d){
  obraAtual=d.obra; render(d.resumo);
});
</script></body></html>
`;
