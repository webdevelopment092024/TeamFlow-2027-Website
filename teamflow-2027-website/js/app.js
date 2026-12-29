
function ensureTeamFlowTableLayoutFixes(){
 if(document.getElementById('teamflow-table-layout-fixes'))return;
 const style=document.createElement('style');
 style.id='teamflow-table-layout-fixes';
 style.textContent=`
 /* Assignments: give the countdown more room; never make the countdown itself scroll. */
 .assignment-project-table{min-width:1280px}
 .assignment-project-table th:nth-child(8),.assignment-project-table td:nth-child(8){width:190px;min-width:190px}
 .assignment-countdown-cell{display:block;width:100%;max-width:100%;min-width:0;overflow:visible!important;white-space:nowrap!important;padding:0!important;scrollbar-width:none!important}
 .assignment-countdown-cell::-webkit-scrollbar{display:none!important}
 .assignment-countdown-cell .assignment-countdown{display:inline-flex;width:auto;min-width:0;max-width:100%;white-space:nowrap;overflow-wrap:normal;flex-wrap:nowrap}
 /* Assignments: independent horizontal scrollbars for long project/member text. */
 .assignment-project-table th:nth-child(1),.assignment-project-table td:nth-child(1){width:220px;min-width:220px}
 .assignment-project-table th:nth-child(2),.assignment-project-table td:nth-child(2){width:130px;min-width:130px}
 .assignment-project-table th:nth-child(3),.assignment-project-table td:nth-child(3){width:230px;min-width:230px}
 .assignment-project-table th:nth-child(4),.assignment-project-table td:nth-child(4){width:220px;min-width:220px}
 .assignment-cell-scroll{display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;overflow-x:auto;overflow-y:hidden;white-space:nowrap;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#9aa8b8 #edf1f5;padding-bottom:4px}
 .assignment-cell-scroll::-webkit-scrollbar{height:7px}
 .assignment-cell-scroll::-webkit-scrollbar-track{background:#edf1f5;border-radius:8px}
 .assignment-cell-scroll::-webkit-scrollbar-thumb{background:#9aa8b8;border-radius:8px}
 .assignment-cell-scroll strong{display:inline-block;white-space:nowrap;max-width:none}
 /* Force the Project Name cell to stay on one line and scroll inside its own cell. */
 .assignment-project-table td.assignment-project-name{overflow:hidden!important;white-space:nowrap!important}
 .assignment-project-name-scroll{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;overflow-x:auto!important;overflow-y:hidden!important;white-space:nowrap!important;scrollbar-width:thin!important;scrollbar-color:#9aa8b8 #edf1f5!important;padding-bottom:5px!important}
 .assignment-project-name-scroll strong{display:inline-block!important;width:max-content!important;max-width:none!important;white-space:nowrap!important;overflow-wrap:normal!important;word-break:normal!important;vertical-align:top!important}
 .assignment-project-name-scroll::-webkit-scrollbar{display:block!important;height:7px!important}
 .assignment-project-name-scroll::-webkit-scrollbar-track{background:#edf1f5!important;border-radius:8px!important}
 .assignment-project-name-scroll::-webkit-scrollbar-thumb{background:#9aa8b8!important;border-radius:8px!important}
 /* Deliveries: keep Project and Members in separate, constrained columns. */
 .delivery-project-summary-table{width:100%;min-width:1100px;table-layout:fixed;border-collapse:collapse}
 .delivery-project-summary-table th:nth-child(1),.delivery-project-summary-table td:nth-child(1){width:32%;max-width:32%;overflow:hidden}
 .delivery-project-summary-table th:nth-child(2),.delivery-project-summary-table td:nth-child(2){width:20%;max-width:20%;overflow:hidden}
 .delivery-project-summary-table th:nth-child(3),.delivery-project-summary-table td:nth-child(3){width:12%}
 .delivery-project-summary-table th:nth-child(4),.delivery-project-summary-table td:nth-child(4){width:15%}
 .delivery-project-summary-table th:nth-child(5),.delivery-project-summary-table td:nth-child(5){width:12%}
 .delivery-project-summary-table th:nth-child(6),.delivery-project-summary-table td:nth-child(6){width:160px}
 .delivery-project-summary-table td{vertical-align:middle;white-space:normal}
 .delivery-cell-scroll,.delivery-member-scroll{display:block!important;box-sizing:border-box;width:100%!important;max-width:100%!important;min-width:0!important;overflow-x:auto!important;overflow-y:hidden!important;white-space:nowrap!important;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#9aa8b8 #edf1f5}
 .delivery-project-name,.delivery-member-name{display:inline-block!important;width:max-content!important;max-width:none!important;white-space:nowrap!important;overflow-wrap:normal!important;word-break:normal!important}
 .delivery-project-members{box-sizing:border-box;width:100%;max-width:100%;overflow:hidden}
 .delivery-member-scroll{margin:3px 0}
 .delivery-cell-scroll::-webkit-scrollbar,.delivery-member-scroll::-webkit-scrollbar{height:7px}
 .delivery-cell-scroll::-webkit-scrollbar-track,.delivery-member-scroll::-webkit-scrollbar-track{background:#edf1f5;border-radius:8px}
 .delivery-cell-scroll::-webkit-scrollbar-thumb,.delivery-member-scroll::-webkit-scrollbar-thumb{background:#9aa8b8;border-radius:8px}
 `;
 document.head.appendChild(style);
}

ensureTeamFlowTableLayoutFixes();
import {supabase,configured,requireSession,getProfile} from './supabase.js';
const $=s=>document.querySelector(s);const page=document.body.dataset.page||'dashboard';
const nav=[['dashboard','Dashboard','▦','dashboard.html'],['projects','Projects','▣','projects.html'],['tasks','Task Board','☷','tasks.html'],['assignments','Assignments','↗','assignments.html'],['deliveries','Deliveries','⇧','deliveries.html'],['members','Team Members','♙','members.html'],['member_projects','Member Projects','▥','member-projects.html'],['payments','Payments','৳','payments.html'],['payment_credits','Payment Credits','↔','payment-credits.html'],['member_financials','Member Financials','◈','member-financials.html'],['personal_notes','Personal Notes','✎','personal-notes.html'],['clients','Clients','▤','clients.html'],['reports','Reports','▥','reports.html'],['receipts','Receipts','▤','receipts.html'],['import','Import Data','⇧','import.html'],['settings','Settings','⚙','settings.html']];
const titles={deliveries:['Team Deliveries','Submit work and review individual member deliveries.'],dashboard:['Business Overview','Monitor projects, team performance and cash flow.'],projects:['Projects','Manage every client project from one place.'],tasks:['Task Board','Assign work, track progress and manage deadlines.'],assignments:['Assignments','Connect projects with responsible team members.'],members:['Team Members','Manage team profiles and member access.'],member_projects:['Member Projects & Analytics','Manage each member’s ongoing, completed, delivery and cancelled projects.'],payments:['Payments','Review all member payment transactions in one place.'],project_payments:['Project Member Payments','Manage project-wise assigned member payments and withdrawals.'],payment_credits:['Payment Credits','Track and transfer paid amounts from cancelled projects to new projects.'],member_financials:['Member Financials','Manage member advances, fines and future project deductions.'],clients:['Clients','Manage client relationships and follow-ups.'],reports:['Reports & Analytics','Review business performance and financial trends.'],settings:['Settings','Configure your workspace and account.'],personal_notes:['Personal Notes','Keep your private notes, reminders and quick thoughts in one place.'],import:['Import Legacy Data','Bring your original workbook records into the live database.'],receipts:['Payment Receipts','Review recorded payments and receipt references.']};
let profile,session;
function money(v){return new Intl.NumberFormat('en-BD',{style:'currency',currency:'BDT',maximumFractionDigits:0}).format(Number(v||0));}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function isClearedProjectStatus(value){return ['completed','complete','done','cancelled','canceled'].includes(String(value||'').trim().toLowerCase());}


const LEGACY_AUTO_ASSIGNMENT_NOTE='Automatically created from the Project team allocation.';
async function hideUnconfirmedLegacyAutoAssignments(rows){
 const source=Array.isArray(rows)?rows:[];
 const candidates=source.filter(a=>String(a.notes||'').trim()===LEGACY_AUTO_ASSIGNMENT_NOTE&&a.assignment_id);
 if(!candidates.length)return source;
 const ids=[...new Set(candidates.map(a=>String(a.assignment_id)))];
 const projectIds=[...new Set(candidates.map(a=>String(a.project_id||'')).filter(Boolean))];
 const memberIds=[...new Set(candidates.map(a=>String(a.member_id||'')).filter(Boolean))];
 try{
  const requests=await Promise.all([
   supabase.from('delivery_submissions').select('assignment_id').in('assignment_id',ids),
   supabase.from('tasks').select('assignment_id').in('assignment_id',ids),
   supabase.from('work_logs').select('assignment_id').in('assignment_id',ids),
   projectIds.length&&memberIds.length
    ?supabase.from('payments').select('payment_id,project_id,member_id').in('project_id',projectIds).in('member_id',memberIds)
    :Promise.resolve({data:[],error:null}),
   projectIds.length&&memberIds.length
    ?supabase.from('project_member_payment_details').select('id,project_id,member_id').in('project_id',projectIds).in('member_id',memberIds)
    :Promise.resolve({data:[],error:null})
  ]);
  const failed=requests.find(r=>r.error);
  if(failed)throw failed.error;
  const referenced=new Set();
  for(const result of requests.slice(0,3)){
   (result.data||[]).forEach(row=>{if(row.assignment_id)referenced.add(String(row.assignment_id));});
  }
  const paymentPairs=new Set();
  for(const result of requests.slice(3)){
   (result.data||[]).forEach(row=>paymentPairs.add(`${String(row.project_id)}::${String(row.member_id)}`));
  }
  candidates.forEach(row=>{
   if(paymentPairs.has(`${String(row.project_id)}::${String(row.member_id)}`))referenced.add(String(row.assignment_id));
  });
  const hidden=new Set(candidates.filter(a=>!referenced.has(String(a.assignment_id))).map(a=>String(a.assignment_id)));
  return source.filter(a=>!hidden.has(String(a.assignment_id)));
 }catch(error){
  console.warn('Could not verify legacy auto-created assignments; keeping them visible for safety.',error);
  return source;
 }
}

function dateToISO(value){
 const raw=String(value??'').trim();if(!raw)return '';
 let y,m,d,match=raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
 if(match){y=Number(match[1]);m=Number(match[2]);d=Number(match[3]);}
 else{match=raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!match)return null;d=Number(match[1]);m=Number(match[2]);y=Number(match[3]);}
 const check=new Date(Date.UTC(y,m-1,d));
 if(check.getUTCFullYear()!==y||check.getUTCMonth()!==m-1||check.getUTCDate()!==d)return null;
 return `${String(y).padStart(4,'0')}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
}
function formatDateDisplay(value){
 const raw=String(value??'').trim();if(!raw)return '—';
 const iso=dateToISO(raw);if(iso){const [y,m,d]=iso.split('-');return `${d}/${m}/${y}`;}
 const dm=raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);return dm?raw:raw;
}
function formatDateTimeDisplay(value){
 const raw=String(value??'').trim();if(!raw)return '—';
 const date=formatDateDisplay(raw);
 const time=raw.match(/[T ](\d{2}:\d{2})(?::\d{2})?/);
 return time?`${date} ${time[1]}`:date;
}
function isDateField(key){return /(^|_)(date|at)$/.test(String(key||''))||['start_date','end_date','due_date','assigned_date','delivered_at','work_date','payment_date','fund_clearance_date','withdrawing_date'].includes(String(key||''));}
function enhanceDateInputs(root=document){
 root.querySelectorAll('input[type="date"]:not([data-date-picker-ready])').forEach(native=>{
  native.dataset.datePickerReady='1';
  const originalName=native.name,originalId=native.id,required=native.required,initial=native.value;
  const iso=dateToISO(initial)||'';
  const wrapper=document.createElement('div');wrapper.className='global-date-picker';
  wrapper.style.cssText='display:flex;align-items:center;gap:6px;position:relative;width:100%;min-width:0;';
  const text=document.createElement('input');text.type='text';text.className=`${native.className||''} global-date-display`.trim();text.id=originalId||'';text.placeholder='DD/MM/YYYY';text.inputMode='numeric';text.maxLength=10;text.autocomplete='off';text.value=iso?formatDateDisplay(iso):'';text.required=required;text.pattern='[0-9]{2}/[0-9]{2}/[0-9]{4}';text.title='Enter date as DD/MM/YYYY or choose from the calendar';text.style.flex='1';text.style.minWidth='0';
  const calendar=document.createElement('button');calendar.type='button';calendar.className='btn ghost global-date-calendar';calendar.textContent='▣';calendar.title='Open calendar';calendar.setAttribute('aria-label','Open calendar');calendar.style.cssText='flex:0 0 42px;min-width:42px;padding:9px 10px;';
  const hidden=document.createElement('input');hidden.type='hidden';if(originalName)hidden.name=originalName;hidden.value=iso;
  native.removeAttribute('name');native.removeAttribute('id');native.required=false;native.tabIndex=-1;native.setAttribute('aria-hidden','true');native.style.cssText='position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;left:0;bottom:0;';native.value=iso;
  const sync=()=>{
   let digits=text.value.replace(/\D/g,'').slice(0,8);
   if(digits.length>4)digits=digits.slice(0,2)+'/'+digits.slice(2,4)+'/'+digits.slice(4);
   else if(digits.length>2)digits=digits.slice(0,2)+'/'+digits.slice(2);
   text.value=digits;
   const parsed=dateToISO(digits);
   hidden.value=parsed||'';
   native.value=parsed||'';
   text.setCustomValidity(digits&&!parsed?'Enter a valid date in DD/MM/YYYY format.':'');
  };
  text.addEventListener('input',sync);
  text.addEventListener('blur',sync);
  native.addEventListener('change',()=>{if(native.value){text.value=formatDateDisplay(native.value);hidden.value=native.value;text.setCustomValidity('');}});
  calendar.addEventListener('click',()=>{
   try{if(typeof native.showPicker==='function')native.showPicker();else{native.style.cssText='position:absolute;right:0;bottom:0;width:42px;height:42px;opacity:0;pointer-events:auto;';native.click();}}
   catch(_){native.style.cssText='position:absolute;right:0;bottom:0;width:42px;height:42px;opacity:0;pointer-events:auto;';native.click();}
  });
  native.parentNode.insertBefore(wrapper,native);wrapper.append(text,calendar,native,hidden);native.dataset.datePickerReady='1';
 });
}
const dateOnlyFields=new Set(['start_date','end_date','assigned_date','due_date','delivered_at','work_date','payment_date','fund_clearance_date','withdrawing_date','join_date']);
const dateTimeFields=new Set(['created_at','updated_at','submitted_at','reviewed_at']);
function formatFieldValue(key,value){if(dateTimeFields.has(key))return formatDateTimeDisplay(value);if(dateOnlyFields.has(key))return formatDateDisplay(value);return value;}
function status(v){let c=['completed','paid','approved','done','active','delivered'].includes(String(v||'').toLowerCase())?'green':['pending','in progress','assigned','review','partially paid','partially delivered','in revision'].includes(String(v||'').toLowerCase())?'amber':['overdue','late','late delivery','revision late','rejected','cancelled','blocked','unpaid'].includes(String(v||'').toLowerCase())?'red':'';return `<span class="pill ${c}">${esc(v||'—')}</span>`;}

async function openRecordView(title,row,extra={}){
 const record={...(row||{}),...extra};
 const labelFor=k=>labels[k]||k.replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
 const valueFor=(k,v)=>{
  if(v===null||v===undefined||v==='')return '<span class="muted">—</span>';
  if(typeof v==='object'){try{return `<pre style="white-space:pre-wrap;overflow-wrap:anywhere;margin:0;font:inherit">${esc(JSON.stringify(v,null,2))}</pre>`;}catch(_){return esc(String(v));}}
  if(dateOnlyFields.has(k)||dateTimeFields.has(k))return esc(formatFieldValue(k,v));
  const text=String(v);
  if(/^https?:\/\//i.test(text))return `<a href="${esc(text)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
  return esc(text).replace(/\n/g,'<br>');
 };
 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open';
 overlay.style.zIndex='12400';

 if(title==='Payment Details'&&record.worker_payment_id){
  const unavailable='<span class="payment-detail-na">Not available</span>';
  const has=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&String(v).trim()!=='—'&&String(v).trim()!=='-';
  const text=(v)=>has(v)?esc(String(v)):'Not available';
  const amount=(v)=>`BDT ${Number(v||0).toLocaleString('en-BD',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
  const date=(v,withTime=false)=>has(v)?esc(withTime?formatDateTimeDisplay(v):formatDateDisplay(v)):'Not available';
  const cancelled=record.is_cancelled===true||String(record.is_cancelled).toLowerCase()==='true';
  let allocation=null,member=null,project=null,relatedError='';
  try{
   const [allocationResult,memberResult,projectResult]=await Promise.all([
    supabase.from('project_worker_payments').select('*').eq('id',record.worker_payment_id).maybeSingle(),
    record.member_id?supabase.from('members').select('*').eq('member_id',record.member_id).maybeSingle():Promise.resolve({data:null,error:null}),
    supabase.from('projects').select('*').eq('project_id',record.project_id).maybeSingle()
   ]);
   if(allocationResult.error)throw allocationResult.error;
   if(memberResult.error)throw memberResult.error;
   allocation=allocationResult.data||null;member=memberResult.data||null;project=projectResult.data||null;
   if(!project&&has(record.project_id)){
    const fallback=await supabase.from('projects').select('*').or(`project_code.eq.${String(record.project_id).replace(/[(),]/g,'')},id.eq.${String(record.project_id).replace(/[(),]/g,'')}`).limit(1).maybeSingle();
    if(!fallback.error)project=fallback.data||null;
   }
  }catch(err){relatedError=err?.message||'Related information could not be loaded.';console.warn('Payment details related data:',err);}
  const assigned=Number(allocation?.assigned_amount||0);
  const totalPaid=Number(allocation?.paid_amount||0);
  const due=Math.max(0,Number((assigned-totalPaid).toFixed(2)));
  const txAmount=Number(record.amount||0);
  const memberName=member?.full_name||record._member_name||record.member_id||'Unknown member';
  const projectName=project?.project_name||record._project_name||record.project_id||'Unknown project';
  const projectCode=project?.project_code||record._project_code||'';
  const field=(label,value,opts={})=>`<div class="payment-detail-field ${opts.wide?'is-wide':''}"><span>${esc(label)}</span><strong>${value===null||value===undefined||value===''?unavailable:value}</strong></div>`;
  const section=(number,title,subtitle,content)=>`<section class="payment-detail-section"><div class="payment-detail-section-head"><span>${number}</span><div><h3>${title}</h3><p>${subtitle}</p></div></div><div class="payment-detail-grid">${content}</div></section>`;
  overlay.innerHTML=`<section class="modal payment-detail-modal" role="dialog" aria-modal="true" aria-labelledby="payment-detail-title">
   <style>
    .payment-detail-modal{width:min(1040px,96vw);max-height:92vh;overflow:auto;padding:0;border:1px solid #e3eaf3;border-radius:20px;background:#f8faff;box-shadow:0 28px 90px rgba(15,32,58,.28)}
    .payment-detail-top{position:sticky;top:0;z-index:3;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:22px 26px;background:rgba(255,255,255,.96);border-bottom:1px solid #e8edf4;backdrop-filter:blur(12px)}
    .payment-detail-eyebrow{font-size:10px;font-weight:800;letter-spacing:.14em;color:#4777c9}.payment-detail-top h2{margin:5px 0 3px;font-size:22px;color:#172b4d}.payment-detail-top p{margin:0;color:#748197;font-size:12px}
    .payment-detail-content{padding:20px 24px 24px}.payment-detail-hero{display:grid;grid-template-columns:1.3fr repeat(3,minmax(130px,.7fr));gap:11px;margin-bottom:17px}
    .payment-detail-hero-card{padding:15px 16px;border:1px solid #e4eaf3;border-radius:14px;background:#fff;min-width:0}.payment-detail-hero-card.primary{background:linear-gradient(135deg,#eff5ff,#fff);border-color:#d9e6fb}.payment-detail-hero-card span{display:block;color:#7a8799;font-size:10px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}.payment-detail-hero-card strong{display:block;margin-top:8px;color:#1d3150;font-size:19px;overflow-wrap:anywhere}.payment-detail-hero-card.primary strong{font-size:25px;color:#176b50}.payment-detail-status{display:inline-flex;margin-top:8px}
    .payment-detail-section{padding:17px 18px;margin-top:13px;border:1px solid #e5ebf3;border-radius:15px;background:#fff}.payment-detail-section-head{display:flex;align-items:center;gap:11px;margin-bottom:14px}.payment-detail-section-head>span{display:grid;place-items:center;width:30px;height:30px;border-radius:10px;background:#edf3ff;color:#3971c9;font-size:11px;font-weight:900}.payment-detail-section-head h3{margin:0;color:#233650;font-size:14px}.payment-detail-section-head p{margin:3px 0 0;color:#8792a2;font-size:11px}.payment-detail-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.payment-detail-field{padding:11px 12px;min-width:0;border:1px solid #edf1f6;border-radius:10px;background:#fbfcfe}.payment-detail-field.is-wide{grid-column:1/-1}.payment-detail-field span{display:block;margin-bottom:6px;color:#8490a0;font-size:10px;font-weight:700}.payment-detail-field strong{display:block;color:#34445b;font-size:12px;font-weight:650;line-height:1.55;overflow-wrap:anywhere}.payment-detail-na{color:#a3adba;font-weight:500}.payment-detail-breakdown{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.payment-detail-breakdown>div{padding:12px;border-radius:11px;background:#f7f9fc;border:1px solid #edf1f6}.payment-detail-breakdown span{display:block;color:#7d899a;font-size:10px}.payment-detail-breakdown strong{display:block;margin-top:5px;color:#243752;font-size:15px}.payment-detail-note{padding:12px 13px;border:1px dashed #d8e1ec;border-radius:10px;background:#fafcff;color:#526176;font-size:12px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}.payment-detail-alert{padding:12px 14px;margin-top:13px;border:1px solid #f3d6d6;border-radius:12px;background:#fff7f7;color:#9f4141;font-size:12px;line-height:1.6}.payment-detail-footer{display:flex;justify-content:flex-end;padding-top:17px}.payment-detail-footer .btn{min-width:110px}
    @media(max-width:760px){.payment-detail-modal{width:96vw;max-height:94vh}.payment-detail-top{padding:17px}.payment-detail-content{padding:13px}.payment-detail-hero{grid-template-columns:repeat(2,minmax(0,1fr))}.payment-detail-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.payment-detail-breakdown{grid-template-columns:1fr 1fr}}
    @media(max-width:430px){.payment-detail-grid,.payment-detail-breakdown{grid-template-columns:1fr}.payment-detail-field.is-wide{grid-column:auto}.payment-detail-hero-card.primary{grid-column:1/-1}}
   </style>
   <header class="payment-detail-top"><div><div class="payment-detail-eyebrow">FINANCE · TRANSACTION RECORD</div><h2 id="payment-detail-title">Payment Details</h2><p>${esc(memberName)} · ${esc(projectName)}</p></div><div style="display:flex;align-items:center;gap:10px">${status(cancelled?'Cancelled':'Paid')}<button type="button" class="btn ghost" data-view-close aria-label="Close">✕</button></div></header>
   <div class="payment-detail-content">
    <div class="payment-detail-hero">
     <div class="payment-detail-hero-card primary"><span>Transaction Amount</span><strong>${amount(txAmount)}</strong><div class="payment-detail-status">${status(cancelled?'Cancelled':'Paid')}</div></div>
     <div class="payment-detail-hero-card"><span>Payment Date</span><strong>${date(record.payment_date)}</strong></div>
     <div class="payment-detail-hero-card"><span>Payment Method</span><strong>${text(record.payment_gateway||record.payment_method)}</strong></div>
     <div class="payment-detail-hero-card"><span>Transaction Reference</span><strong>${text(record.transaction_id||record.transaction_reference)}</strong></div>
    </div>
    ${section('01','Transaction Information','Unique identifiers and recorded transaction details.',[
     field('Payment Date',date(record.payment_date)),field('Created At',date(record.created_at,true)),field('Payment Gateway',text(record.payment_gateway||record.payment_method)),field('Gateway Transaction ID',text(record.transaction_id||record.transaction_reference))
    ].join(''))}
    ${section('02','Member Information','The recipient associated with this payment.',[
     field('Member Name',text(memberName)),field('Member ID',text(record.member_id)),field('Member Role',text(member?.role)),field('Phone Number',text(member?.phone)),field('WhatsApp Number',text(member?.whatsapp_number)),field('Email Address',text(member?.email))
    ].join(''))}
    ${section('03','Project Information','Project linked to this payment transaction.',[
     field('Project Name',text(projectName),{wide:true}),field('Project ID',text(record.project_id)),field('Project Code',text(projectCode)),field('Project Status',text(project?.status)),field('Project Type',text(project?.project_type)),field('Platform',text(project?.source_platform||project?.project_from))
    ].join(''))}
    ${section('04','Payment Allocation & Balance','Allocation totals at the time this detail is viewed.',[
     `<div class="payment-detail-field is-wide"><div class="payment-detail-breakdown"><div><span>Assigned Amount</span><strong>${allocation?amount(assigned):'Not available'}</strong></div><div><span>Total Paid (current)</span><strong>${allocation?amount(totalPaid):'Not available'}</strong></div><div><span>Remaining Due</span><strong>${allocation?amount(due):'Not available'}</strong></div></div></div>`,
     field('This Transaction',amount(txAmount)),field('Distribution Mode',text(allocation?.distribution_mode)),field('Allocation Status',allocation?status(assigned<=0?'Unassigned':due<=0?'Paid':totalPaid>0?'Partial Paid':'Unpaid'):unavailable)
    ].join(''))}
    ${section('05','Payment Notes & Reference','Additional information entered when the payment was recorded.',[
     field('Payment Notes',has(record.notes)?`<div class="payment-detail-note">${esc(record.notes)}</div>`:unavailable,{wide:true}),field('Currency','BDT'),field('Payment Type','Member Payment'),field('Payment Status',status(cancelled?'Cancelled':'Paid'))
    ].join(''))}
    ${cancelled?section('06','Cancellation Information','Audit information for this cancelled transaction.',[
     field('Cancelled At',date(record.cancelled_at||record.cancellation_date,true)),field('Cancelled By',text(record.cancelled_by)),field('Cancellation Reason',has(record.cancellation_reason)?`<div class="payment-detail-note">${esc(record.cancellation_reason)}</div>`:unavailable,{wide:true})
    ].join('')):''}
    ${relatedError?`<div class="payment-detail-alert">Some related member, project or allocation information could not be loaded: ${esc(relatedError)}</div>`:''}
    <div class="payment-detail-footer"><button type="button" class="btn primary" data-view-close>Close</button></div>
   </div>
  </section>`;
  document.body.appendChild(overlay);
  const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
  const onKey=e=>{if(e.key==='Escape')close();};
  overlay.querySelectorAll('[data-view-close]').forEach(b=>b.addEventListener('click',close));
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  document.addEventListener('keydown',onKey);
  return;
 }

 if(page==='members'&&record.member_id&&record.full_name){
  const groupDefs=[
   {title:'Personal Information',icon:'👤',keys:['education','district','join_date']},
   {title:'Contact Information',icon:'☎',keys:['phone','whatsapp_number','email','facebook_link','bkash_number','nagad_number','upay_number']},
   {title:'Identification',icon:'▤',keys:['nid_birth_certificate_number','document_link']},
   {title:'Work Information',icon:'◷',keys:['available_hours','work_timeframe']},
   {title:'Additional Information',icon:'⋯',keys:['notes']}
  ];
  const visibleGroups=groupDefs.map(group=>({...group,items:group.keys.filter(k=>record[k]!==null&&record[k]!==undefined&&String(record[k]).trim()!=='')})).filter(group=>group.items.length);
  const photoPath=String(record.photo_link||'');
  const photoMarkup=photoPath
   ? `<div class="member-profile-photo"><img data-member-photo alt="Profile photo"><span data-member-photo-loading>Loading image…</span></div>`
   : `<div class="member-profile-photo member-profile-no-photo"><span>${esc(String(record.full_name||'M').trim().slice(0,1).toUpperCase())}</span></div>`;
  overlay.innerHTML=`<section class="modal member-profile-modal" role="dialog" aria-modal="true">
   <div class="member-profile-topbar"><div><div class="member-profile-eyebrow">TEAM MEMBER PROFILE</div><h2>Member Details</h2></div><button type="button" class="btn ghost" data-view-close aria-label="Close">✕</button></div>
   <div class="member-profile-hero">${photoMarkup}<div class="member-profile-identity"><h3>${esc(record.full_name)}</h3><div class="member-profile-id">Member ID: <strong>${esc(record.member_id)}</strong></div><div class="member-profile-meta">${record.role?`<span>${esc(record.role)}</span>`:''}${record.status?status(record.status):''}</div></div></div>
   <div class="member-profile-sections">${visibleGroups.map((group,index)=>`<section class="member-profile-section"><div class="member-profile-section-title"><span class="member-profile-step">${String(index+1).padStart(2,'0')}</span><h3>${group.title}</h3></div><div class="member-profile-fields">${group.items.map(k=>`<div class="member-profile-field"><div class="member-profile-label">${esc(labelFor(k))}</div><div class="member-profile-value">${valueFor(k,record[k])}</div></div>`).join('')}</div></section>`).join('')||'<div class="empty">No additional profile details have been provided.</div>'}</div>
   <div class="modal-actions"><button type="button" class="btn primary" data-view-close>Close</button></div>
  </section>`;
  document.body.appendChild(overlay);
  const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
  const onKey=e=>{if(e.key==='Escape')close();};
  overlay.querySelectorAll('[data-view-close]').forEach(b=>b.addEventListener('click',close));
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  document.addEventListener('keydown',onKey);
  if(photoPath){
   const image=overlay.querySelector('[data-member-photo]'),loading=overlay.querySelector('[data-member-photo-loading]');
   let photoUrl=/^https?:\/\//i.test(photoPath)?photoPath:null;
   if(!photoUrl){
    const {data,error}=await supabase.storage.from('member-photos').createSignedUrl(photoPath,3600);
    if(!error)photoUrl=data?.signedUrl||null;
   }
   if(photoUrl&&image){
    image.addEventListener('load',()=>loading?.remove(),{once:true});
    image.addEventListener('error',()=>{if(loading)loading.textContent='Image unavailable';},{once:true});
    image.src=photoUrl;image.style.display='block';
   }else if(loading)loading.textContent='Image unavailable';
  }
  return;
 }

 if(title==='Assigned Project Details'){
  const projectId=String(record.project_id||record.project_code||'').trim();
  const isAdminView=profile?.role==='admin';
  const ownMemberId=String(profile?.member_id||'').trim();
  let projectAssignments=[],workerAllocations=[],projectMembers=[];
  let relatedLoadMessage='';
  try{
   const assignmentRequest=projectId
    ?supabase.from('assignments').select(isAdminView?'*':'assignment_id,member_id,assigned_date,due_date,delivery_deadline_at,revision_deadline_at,delivery_status,delivery_stage,delivered_at,status,agreed_payment,notes,related_links').eq('project_id',projectId).order('created_at',{ascending:true})
    :Promise.resolve({data:[],error:null});
   const allocationRequest=projectId
    ?supabase.from('project_worker_payments').select(isAdminView?'*':'member_id,distribution_mode,assigned_amount,object_payment_breakdown,paid_amount').eq('project_id',projectId)
    :Promise.resolve({data:[],error:null});
   if(!isAdminView){
    if(!ownMemberId)throw new Error('Your Member ID is not linked to this login. Contact the administrator.');
    assignmentRequest?.eq?.('member_id',ownMemberId);
    allocationRequest?.eq?.('member_id',ownMemberId);
   }
   const queries=await Promise.all([assignmentRequest,allocationRequest]);
   if(queries[0].error)throw queries[0].error;
   if(queries[1].error)throw queries[1].error;
   projectAssignments=queries[0].data||[];
   workerAllocations=queries[1].data||[];
   const memberIds=isAdminView
    ?[...new Set([...projectAssignments.map(x=>x.member_id),...workerAllocations.map(x=>x.member_id)].filter(Boolean).map(String))]
    :[ownMemberId];
   if(memberIds.length){
    let memberRequest=supabase.from('members').select('member_id,full_name,role').in('member_id',memberIds);
    if(!isAdminView)memberRequest=memberRequest.eq('member_id',ownMemberId);
    const {data,error}=await memberRequest;
    if(error)throw error;
    projectMembers=data||[];
   }
  }catch(loadError){
   relatedLoadMessage='Some project information could not be loaded for this account.';
   console.warn('Assigned Project Details related data:',loadError);
  }
  const memberById=new Map(projectMembers.map(m=>[String(m.member_id),m]));
  const displayMember=id=>memberById.get(String(id))?.full_name||String(id||'Member');
  const present=(value)=>value!==null&&value!==undefined&&String(value).trim()!==''&&String(value).trim()!=='—'&&String(value).trim()!=='-';
  const showNum=(value)=>Number(value||0)!==0;
  const bd=(value)=>advMoney(value);
  const usd=(value)=>`$${Number(value||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
  const pct=(value)=>`${Number(value||0).toLocaleString('en-US',{maximumFractionDigits:2})}%`;
  const detailValue=(key,value)=>{
   if(!present(value))return '';
   if(key==='status')return status(value);
   if(['start_date','end_date'].includes(key))return esc(formatDateDisplay(value));
   if(key==='created_at')return esc(formatDateTimeDisplay(value));
   if(key==='price_usd'||key==='price_after_commission_usd'||key==='bonus_usd'||key==='bonus_after_commission_usd'||key==='promote_deduct_price_usd'||key==='promote_deduct_bonus_usd')return esc(usd(value));
   if(['commission_percent','deduct_for_promote_percent','payment_percent','bonus_percent','provide_percent','worker_payment_percent'].includes(key))return esc(pct(value));
   if(['usd_to_bdt_rate'].includes(key))return esc(Number(value).toLocaleString('en-US',{maximumFractionDigits:4}));
   if(key.endsWith('_bdt'))return esc(bd(value));
   if(key==='project_link'&&/^https?:\/\//i.test(String(value)))return `<a href="${esc(value)}" target="_blank" rel="noopener noreferrer">Open project link ↗</a>`;
   return esc(String(value)).replace(/\n/g,'<br>');
  };
  const field=(label,key,opts={})=>{
   const v=record[key];
   if(!present(v))return '';
   if(opts.hideZero!==false&&typeof v!=='boolean'&&String(v).trim()!==''&&Number.isFinite(Number(v))&&Number(v)===0)return '';
   return `<div class="assigned-project-detail-field ${opts.emphasis?'is-emphasis':''}"><span>${esc(label)}</span><strong>${detailValue(key,v)}</strong></div>`;
  };
  const group=(title,subtitle,fields,extraClass='')=>{
   const content=fields.join('');
   return content?`<section class="assigned-project-section ${extraClass}"><div class="assigned-project-section-heading"><div><h3>${esc(title)}</h3>${subtitle?`<p>${esc(subtitle)}</p>`:''}</div></div><div class="assigned-project-fields">${content}</div></section>`:'';
  };
  let rawLinks=record.related_links;
  if(typeof rawLinks==='string'){
   const text=rawLinks.trim();
   if(text){try{rawLinks=JSON.parse(text);}catch(_){rawLinks=text.split(/[\n,]+/).map(x=>x.trim()).filter(Boolean);}}
  }
  const linkItems=Array.isArray(rawLinks)?rawLinks.map(x=>typeof x==='string'?x:(x?.url||x?.link||'')).filter(Boolean):[];
  const relatedLinksHtml=linkItems.length?`<div class="assigned-project-related-links">${linkItems.map((url,i)=>/^https?:\/\//i.test(String(url))?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(url)}</strong><em>Open ↗</em></a>`:`<div><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(url)}</strong></div>`).join('')}</div>`:
    (present(record.related_links)&&!Array.isArray(rawLinks)?`<div class="assigned-project-note">${esc(String(record.related_links))}</div>`:'');
  const typeDefs=[
   {key:'i',name:'Type I'},{key:'ii',name:'Type II'},{key:'iii',name:'Type III'},{key:'iv',name:'Type IV'},{key:'v',name:'Type V'}
  ];
  const objectRows=typeDefs.map(t=>{
   const count=Number(record[`type_${t.key}_count`]||0);
   const rate=Number(record[`type_${t.key}_rate_bdt`]||0);
   const total=Number(record[`type_${t.key}_total_bdt`]||0);
   return {name:t.name,count,rate,total};
  }).filter(x=>x.count>0||x.rate>0||x.total>0);
  const objectsTotal=objectRows.reduce((n,x)=>n+x.count,0);
  const objectPaymentTotal=objectRows.reduce((n,x)=>n+x.total,0);
  const objectSection=objectRows.length||showNum(record.total_objects)||showNum(record.fixed_payment_bdt)||showNum(record.bonus_payment_bdt)
   ?`<section class="assigned-project-section assigned-project-object-section"><div class="assigned-project-section-heading"><div><h3>Object Payment</h3><p>Only object types with recorded entries are shown.</p></div></div>
     ${showNum(record.total_objects)?`<div class="assigned-project-object-total"><span>Total Number of Objects</span><strong>${Number(record.total_objects).toLocaleString('en-US')}</strong></div>`:''}
     ${objectRows.length?`<div class="assigned-project-object-grid">${objectRows.map(x=>`<article><div class="assigned-project-object-name">${esc(x.name)}</div><div><span>Object Count</span><strong>${x.count.toLocaleString('en-US')}</strong></div><div><span>Rate / Object</span><strong>${bd(x.rate)}</strong></div><div class="assigned-project-object-pay"><span>Total Payment</span><strong>${bd(x.total)}</strong></div></article>`).join('')}</div>`:''}
     <div class="assigned-project-object-footer">${showNum(record.fixed_payment_bdt)?`<div><span>Fixed Payment</span><strong>${bd(record.fixed_payment_bdt)}</strong></div>`:''}${showNum(record.bonus_payment_bdt)?`<div><span>Bonus Payment</span><strong>${bd(record.bonus_payment_bdt)}</strong></div>`:''}<div><span>Object Payment Total</span><strong>${bd(objectPaymentTotal)}</strong></div></div>
    </section>`:'';
  const assignmentByMember=new Map();
  projectAssignments.forEach(a=>{
   const id=String(a.member_id||'');
   if(!id)return;
   const current=assignmentByMember.get(id)||[];
   current.push(a);assignmentByMember.set(id,current);
  });
  const allMemberIds=[...new Set([...assignmentByMember.keys(),...workerAllocations.map(w=>String(w.member_id||'')).filter(Boolean)])];
  const teamHtml=allMemberIds.length?`<section class="assigned-project-section assigned-project-team-section"><div class="assigned-project-section-heading"><div><h3>Assigned Team & Delivery</h3><p>Member-wise delivery and payment overview.</p></div><span>${allMemberIds.length} members</span></div><div class="assigned-project-team-list">${allMemberIds.map((id,index)=>{
   const allocation=workerAllocations.find(w=>String(w.member_id)===id);
   const rows=assignmentByMember.get(id)||[];
   const latest=rows[rows.length-1]||{};
   const isApproved=rows.some(a=>a.delivery_status==='Approved');
   const isDelivered=rows.some(a=>a.delivery_status==='Delivered');
   const deliveryStatus=isApproved?'Completed':isDelivered?'Submitted · Awaiting Review':latest.delivery_stage==='revision'?'In Revision':latest.delivery_status||'Pending';
   const assigned=Number(allocation?.assigned_amount??latest.agreed_payment??0);
   const paid=Number(allocation?.paid_amount||0);
   const due=Math.max(0,Number((assigned-paid).toFixed(2)));
   let breakdown=allocation?.object_payment_breakdown||{};
   if(typeof breakdown==='string'){try{breakdown=JSON.parse(breakdown);}catch(_){breakdown={};}}
   const memberObjectTypes=typeDefs.map(t=>{
    const b=breakdown[`type_${t.key}`]||{};
    const count=Number(b.count??breakdown[`type_${t.key}_count`]??0);
    const total=Number(b.total_bdt??breakdown[`type_${t.key}_total_bdt`]??count*Number(b.rate_bdt??breakdown[`type_${t.key}_rate_bdt`]??0));
    return {name:t.name,count,total};
   }).filter(x=>x.count>0||x.total>0);
   const memberFixed=Number(breakdown.fixed_payment_bdt||0),memberBonus=Number(breakdown.bonus_payment_bdt||0);
    const objHtml=memberObjectTypes.length||memberFixed>0||memberBonus>0?`<div class="assigned-project-member-objects">${memberObjectTypes.map(x=>`<span>${esc(x.name)}: ${x.count} objects · ${bd(x.total)}</span>`).join('')}${memberFixed>0?`<span>Fixed: ${bd(memberFixed)}</span>`:''}${memberBonus>0?`<span>Bonus: ${bd(memberBonus)}</span>`:''}</div>`:'';
   return `<article class="assigned-project-member-card"><div class="assigned-project-member-identity"><span class="assigned-project-member-avatar">${esc(displayMember(id).slice(0,1).toUpperCase())}</span><div><strong>${esc(displayMember(id))}</strong><small>${esc(id)}</small></div></div><div class="assigned-project-member-delivery">${status(deliveryStatus)}${latest.delivered_at?`<small>Delivered: ${esc(formatDateDisplay(latest.delivered_at))}</small>`:''}${latest.due_date?`<small>Deadline: ${esc(formatDateDisplay(latest.due_date))}</small>`:''}</div><div class="assigned-project-member-payment"><div><span>Assigned</span><strong>${bd(assigned)}</strong></div><div><span>Paid</span><strong>${bd(paid)}</strong></div><div><span>Due</span><strong>${bd(due)}</strong></div>${objHtml}</div></article>`;
  }).join('')}</div></section>`:'';
  if(!isAdminView){
   const ownAssignment=projectAssignments.find(a=>String(a.member_id)===ownMemberId)||null;
   const ownAllocation=workerAllocations.find(w=>String(w.member_id)===ownMemberId)||null;
   const ownName=displayMember(ownMemberId);
   const assignedAmount=Number(ownAllocation?.assigned_amount??ownAssignment?.agreed_payment??0);
   const paidAmount=Number(ownAllocation?.paid_amount||0);
   const dueAmount=Math.max(0,Number((assignedAmount-paidAmount).toFixed(2)));
   const ownDeliveryState=!ownAssignment?'Not Assigned'
    :ownAssignment.delivery_status==='Approved'?'Completed'
    :assignmentIsLate(ownAssignment)?'Late'
    :ownAssignment.delivery_stage==='revision'?'In Revision'
    :ownAssignment.delivery_status==='Delivered'?'Submitted · Awaiting Review'
    :ownAssignment.delivery_status||'Pending';
   const ownDeadline=ownAssignment?.delivery_stage==='revision'
    ?(ownAssignment.revision_deadline_at||ownAssignment.due_date)
    :(ownAssignment.delivery_deadline_at||ownAssignment.due_date);
   const ownDate=(value,withTime=false)=>{
    if(!present(value))return '';
    return esc(withTime?formatDateTimeDisplay(value):formatDateDisplay(value));
   };
   const ownField=(label,value,kind='text')=>{
    if(!present(value))return '';
    let rendered=kind==='date'?ownDate(value):kind==='datetime'?ownDate(value,true):kind==='status'?status(value):esc(String(value)).replace(/\n/g,'<br>');
    return `<div class="assigned-project-detail-field"><span>${esc(label)}</span><strong>${rendered}</strong></div>`;
   };
   let ownBreakdown=ownAllocation?.object_payment_breakdown||{};
   if(typeof ownBreakdown==='string'){try{ownBreakdown=JSON.parse(ownBreakdown);}catch(_){ownBreakdown={};}}
   const ownObjectRows=typeDefs.map(t=>{
    const raw=ownBreakdown[`type_${t.key}`]||{};
    const count=Number(raw.count??ownBreakdown[`type_${t.key}_count`]??0);
    const rate=Number(raw.rate_bdt??ownBreakdown[`type_${t.key}_rate_bdt`]??0);
    const total=Number(raw.total_bdt??ownBreakdown[`type_${t.key}_total_bdt`]??count*rate);
    return {name:t.name,count,rate,total};
   }).filter(x=>x.count>0||x.rate>0||x.total>0);
   const ownObjectCount=ownObjectRows.reduce((n,x)=>n+x.count,0);
   const ownObjectTotal=ownObjectRows.reduce((n,x)=>n+x.total,0);
   const ownFixedPayment=Number(ownBreakdown.fixed_payment_bdt||0);
   const ownBonusPayment=Number(ownBreakdown.bonus_payment_bdt||0);
   const ownLinks=parseRelatedLinks(ownAssignment?.related_links?.length?ownAssignment.related_links:record.related_links);
   const memberLinksHtml=ownLinks.length?`<div class="assigned-project-related-links">${ownLinks.map((url,i)=>/^https?:\/\//i.test(String(url))?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(url)}</strong><em>Open ↗</em></a>`:`<div><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(url)}</strong></div>`).join('')}</div>`:'';
   const ownProjectFields=[
    ownField('Project Code',record.project_code),
    ownField('Project Type',record.project_type),
    ownField('Category',record.category),
    ownField('Platform',record.source_platform),
    ownField('Project Status',record.status,'status')
   ];
   const ownTimelineFields=[
    ownField('Project Start Date',record.start_date,'date'),
    ownField('Project End Date',record.end_date,'date'),
    ownField('Assigned Date',ownAssignment?.assigned_date,'date'),
    ownField('Delivery Deadline',ownDeadline,'datetime'),
    ownField('Delivered Date',ownAssignment?.delivered_at,'date')
   ];
   const ownAssignmentFields=[
    ownField('Delivery Status',ownDeliveryState,'status'),
    ownField('Assignment Status',ownAssignment?.status,'status'),
    ownField('Agreed Payment',ownAssignment?.agreed_payment!==null&&ownAssignment?.agreed_payment!==undefined?bd(ownAssignment.agreed_payment):'')
   ];
   const hasOwnObjectPayment=ownObjectRows.length>0||ownFixedPayment>0||ownBonusPayment>0;
   const ownObjectSection=hasOwnObjectPayment?`<section class="assigned-project-section"><div class="assigned-project-section-heading"><div><h3>My Object Payment</h3><p>Only the object and fixed/bonus payment entries assigned to your account.</p></div></div>${ownObjectRows.length?`<div class="assigned-project-object-total"><span>My Total Objects</span><strong>${ownObjectCount.toLocaleString('en-US')}</strong></div><div class="assigned-project-object-grid">${ownObjectRows.map(x=>`<article><div class="assigned-project-object-name">${esc(x.name)}</div><div><span>Object Count</span><strong>${x.count.toLocaleString('en-US')}</strong></div><div><span>Rate / Object</span><strong>${bd(x.rate)}</strong></div><div class="assigned-project-object-pay"><span>Total Payment</span><strong>${bd(x.total)}</strong></div></article>`).join('')}</div>`:''}<div class="assigned-project-object-footer">${ownObjectRows.length?`<div><span>My Object Payment Total</span><strong>${bd(ownObjectTotal)}</strong></div>`:''}${ownFixedPayment>0?`<div><span>Fixed Payment For Fixed Price Project</span><strong>${bd(ownFixedPayment)}</strong></div>`:''}${ownBonusPayment>0?`<div><span>Bonus Payment</span><strong>${bd(ownBonusPayment)}</strong></div>`:''}</div></section>`:`<section class="assigned-project-section"><div class="assigned-project-section-heading"><div><h3>My Object Payment</h3><p>No object, fixed or bonus payment entries have been recorded for your assignment.</p></div></div></section>`;
   const ownPaymentFields=[
    ownField('Assigned Amount',bd(assignedAmount)),
    ownField('Total Paid',bd(paidAmount)),
    ownField('Remaining Due',bd(dueAmount)),
    ownField('Distribution Method',ownAllocation?.distribution_mode||'')
   ];
   overlay.innerHTML=`<section class="modal assigned-project-details-modal member-assigned-project-details-modal" role="dialog" aria-modal="true" aria-labelledby="assigned-project-details-title">
    <header class="assigned-project-details-header"><div class="assigned-project-header-main"><span class="assigned-project-eyebrow">MY TASK BOARD · PRIVATE PROJECT VIEW</span><h2 id="assigned-project-details-title">${esc(record.project_name||'My Assigned Project')}</h2><div class="assigned-project-header-meta"><span>Member: <strong>${esc(ownName)}</strong></span><span>Member ID: <strong>${esc(ownMemberId)}</strong></span>${present(record.project_code)?`<span>Project Code: <strong>${esc(record.project_code)}</strong></span>`:''}</div></div><div class="assigned-project-header-actions">${status(ownDeliveryState)}<button type="button" class="btn ghost" data-view-close aria-label="Close">✕</button></div></header>
    <div class="assigned-project-highlight-grid member-own-payment-highlights">
     <div><span>My Assigned Amount</span><strong>${bd(assignedAmount)}</strong></div>
     <div><span>My Total Paid</span><strong>${bd(paidAmount)}</strong></div>
     <div><span>My Remaining Due</span><strong>${bd(dueAmount)}</strong></div>
    </div>
    ${group('Project Information','Basic information needed to identify and complete your assigned work.',ownProjectFields,'assigned-project-overview-section')}
    ${group('My Assignment & Delivery','Your assignment details, delivery status and deadline.',ownTimelineFields.concat(ownAssignmentFields))}
    ${ownObjectSection}
    ${group('My Payment Summary','Only the payment allocation and payment history totals linked to your Member ID.',ownPaymentFields,'assigned-project-financial-section')}
    ${present(record.project_link)?`<section class="assigned-project-section"><div class="assigned-project-section-heading"><div><h3>Project Work Link</h3><p>Open the project reference provided for your work.</p></div></div><div class="assigned-project-note"><a href="${esc(record.project_link)}" target="_blank" rel="noopener noreferrer">Open Project Link ↗</a></div></section>`:''}
    ${memberLinksHtml?`<section class="assigned-project-section"><div class="assigned-project-section-heading"><div><h3>Related Links</h3><p>Reference links available for this assignment.</p></div></div>${memberLinksHtml}</section>`:''}
    ${present(ownAssignment?.notes)?`<section class="assigned-project-section"><div class="assigned-project-section-heading"><div><h3>Assignment Instructions</h3><p>Notes attached to your assignment.</p></div></div><div class="assigned-project-note">${esc(ownAssignment.notes).replace(/\n/g,'<br>')}</div></section>`:''}
    ${!ownAssignment?'<div class="assigned-project-load-note">No assignment record was returned for your Member ID. Contact the administrator if you believe this is incorrect.</div>':''}
    ${relatedLoadMessage?`<div class="assigned-project-load-note">${esc(relatedLoadMessage)}</div>`:''}
    <footer class="assigned-project-details-footer"><button type="button" class="btn ghost" data-view-close>Close</button></footer>
   </section>`;
   document.body.appendChild(overlay);
   const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
   const onKey=e=>{if(e.key==='Escape')close();};
   overlay.querySelectorAll('[data-view-close]').forEach(b=>b.addEventListener('click',close));
   overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
   document.addEventListener('keydown',onKey);
   return;
  }

  const overviewFields=[
   field('Project ID','project_id'),field('Project Code','project_code'),field('G Code','g_code'),
   field('Project Status','status'),field('Project Type','project_type'),field('Category','category')
  ];
  const clientPlatformFields=[
   field('Platform','source_platform'),field('Client','client_name'),
   field('Platform Link','project_link'),
   (record.owner_member_id?`<div class="assigned-project-detail-field"><span>Project Owner</span><strong>${esc(displayMember(record.owner_member_id))}<small class="assigned-project-field-sub">${esc(record.owner_member_id)}</small></strong></div>`:'')
  ];
  const timelineFields=[
   field('Start Date','start_date'),field('End Date','end_date'),field('Payment Period','payment_timespan'),field('Created At','created_at')
  ];
  const pricingFields=[
   field('Project Price','price_usd'),field('Price After Commission','price_after_commission_usd'),field('Bonus','bonus_usd'),
   field('Bonus After Commission','bonus_after_commission_usd'),field('Commission','commission_percent'),
   field('Promotion Deduction','deduct_for_promote_percent'),field('Promotion Deduction · Price','promote_deduct_price_usd'),
   field('Promotion Deduction · Bonus','promote_deduct_bonus_usd'),field('USD to BDT Rate','usd_to_bdt_rate'),
   field('Converted Project Price (BDT)','price_bdt')
  ];
  const entitlementFields=[
   field('Payment Percentage','payment_percent'),field('Payment Entitlement','payment_should_bdt'),
   field('Bonus Percentage','bonus_percent'),field('Bonus Entitlement','bonus_should_bdt'),
   field('Main + Bonus Entitlement','main_bonus_should_bdt')
  ];
  const financialFields=[
   field('Total Project Value','total_get_project_bdt'),field('Team Payment Budget','team_payment_budget_bdt'),
   field('Manager Payment','manager_payment_bdt'),field('Margin','margin_bdt'),
   field('Total Worker Payment','total_payment_bdt'),field('Worker Payment %','worker_payment_percent'),
   field('Worker Percentage Payment','worker_percentage_payment_bdt'),field('Worker Payment Share','provide_percent'),
   field('My Income','my_income_bdt'),field('Payment Weather','payment_weather')
  ];
  const headerStatus=status(record.status||'—');
  overlay.innerHTML=`<section class="modal assigned-project-details-modal" role="dialog" aria-modal="true" aria-labelledby="assigned-project-details-title">
   <header class="assigned-project-details-header"><div class="assigned-project-header-main"><span class="assigned-project-eyebrow">TASK BOARD · PROJECT OVERVIEW</span><h2 id="assigned-project-details-title">${esc(record.project_name||'Assigned Project')}</h2><div class="assigned-project-header-meta"><span>Code: <strong>${esc(record.project_code||'—')}</strong></span>${record.project_id?`<span>Project ID: <strong>${esc(record.project_id)}</strong></span>`:''}</div></div><div class="assigned-project-header-actions">${headerStatus}<button type="button" class="btn ghost" data-view-close aria-label="Close">✕</button></div></header>
   <div class="assigned-project-highlight-grid">
    ${showNum(record.price_usd)?`<div><span>Project Price</span><strong>${usd(record.price_usd)}</strong></div>`:''}
    ${showNum(record.total_payment_bdt)?`<div><span>Worker Payment Pool</span><strong>${bd(record.total_payment_bdt)}</strong></div>`:''}
    ${showNum(record.my_income_bdt)?`<div><span>My Income</span><strong>${bd(record.my_income_bdt)}</strong></div>`:''}
   </div>
   ${group('Project Overview','Core project identification and workflow.',overviewFields,'assigned-project-overview-section')}
   ${group('Client & Platform','Where the project came from and who it is for.',clientPlatformFields)}
   ${group('Timeline','Project dates and payment period.',timelineFields)}
   ${group('Price, Commission & Promotion','Project value after commission and promotional deductions.',pricingFields)}
   ${group('Payment Entitlement','Expected payment portions based on the project agreement.',entitlementFields)}
   ${objectSection}
   ${group('Financial Summary','Worker payment and retained income.',financialFields,'assigned-project-financial-section')}
   ${teamHtml}
   ${relatedLinksHtml?`<section class="assigned-project-section"><div class="assigned-project-section-heading"><div><h3>Related Links</h3><p>Project references and working documents.</p></div></div>${relatedLinksHtml}</section>`:''}
   ${present(record.notes)?`<section class="assigned-project-section"><div class="assigned-project-section-heading"><div><h3>Project Notes</h3></div></div><div class="assigned-project-note">${esc(record.notes).replace(/\n/g,'<br>')}</div></section>`:''}
   ${relatedLoadMessage?`<div class="assigned-project-load-note">${esc(relatedLoadMessage)}</div>`:''}
   <footer class="assigned-project-details-footer"><button type="button" class="btn ghost" data-view-close>Close</button></footer>
  </section>`;
  document.body.appendChild(overlay);
  const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
  const onKey=e=>{if(e.key==='Escape')close();};
  overlay.querySelectorAll('[data-view-close]').forEach(b=>b.addEventListener('click',close));
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  document.addEventListener('keydown',onKey);
  return;
 }

 if(title==='Delivery Submission Details'){
  const submittedAt=record.submitted_at?formatDateTimeDisplay(record.submitted_at):'—';
  const reviewedAt=record.reviewed_at?formatDateTimeDisplay(record.reviewed_at):'—';
  const currentStatus=status(record.status||'Pending Review');
  const hasFile=Boolean(record.file_path);
  const hasLink=Boolean(record.external_url);
  const modalMarkup=`<section class="modal delivery-submission-view-modal" role="dialog" aria-modal="true" aria-labelledby="delivery-submission-view-title">
   <div class="delivery-submission-view-head">
    <div class="delivery-submission-view-icon">↗</div>
    <div class="delivery-submission-view-heading">
     <span>TEAM DELIVERY · SUBMISSION</span>
     <h2 id="delivery-submission-view-title">Submission Details</h2>
     <p>${esc(record.project_name||'Project')}</p>
    </div>
    <div class="delivery-submission-view-head-status">${currentStatus}</div>
    <button type="button" class="btn ghost" data-view-close aria-label="Close">✕</button>
   </div>
   <div class="delivery-submission-view-summary">
    <div><span>Submitted</span><strong>${esc(submittedAt)}</strong></div>
    <div><span>Member</span><strong>${esc(record.member_name||record.member_id||'—')}</strong></div>
    <div><span>Assignment ID</span><strong>${esc(record.assignment_id||'—')}</strong></div>
   </div>
   <div class="delivery-submission-view-section">
    <div class="delivery-submission-section-title"><span class="delivery-submission-step">01</span><div><h3>Submitted Work</h3><p>Files and external references provided by the member.</p></div></div>
    <div class="delivery-submission-assets">
     ${hasFile?`<div class="delivery-submission-asset"><div class="delivery-submission-asset-icon">▣</div><div class="delivery-submission-asset-meta"><strong>${esc(record.file_name||'Uploaded file')}</strong><small>Uploaded attachment</small></div><button type="button" class="btn ghost" data-download-delivery-file>Download</button></div>`:''}
     ${hasLink?`<a class="delivery-submission-asset delivery-submission-link" href="${esc(record.external_url)}" target="_blank" rel="noopener noreferrer"><div class="delivery-submission-asset-icon">↗</div><div class="delivery-submission-asset-meta"><strong>External Submission Link</strong><small>${esc(record.external_url)}</small></div><span class="delivery-submission-open">Open ↗</span></a>`:''}
     ${!hasFile&&!hasLink?'<div class="delivery-submission-empty">No file or external link was attached.</div>':''}
    </div>
    ${record.notes?`<div class="delivery-submission-notes"><span>Member Note</span><p>${esc(record.notes)}</p></div>`:''}
   </div>
   <div class="delivery-submission-view-section">
    <div class="delivery-submission-section-title"><span class="delivery-submission-step">02</span><div><h3>Review Information</h3><p>Administrator review result and feedback.</p></div></div>
    <div class="delivery-submission-review-grid">
     <div><span>Review Status</span><strong>${currentStatus}</strong></div>
     <div><span>Reviewed At</span><strong>${esc(reviewedAt)}</strong></div>
    </div>
    ${record.review_notes?`<div class="delivery-submission-feedback"><span>Administrator Feedback</span><p>${esc(record.review_notes)}</p></div>`:'<div class="delivery-submission-no-feedback">No review feedback was added.</div>'}
   </div>
   <div class="delivery-submission-view-footer"><button type="button" class="btn ghost" data-view-close>Close</button></div>
  </section>`;
  overlay.innerHTML=modalMarkup;
  document.body.appendChild(overlay);
  const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
  const onKey=e=>{if(e.key==='Escape')close();};
  overlay.querySelectorAll('[data-view-close]').forEach(b=>b.addEventListener('click',close));
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  document.addEventListener('keydown',onKey);
  overlay.querySelector('[data-download-delivery-file]')?.addEventListener('click',async e=>{
   const button=e.currentTarget,original=button.textContent;
   button.disabled=true;button.textContent='Preparing…';
   try{
    const {data,error}=await supabase.storage.from('team-deliveries').createSignedUrl(String(record.file_path),300);
    if(error)throw error;
    const link=document.createElement('a');link.href=data.signedUrl;link.target='_blank';link.rel='noopener';link.click();
   }catch(error){alert(error.message||'Could not prepare the download link.');}
   finally{button.disabled=false;button.textContent=original;}
  });
  return;
 }

 const fields=Object.entries(record).filter(([k])=>!['photo_link','auth_user_id','created_at','updated_at','id'].includes(k));
 overlay.innerHTML=`<div class="modal view-record-modal" role="dialog" aria-modal="true" style="width:min(900px,94vw);max-height:88vh;overflow:auto"><div class="modal-head"><h2>${esc(title||'View Details')}</h2><button type="button" class="btn ghost" data-view-close>✕</button></div><div class="view-record-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px">${fields.map(([k,v])=>`<div style="border:1px solid var(--line);border-radius:10px;padding:10px 12px;min-width:0"><div class="muted" style="font-size:11px;margin-bottom:6px">${esc(labelFor(k))}</div><div style="overflow-wrap:anywhere;line-height:1.5">${valueFor(k,v)}</div></div>`).join('')}</div><div class="modal-actions"><button type="button" class="btn primary" data-view-close>Close</button></div></div>`;
 document.body.appendChild(overlay);
 const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
 const onKey=e=>{if(e.key==='Escape')close();};
 overlay.querySelectorAll('[data-view-close]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 document.addEventListener('keydown',onKey);
}
function layout(){
 const [baseTitle,baseSub]=titles[page]||titles.dashboard;
 const isMember=profile?.role!=='admin';
 const title=isMember&&page==='dashboard'?'My Overview':baseTitle;
 const sub=isMember&&page==='dashboard'?'Your personal work and project overview.':baseSub;
 const memberNavKeys=['dashboard','tasks','deliveries','personal_notes'];
 const visibleNav=profile?.role==='admin'?nav:nav.filter(n=>memberNavKeys.includes(n[0])).map(n=>n[0]==='dashboard'?[n[0],'Overview',n[2],n[3]]:n);
 const workspaceNav=visibleNav.filter(n=>['dashboard','projects','tasks','assignments','deliveries'].includes(n[0]));
 const financeNav=visibleNav.filter(n=>['payments','members','member_projects','payment_credits','member_financials','personal_notes','receipts'].includes(n[0]));
 document.body.innerHTML=`<div class="shell"><aside class="sidebar" id="sidebar"><div class="brand" style="display:flex;align-items:center;justify-content:center;padding:8px 10px;margin:8px 10px 18px;min-height:68px;background:#c7d2fe;border-radius:10px"><img src="data:image/png;base64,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" alt="Rootlet Square IT" style="display:block;width:100%;max-width:205px;max-height:58px;height:auto;object-fit:contain;object-position:center"></div><div><div class="nav-label">WORKSPACE</div><nav class="nav">${workspaceNav.map(n=>`<a class="${page===n[0]?'active':''}" href="${n[3]}"><span class="ico">${n[2]}</span>${n[1]}</a>`).join('')}</nav></div>${financeNav.length?`<div><div class="nav-label">${profile?.role==='admin'?'FINANCE & ADMIN':'MY WORKSPACE'}</div><nav class="nav">${financeNav.map(n=>`<a class="${page===n[0]?'active':''}" href="${n[3]}"><span class="ico">${n[2]}</span>${n[1]}</a>`).join('')}</nav></div>`:''}<div class="side-bottom">Signed in as <b id="side-name">Loading…</b><br><span id="side-role">—</span></div></aside><main class="main"><header class="topbar"><div class="top-right"><button class="btn ghost mobile-menu" id="menu">☰</button><span class="crumb">Workspace / ${title}</span></div><div class="top-right"><span id="user-name" class="muted" style="font-size:12px">Loading…</span><div class="avatar" id="avatar">U</div><button class="btn ghost" id="logout">Sign out</button></div></header><section class="content"><div class="page-head"><div><h1>${title}</h1><p>${sub}</p></div>${page!=='dashboard'&&page!=='deliveries'&&page!=='tasks'&&page!=='member_projects'&&page!=='payment_credits'&&page!=='member_financials'&&page!=='personal_notes'&&page!=='payments'&&profile?.role==='admin'?'<button class="btn primary" id="add-record">＋ Add new</button>':''}</div><div id="page-content"><div class="card empty">Loading workspace…</div></div></section></main></div><div class="modal-backdrop" id="modal"><div class="modal"><div class="modal-head"><h2 id="modal-title">Add record</h2><button class="btn ghost" id="close-modal">✕</button></div><form id="record-form"><div id="form-fields" class="form-grid"></div><p id="form-message" class="form-message"></p><div class="modal-actions"><button type="button" class="btn ghost" id="cancel-modal">Cancel</button><button class="btn primary" type="submit">Save record</button></div></form></div></div>`;
 $('#menu').onclick=()=>$('#sidebar').classList.toggle('open');
 $('#logout').onclick=async()=>{await supabase.auth.signOut();location.href='index.html';};
 $('#close-modal').onclick=$('#cancel-modal').onclick=()=>$('#modal').classList.remove('open');
}
const configs={projects:{table:'projects',title:'Project',fields:[['project_name','Project name','text',true],['project_code','Project code'],['source_platform','Project From','select',true,['Fiverr','Upwork','Freelancer.com','PeoplePerHour','Out Of Marketplace']],['category','Category'],['client_name','Client'],['owner_member_id','Project owner','select',false,[]],['status','Status','select',true,['Planned','Ongoing','On Hold','Completed','Cancelled']],['start_date','Start date','date'],['end_date','End date','date'],['price_usd','Project price (USD)','number'],['price_bdt','Project value (BDT)','number'],['notes','Notes','textarea']]},members:{table:'members',title:'Team member',fields:[['member_id','Member ID','text',true],['full_name','Full name','text',true],['education','Educational Qualification'],['role','Role / occupation'],['district','District'],['phone','Phone'],['whatsapp_number','WhatsApp Number'],['email','Email','email'],['facebook_link','FB ID Link','url'],['bkash_number','bKash number'],['nagad_number','Nagad number'],['upay_number','Upay Number'],['nid_birth_certificate_number','NID / Birth Certificate Number'],['work_timeframe','Work Timeframe'],['available_hours','Available hours per day','number'],['document_link','Document Link','url'],['join_date','Join Date','date'],['status','Member status','select',true,['Active','Inactive','On Leave']],['notes','Notes','textarea']]},tasks:{table:'tasks',title:'Task',fields:[['project_id','Project ID','text',true],['title','Task / deliverable','text',true],['owner_member_id','Owner member ID'],['priority','Priority','select',true,['Critical','High','Normal','Low']],['status','Status','select',true,['Not Started','In Progress','Blocked','Review','Done']],['start_date','Start date','date'],['due_date','Due date','date'],['estimated_hours','Estimated hours','number'],['progress','Progress %','number'],['blocker','Blocker / dependency','textarea']]},assignments:{table:'assignments',title:'Project team member',fields:[['project_id','Project','select',true,[]],['member_id','Team member','select',true,[]],['assigned_date','Assigned date','date'],['delivery_deadline_at','Delivery deadline (date & time)','datetime-local'],['status','Assignment status','select',true,['Assigned','In Progress','Submitted','Approved','Rejected']],['delivery_status','Individual delivery','select',true,['Pending','Delivered','Approved','Rejected']],['notes','Assignment notes','textarea']]},work_logs:{table:'work_logs',title:'Work entry',fields:[['assignment_id','Assignment ID'],['project_id','Project ID'],['member_id','Member ID','text',true],['work_date','Work date','date',true],['category','Work category'],['description','Task / description','textarea',true],['quantity','Quantity','number'],['unit','Unit'],['quality_score','Quality score (1–5)','number'],['approval_status','Approval status','select',true,['Pending','Approved','Rejected']],['rate_bdt','Rate (BDT)','number'],['calculated_pay','Calculated pay (BDT)','number']]},payments:{table:'payments',title:'Payment',fields:[['member_id','Member ID','text',true],['project_id','Project ID'],['payment_date','Payment date','date',true],['payment_type','Payment type','select',true,['Task Payment','Monthly Salary','Bonus','Manager']],['amount','Amount','number',true],['currency','Currency','select',true,['BDT','USD']],['method','Payment method','select',true,['Bank Transfer','bKash','Nagad','Cash']],['transaction_reference','Transaction reference'],['status','Payment status','select',true,['Pending','Paid','Partially Paid','Cancelled']],['notes','Notes','textarea']]},clients:{table:'clients',title:'Client',fields:[['client_name','Client / company name','text',true],['contact_person','Contact person'],['email','Email','email'],['phone','Phone'],['country','Country'],['platform','Platform'],['website','Website','url'],['billing_currency','Billing currency','select',true,['USD','BDT','EUR','GBP']],['payment_terms','Payment terms'],['status','Client status','select',true,['Active','Inactive','Lead']],['notes','Notes','textarea']]}};
const columns={projects:['project_name','project_code','source_platform','status','price_usd'],members:['member_id','full_name','role','phone','email','status'],tasks:['title','project_id','owner_member_id','priority','status','due_date','progress'],assignments:['project_id','member_id','assigned_date','due_date','agreed_payment','status'],work_logs:['work_date','member_id','project_id','description','quantity','approval_status','calculated_pay'],payments:['payment_date','member_id','project_id','payment_type','amount','method','status'],clients:['client_name','contact_person','email','platform','status']};
const labels={project_name:'Project',project_code:'Code',source_platform:'Platform',status:'Status',price_usd:'Price (USD)',member_id:'Member ID',full_name:'Name',education:'Educational Qualification',role:'Role / Occupation',phone:'Phone',whatsapp_number:'WhatsApp Number',email:'Email',facebook_link:'FB ID Link',bkash_number:'bKash Number',nagad_number:'Nagad Number',upay_number:'Upay Number',nid_birth_certificate_number:'NID / Birth Certificate Number',work_timeframe:'Work Timeframe',available_hours:'Available Hours per Day',document_link:'Document Link',join_date:'Join Date',notes:'Notes',photo_link:'Image',title:'Task',project_id:'Project ID',owner_member_id:'Owner',priority:'Priority',due_date:'Due date',progress:'Progress',assigned_date:'Assigned',agreed_payment:'Agreed pay',work_date:'Date',description:'Description',quantity:'Qty',approval_status:'Approval',calculated_pay:'Pay (BDT)',payment_date:'Date',payment_type:'Type',amount:'Amount',method:'Method',client_name:'Client',contact_person:'Contact',platform:'Platform'};
async function query(table){let q=supabase.from(table).select('*').order('created_at',{ascending:false}).limit(table==='payments'?10000:300);if(profile.role!=='admin'){if(table==='members')q=q.eq('auth_user_id',session.user.id);else if(table==='tasks')q=q.eq('owner_member_id',profile.member_id);else if(['assignments','work_logs','payments'].includes(table))q=q.eq('member_id',profile.member_id);else if(table==='projects'){}else q=q.limit(0);}const {data,error}=await q;if(error)throw error;return data||[];}
function recordKey(table){return ({projects:'id',members:'member_id',tasks:'task_id',assignments:'assignment_id',work_logs:'work_entry_id',payments:'payment_id',clients:'client_id'})[table];}
function deleteCell(table,row){const key=recordKey(table),value=row?.[key],view=`<button class="btn ghost" data-view-record="${esc(table)}" data-view-id="${esc(value??'')}" data-view-key="${esc(key)}">View</button>`;if(profile?.role!=='admin')return `<td>${view}</td>`;return `<td>${view} <button class="btn ghost" data-edit-record="${esc(table)}" data-edit-id="${esc(value??'')}">Edit</button> <button class="btn danger" data-delete-record="${esc(table)}" data-delete-id="${esc(value??'')}" data-delete-key="${esc(key)}">Delete</button></td>`;}
function renderTable(rows,keys,table=page){if(!rows.length)return '<div class="empty">No records yet. Use Add new to create your first record.</div>';return `<div class="table-wrap"><table><thead><tr>${keys.map(k=>`<th>${labels[k]||k.replaceAll('_',' ')}</th>`).join('')}<th>Action</th></tr></thead><tbody>${rows.map(r=>`<tr>${keys.map(k=>`<td>${k==='status'||k==='approval_status'?status(r[k]):esc(formatFieldValue(k,r[k]??'—'))}</td>`).join('')}${deleteCell(table,r)}</tr>`).join('')}</tbody></table></div>`;}
async function dashboard(){
 const tables=['projects','members','tasks','payments'];
 const results=await Promise.all(tables.map(query));
 const [allProjects,m,t,pay]=results;
 const isCancelledProject=x=>['cancelled','canceled'].includes(String(x?.status||'').trim().toLowerCase());
 const p=allProjects.filter(x=>!isCancelledProject(x));
 const cancelledProjectRefs=new Set(allProjects.filter(isCancelledProject).flatMap(x=>[x.project_id,x.project_code,x.id]).filter(v=>v!==null&&v!==undefined).map(String));
 const dashboardPayments=pay.filter(x=>!x.project_id||!cancelledProjectRefs.has(String(x.project_id)));
 const active=p.filter(x=>String(x.status||'').toLowerCase()==='ongoing').length;
 const pending=dashboardPayments.filter(x=>x.status!=='Paid').reduce((s,x)=>s+Number(x.amount||0),0);
 const total=dashboardPayments.filter(x=>x.status==='Paid').reduce((s,x)=>s+Number(x.amount||0),0);
 let cancellationMembers=[],cancellationTransactions=[];
 const {data:cm,error:cmError}=await supabase.from('project_cancellation_members').select('*').order('created_at',{ascending:false}).limit(profile.role==='admin'?3000:500);
 if(cmError)throw cmError;
 cancellationMembers=cm||[];
 if(profile.role!=='admin')cancellationMembers=cancellationMembers.filter(x=>String(x.member_id)===String(profile.member_id));
 const cancellationMemberIds=cancellationMembers.map(x=>x.cancellation_member_id).filter(Boolean);
 if(cancellationMemberIds.length){
  const {data:ct,error:ctError}=await supabase.from('project_cancellation_transactions').select('*').in('cancellation_member_id',cancellationMemberIds);
  if(ctError)throw ctError;
  cancellationTransactions=ct||[];
 }
 const cancellationRows=cancellationMembers.map(row=>{
  const tx=cancellationTransactions.filter(x=>String(x.cancellation_member_id)===String(row.cancellation_member_id));
  const cash=tx.filter(x=>x.transaction_type==='Cash Recovered').reduce((n,x)=>n+Number(x.amount||0),0);
  const offset=tx.filter(x=>x.transaction_type==='Future Payment Offset').reduce((n,x)=>n+Number(x.amount||0),0);
  const waived=tx.filter(x=>x.transaction_type==='Waived').reduce((n,x)=>n+Number(x.amount||0),0);
  const due=Math.max(0,Number((Number(row.recoverable_amount||0)-cash-offset-waived).toFixed(2)));
  const project=allProjects.find(x=>String(x.project_id)===String(row.project_id));
  const member=m.find(x=>String(x.member_id)===String(row.member_id));
  return {...row,cash,offset,waived,due,projectName:project?.project_name||row.project_id,memberName:member?.full_name||row.member_id};
 });
 const recoveryDue=cancellationRows.reduce((n,x)=>n+x.due,0);
 const cancellationHtml=cancellationRows.length?`<div class="card" style="margin-top:14px"><div class="card-head"><h3>${profile.role==='admin'?'Cancelled Project Reconciliation':'My Cancelled Project Adjustments'}</h3><span>${cancellationRows.length} member records</span></div><div class="table-wrap"><table><thead><tr>${profile.role==='admin'?'<th>Member</th>':''}<th>Project</th><th>Paid Before Cancellation</th><th>Recovery Target</th><th>Cash Recovered</th><th>Future Offset</th><th>Waived</th><th>Recovery Due</th></tr></thead><tbody>${cancellationRows.map(x=>`<tr>${profile.role==='admin'?`<td>${esc(x.memberName)}</td>`:''}<td>${esc(x.projectName)}</td><td>${money(x.paid_amount)}</td><td>${money(x.recoverable_amount)}</td><td>${money(x.cash)}</td><td>${money(x.offset)}</td><td>${money(x.waived)}</td><td><strong class="${x.due>0?'text-danger':'text-success'}">${money(x.due)}</strong></td></tr>`).join('')}</tbody></table></div><p class="muted" style="font-size:11px;margin:10px 0 0">Historical payments are never deleted. Recovery, actual future-payment offsets and waivers are recorded separately.</p></div>`:'';
 $('#page-content').innerHTML=`<div class="grid kpis"><div class="card"><div class="kpi-label">ACTIVE / NON-CANCELLED PROJECTS</div><div class="kpi-value">${p.length}</div><div class="kpi-foot">Cancelled projects are excluded from dashboard totals</div></div><div class="card"><div class="kpi-label">ACTIVE PROJECTS</div><div class="kpi-value">${active}</div><div class="kpi-foot">Currently ongoing</div></div><div class="card"><div class="kpi-label">TEAM MEMBERS</div><div class="kpi-value">${m.length}</div><div class="kpi-foot">Visible to your account</div></div><div class="card"><div class="kpi-label">OPEN TASKS</div><div class="kpi-value">${t.filter(x=>!['Done','Completed','Cancelled'].includes(x.status)).length}</div><div class="kpi-foot">Not yet completed</div></div><div class="card"><div class="kpi-label">CANCELLATION RECOVERY DUE</div><div class="kpi-value">${money(recoveryDue)}</div><div class="kpi-foot">Separate reconciliation balance</div></div></div>${cancellationHtml}<div class="grid two-col" style="margin-top:14px"><div class="card"><div class="card-head"><h3>Recent projects</h3><a href="projects.html">View all →</a></div>${renderTable(p.slice(0,7),['project_name','project_code','source_platform','status'])}</div><div class="card"><div class="card-head"><h3>Payment snapshot</h3><span>BDT</span></div><div class="kpi-label">Paid payments</div><div class="kpi-value">${money(total)}</div><div class="kpi-foot">Payments linked to cancelled projects are excluded; see Payment Credits for carried-forward balances</div><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><div class="kpi-label">Outstanding / pending</div><div class="kpi-value">${money(pending)}</div><div class="kpi-foot">Not marked as paid</div></div></div>`;
 document.querySelectorAll('[data-view-record]').forEach(b=>{b.onclick=()=>{const row=p.find(r=>String(r.id)===String(b.dataset.viewId));if(row)openRecordView('Project Details',row);};});
}
async function deleteRecord(table,key,value,rowOverride=null,refreshAfterDelete=null){
 if(profile.role!=='admin')return alert('Only Admin can delete records.');
 if(!value)return alert('This record has no usable primary key. Refresh the page and try again.');
 const row=rowOverride||(window.__rows||[]).find(r=>String(r[key])===String(value));
 const name=row?.project_name||row?.full_name||row?.title||row?.client_name||row?.assignment_id||row?.member_id||value;
 if(!confirm(table==='projects'?'PERMANENTLY DELETE this Project and ALL linked records (assignments, deliveries, tasks, work logs, payments and cancellation audits) from every page? This cannot be undone.':'Are you sure you want to delete this item?'))return;
 try{
   if(table==='projects'){
     // One atomic, privileged database operation removes the project and every
     // known dependent record. This avoids client-side RLS failures/partial deletes.
     const projectRef=String(row?.project_id||row?.project_code||row?.id||value||'').trim();
     if(!projectRef)throw new Error('Project reference could not be resolved. Refresh and try again.');
     const {data:deleteResult,error:deleteError}=await supabase.rpc('delete_project_completely',{
       p_project_ref:projectRef
     });
     if(deleteError)throw new Error(`Project deletion failed: ${deleteError.message}. Run sql/delete-project-completely.sql in Supabase SQL Editor, then try again.`);
     if(!deleteResult||deleteResult.deleted!==true)throw new Error('The database did not confirm project deletion. No success was reported.');
   }else if(table==='assignments'){
     const {error:subErr}=await supabase.from('delivery_submissions').delete().eq('assignment_id',value);if(subErr)throw subErr;
   }
   const {error}=await supabase.from(table).delete().eq(key,value);if(error)throw error;
   if(typeof refreshAfterDelete==='function')await refreshAfterDelete();else if(table==='projects')await advancedProjects();else await records();
 }catch(err){alert(err.message||String(err));}
}

const advProjectFields = [
 ['project_name','Project Name','text',true],['project_code','Project Code','text'],['g_code','G Code','text'],
 ['project_type','Project Type','select',['One-time','Ongoing']],['status','Project Status','select',['Planned','Ongoing','On Hold','Completed','Cancelled']],['source_platform','Project From','select',['Fiverr','Upwork','Freelancer.com','PeoplePerHour','Out Of Marketplace']],['category','Category','text'],
 ['project_link','Platform Link','url'],['related_links','Related Links','textarea'],['commission_percent','Commission %','number'],
 ['deduct_for_promote_percent','% Deduct For Promote','number'],['price_usd','Project Price in USD','number'],['price_after_commission_usd','Project Price in USD (Without Commission)','number','computed'],
 ['bonus_usd','Bonus in USD','number'],['bonus_after_commission_usd','Bonus in USD (Without Commission)','number','computed'],
 ['promote_deduct_price_usd','Deduct For Promote in price','number','computed'],['promote_deduct_bonus_usd','Deduct For Promote in bonus','number','computed'],
 ['usd_to_bdt_rate','USD to BDT Rate','number'],['total_get_project_bdt','Total Get In Project (BDT)','number','computed'],
 ['payment_percent','% Payment','number'],['payment_should_bdt','Payment Should (BDT)','number','computed'],
 ['bonus_percent','% Bonus','number'],['bonus_should_bdt','Bonus Should (BDT)','number','computed'],['main_bonus_should_bdt','Main + Bonus Should (BDT)','number','computed'],
 ['type_i_count','Type I Number of objects','number'],['type_i_rate_bdt','Payment For Per Type I Number of objects','number'],['type_i_total_bdt','Total Payment for Type I Number of objects','number','computed'],
 ['type_ii_count','Type II Number of objects','number'],['type_ii_rate_bdt','Payment For Per Type II Number of objects','number'],['type_ii_total_bdt','Total Payment for Type II Number of objects','number','computed'],
 ['type_iii_count','Type III Number of objects','number'],['type_iii_rate_bdt','Payment For Per Type III Number of objects','number'],['type_iii_total_bdt','Total Payment for Type III Number of objects','number','computed'],
 ['type_iv_count','Type IV Number of objects','number'],['type_iv_rate_bdt','Payment For Per Type IV Number of objects','number'],['type_iv_total_bdt','Total Payment for Type IV Number of objects','number','computed'],
 ['type_v_count','Type V Number of objects','number'],['type_v_rate_bdt','Payment For Per Type V Number of objects','number'],['type_v_total_bdt','Total Payment for Type V Number of objects','number','computed'],
 ['total_objects','Total Number of objects','number'],['fixed_payment_bdt','Fixed Payment For Fixed Price Project','number'],['bonus_payment_bdt','Bonus Payment','number'],
 ['total_payment_bdt','Total Payment (BDT)','number','computed'],['provide_percent','% Provide','number','computed'],['my_income_bdt','My Income (BDT)','number','computed'],
 ['start_date','Project Start Date','date'],['end_date','Project End Date','date'],['fund_clearance_date','Fund Clearance Date','date'],['payment_timespan','Project Timespan Of Payment','text']
];
const advNum=(fd,k)=>Number(fd.get(k)||0);
function calcAdvProject(fd){
 const v=k=>advNum(fd,k), commission=v('commission_percent')/100, promo=v('deduct_for_promote_percent')/100, fx=v('usd_to_bdt_rate');
 const netPrice=v('price_usd')*(1-commission), netBonus=v('bonus_usd')*(1-commission);
 // Promotion deduction for project price uses the original gross price before commission.
 const deductPrice=v('price_usd')*promo, deductBonus=v('bonus_usd')*promo;
 const finalPrice=netPrice-deductPrice, finalBonus=netBonus-deductBonus;
 const payment=finalPrice*fx*v('payment_percent')/100, bonus=finalBonus*fx*v('bonus_percent')/100;
 const types=['i','ii','iii','iv','v'], totals=types.map(t=>v(`type_${t}_count`)*v(`type_${t}_rate_bdt`));
 const objectPay=totals.reduce((a,b)=>a+b,0);
 const totalGet=(finalPrice+finalBonus)*fx, totalPay=objectPay+v('fixed_payment_bdt')+v('bonus_payment_bdt');
 return {price_after_commission_usd:netPrice,bonus_after_commission_usd:netBonus,promote_deduct_price_usd:deductPrice,promote_deduct_bonus_usd:deductBonus,
 total_get_project_bdt:totalGet,payment_should_bdt:payment,bonus_should_bdt:bonus,main_bonus_should_bdt:payment+bonus,
 type_i_total_bdt:totals[0],type_ii_total_bdt:totals[1],type_iii_total_bdt:totals[2],type_iv_total_bdt:totals[3],type_v_total_bdt:totals[4],
 total_payment_bdt:totalPay,provide_percent:totalGet?totalPay/totalGet*100:0,my_income_bdt:totalGet-totalPay};
}
function advMoney(n){return new Intl.NumberFormat('en-BD',{style:'currency',currency:'BDT',maximumFractionDigits:2}).format(Number(n||0));}
function advDateDisplay(value){if(!value)return '';const m=String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);return m?`${m[3]}/${m[2]}/${m[1]}`:String(value);}
function advDateISO(value){if(!value)return null;const m=String(value).trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!m)return null;const d=Number(m[1]),mo=Number(m[2]),y=Number(m[3]),dt=new Date(Date.UTC(y,mo-1,d));if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)return null;return `${m[3]}-${m[2]}-${m[1]}`;}
function advDateMask(input){input.addEventListener('input',()=>{let v=input.value.replace(/\D/g,'').slice(0,8);if(v.length>4)v=v.slice(0,2)+'/'+v.slice(2,4)+'/'+v.slice(4);else if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);input.value=v;});}
async function advancedProjects(){
 if(profile.role!=='admin'){location.href='dashboard.html';return;}
 const [pr,mr,ar,wr,fr]=await Promise.all([supabase.from('projects').select('*').order('created_at',{ascending:false}).limit(1000),supabase.from('members').select('member_id,full_name,status,phone,role').order('full_name'),supabase.from('assignments').select('*').limit(3000),supabase.from('project_worker_payments').select('*').limit(3000),supabase.from('project_fund_withdrawals').select('*').order('withdrawal_date',{ascending:false}).limit(5000)]);
 const err=pr.error||mr.error||ar.error||wr.error||fr.error;if(err)throw new Error(`${err.message||err}. Run sql/project-fund-clearance-withdrawal.sql in Supabase SQL Editor, then reload Projects.`);
 const projects=pr.data||[],members=mr.data||[],assignments=ar.data||[],workerPays=wr.data||[],withdrawalRows=fr.data||[];window.__rows=projects;
 const projectKey=p=>p.project_id||p.project_code||p.id, memberName=id=>{const m=members.find(x=>String(x.member_id)===String(id));return m?memberDisplayLabel(m):id||'—';};
 const isTemporaryPlaceholder=m=>String(m?.full_name||'').trim().toLowerCase()==='temporary member';
 const isTemporaryWorker=m=>String(m?.role||'').trim().toLowerCase()==='temporary member'||String(m?.full_name||'').trim().toLowerCase().startsWith('temporary member (');
 const memberDisplayLabel=m=>{
  if(!isTemporaryWorker(m))return String(m?.full_name||m?.member_id||'Unknown member');
  if(isTemporaryPlaceholder(m))return 'Temporary Member';
  const fullName=String(m?.full_name||'').trim();
  const wrapped=fullName.match(/^Temporary Member\s*\((.*?)\)\s*$/i);
  const name=wrapped?wrapped[1].trim():fullName.replace(/^Temporary Member\s*/i,'').trim();
  const phone=String(m?.phone||'').trim();
  return `Temporary Member (${name||'Unnamed'}${phone?`-${phone}`:''})`;
 };
 const projectRefs=p=>[p.project_id,p.project_code,p.id].filter(v=>v!==null&&v!==undefined&&String(v)!=='').map(String);
 const projectAllocations=p=>{const refs=projectRefs(p);return workerPays.filter(w=>refs.includes(String(w.project_id)));};
 const projectAssignments=p=>{const refs=projectRefs(p);return assignments.filter(a=>refs.includes(String(a.project_id)));};
 const projectWithdrawals=p=>withdrawalRows.filter(w=>String(w.project_uuid)===String(p.id));
 const withdrawnTotal=p=>Number(projectWithdrawals(p).reduce((sum,w)=>sum+Number(w.amount||0),0).toFixed(2));
 const remainingFund=p=>Math.max(0,Number((Number(p.total_get_project_bdt||0)-withdrawnTotal(p)).toFixed(2)));
 const localToday=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
 const fundStatus=p=>!p.fund_clearance_date?'Not Scheduled':String(p.fund_clearance_date).slice(0,10)<localToday()?'Fund Cleared':'Pending';
 const withdrawalStatus=p=>{const total=Number(p.total_get_project_bdt||0),done=withdrawnTotal(p);if(total>0&&done>=total-0.005)return 'Fully Withdrawn';if(done>0.005)return 'Partially Withdrawn';return p.withdrawal_status||'Not Withdrawn';};
 const projectPaymentWeather=p=>{
  if(['cancelled','canceled'].includes(String(p.status||'').trim().toLowerCase()))return 'Cancelled';
  const allocations=projectAllocations(p),assignedRows=projectAssignments(p);
  const memberIds=[...new Set([...assignedRows.map(a=>a.member_id),...allocations.map(w=>w.member_id)].filter(Boolean).map(String))];
  if(!memberIds.length)return 'Unpaid';
  // Aggregate all allocation rows per member. A zero-value/unassigned row must
  // never be treated as a completed payment merely because 0 paid >= 0 assigned.
  const byMember=new Map();
  allocations.forEach(w=>{
   const id=String(w.member_id||'');if(!id)return;
   const current=byMember.get(id)||{assigned:0,paid:0};
   current.assigned+=Number(w.assigned_amount||0);
   current.paid+=Number(w.paid_amount||0);
   byMember.set(id,current);
  });
  const hasAnyPayment=[...byMember.values()].some(v=>v.paid>0.005);
  const everyoneFullyAssignedAndPaid=memberIds.every(id=>{
   const row=byMember.get(id);
   return !!row&&row.assigned>0.005&&row.paid+0.005>=row.assigned;
  });
  if(everyoneFullyAssignedAndPaid)return 'Paid';
  if(hasAnyPayment)return 'Partial Paid';
  return 'Unpaid';
 };
 const paymentWeatherPriority={'Partial Paid':0,'Unpaid':1,'Paid':2};
  const dateYear=value=>{const raw=String(value||'').trim();if(raw.includes('/')){const p=raw.split('/');if(p.length===3&&p[2].length===4)return Number(p[2]);}const y=Number(raw.slice(0,4));return Number.isFinite(y)&&y>=1900&&y<=9999?y:new Date().getFullYear();};
  const projectYear=p=>{const m=String(p.project_id||'').match(/^(\d{4})-\d+$/);return m?Number(m[1]):dateYear(p.start_date||p.created_at);};
  const projectTime=p=>{const c=Date.parse(p.created_at||'');if(Number.isFinite(c))return c;const raw=String(p.start_date||'');if(raw.includes('/')){const [d,m,y]=raw.split('/').map(Number);return new Date(y,m-1,d).getTime()||0;}return Date.parse(raw)||0;};
  const serialLabels=new Map();
  const projectsByYear=new Map();
  projects.forEach(p=>{const y=projectYear(p);if(!projectsByYear.has(y))projectsByYear.set(y,[]);projectsByYear.get(y).push(p);});
  for(const [year,items] of projectsByYear){
    const used=new Set();
    items.forEach(p=>{const m=String(p.project_id||'').match(new RegExp('^'+year+'-(\\d+)$'));if(m){const n=Number(m[1]);used.add(n);serialLabels.set(String(p.id),`${year}-${String(n).padStart(2,'0')}`);}});
    const remaining=items.filter(p=>!serialLabels.has(String(p.id))).sort((a,b)=>projectTime(a)-projectTime(b)||String(a.id).localeCompare(String(b.id)));
    let next=1;
    remaining.forEach(p=>{while(used.has(next))next++;serialLabels.set(String(p.id),`${year}-${String(next).padStart(2,'0')}`);used.add(next++);});
  }
  const serialForYear=(year,excludeId=null)=>{const rows=projects.filter(p=>excludeId===null||String(p.id)!==String(excludeId));const persisted=rows.map(p=>String(p.project_id||'').match(new RegExp('^'+year+'-(\\d+)$'))).filter(Boolean).reduce((n,m)=>Math.max(n,Number(m[1])||0),0);const shown=rows.map(p=>serialLabels.get(String(p.id))).filter(v=>v&&v.startsWith(`${year}-`)).reduce((n,v)=>Math.max(n,Number(v.split('-')[1])||0),0);return `${year}-${String(Math.max(persisted,shown)+1).padStart(2,'0')}`;};
const projectStatusPriority={'Planned':0,'On Hold':1,'Ongoing':2,'Completed':3,'Cancelled':4};
  const renderRows=list=>{
   const ordered=[...list].sort((a,b)=>{
    const wa=paymentWeatherPriority[projectPaymentWeather(a)]??99;
    const wb=paymentWeatherPriority[projectPaymentWeather(b)]??99;
    if(wa!==wb)return wa-wb;
    const sa=projectStatusPriority[String(a.status||'').trim()]??99;
    const sb=projectStatusPriority[String(b.status||'').trim()]??99;
    if(sa!==sb)return sa-sb;
    const da=Date.parse(a.created_at||a.updated_at||a.start_date||'')||0;
    const db=Date.parse(b.created_at||b.updated_at||b.start_date||'')||0;
    return db-da;
   });
    const scrollCell=(content,title='')=>`<td><div class="adv-cell-scroll" title="${esc(title)}">${content}</div></td>`;
    return ordered.length?`<div class="table-wrap adv-project-table-wrap"><table class="adv-project-register-table"><thead><tr><th>S/N</th><th>Project Name</th><th>Project Code</th><th>G Code</th><th>Project Status</th><th>Payment Weather</th><th>Fund Clearance</th><th>Fund Status</th><th>Withdrawal Status</th><th>Withdrawn / Remaining</th><th>Type</th><th>USD Price</th><th>Net Get (BDT)</th><th>Worker Cost</th><th>My Income</th><th>Assigned Workers</th><th>Worker IDs</th><th>Action</th></tr></thead><tbody>${ordered.map((p,index)=>{const key=projectKey(p),aa=projectAssignments(p),allocationRows=projectAllocations(p),assignedMemberIds=[...new Set([...aa.map(a=>a.member_id),...allocationRows.map(w=>w.member_id)].filter(Boolean).map(String))],weather=projectPaymentWeather(p),serial=serialLabels.get(String(p.id))||`${projectYear(p)}-01`,projectName=String(p.project_name||''),projectCode=String(p.project_code||key||''),workerNames=assignedMemberIds.map(memberName).join(', ')||'—',workerIds=assignedMemberIds.join(', ')||'—';return `<tr><td>${esc(serial)}</td>${scrollCell(esc(projectName),projectName)}${scrollCell(esc(projectCode),projectCode)}${scrollCell(esc(p.g_code||'—'),String(p.g_code||'—'))}${scrollCell(status(p.status||'—'),String(p.status||'—'))}${scrollCell(status(weather),weather)}${scrollCell(esc(p.fund_clearance_date?advDateDisplay(p.fund_clearance_date):'—'),p.fund_clearance_date||'—')}${scrollCell(status(fundStatus(p)),fundStatus(p))}${scrollCell(status(withdrawalStatus(p)),withdrawalStatus(p))}${scrollCell(`<strong>${advMoney(withdrawnTotal(p))}</strong><small style="display:block;color:#64748b">Remaining ${advMoney(remainingFund(p))}</small>`,`${withdrawnTotal(p)} / ${remainingFund(p)}`)}${scrollCell(esc(p.project_type||'—'),String(p.project_type||'—'))}${scrollCell(esc(p.price_usd||0),String(p.price_usd||0))}${scrollCell(advMoney(String(p.status||'').toLowerCase()==='cancelled'?0:p.total_get_project_bdt),String(p.status||'').toLowerCase()==='cancelled'?0:(p.total_get_project_bdt||0))}${scrollCell(advMoney(String(p.status||'').toLowerCase()==='cancelled'?0:p.total_payment_bdt),String(p.status||'').toLowerCase()==='cancelled'?0:(p.total_payment_bdt||0))}${scrollCell(advMoney(String(p.status||'').toLowerCase()==='cancelled'?0:p.my_income_bdt),String(p.status||'').toLowerCase()==='cancelled'?0:(p.my_income_bdt||0))}${scrollCell(esc(workerNames),workerNames)}${scrollCell(esc(workerIds),workerIds)}${`<td><div class="adv-project-action-menu-wrap"><button type="button" class="btn ghost adv-project-actions-trigger" data-project-actions-trigger="adv-project-actions-${esc(p.id)}" aria-label="Open project actions" title="More actions"><span aria-hidden="true">⋯</span></button><div id="adv-project-actions-${esc(p.id)}" popover="manual" class="adv-project-actions-popover"><button type="button" class="adv-project-menu-item" data-adv-view="${esc(p.id)}"><span>◉</span> View</button><button type="button" class="adv-project-menu-item" data-adv-edit="${esc(p.id)}"><span>✎</span> Edit</button><button type="button" class="adv-project-menu-item" data-fund-manage="${esc(p.id)}"><span>⇄</span> Fund &amp; Withdrawal</button>${String(p.status||'').toLowerCase()==='cancelled'?`<button type="button" class="adv-project-menu-item warning" data-adv-cancellation-view="${esc(p.id)}"><span>ⓘ</span> Cancellation Details</button>`:`<button type="button" class="adv-project-menu-item warning" data-adv-cancel="${esc(p.id)}"><span>⊘</span> Cancel Project</button>`}<div class="adv-project-menu-divider"></div><button type="button" class="adv-project-menu-item danger" data-adv-delete="${esc(p.id)}"><span>⌫</span> Delete</button></div></div></td>`}</tr>`}).join('')}</tbody></table></div>`:'<div class="empty">No projects yet. Select Add new to create the first advanced project.</div>';
  };
 const activeFinancialProjects=projects.filter(p=>!['cancelled','canceled'].includes(String(p.status||'').trim().toLowerCase()));
 let projectPageSize=10;let projectSearchQuery='';let projectCurrentPage=1;
 const renderProjectPage=()=>{
  const filtered=projects.filter(p=>!projectSearchQuery||Object.values(p).some(v=>String(v??'').toLowerCase().includes(projectSearchQuery)));
  const pages=Math.max(1,Math.ceil(filtered.length/projectPageSize));
  projectCurrentPage=Math.min(projectCurrentPage,pages);
  $('#adv-project-table').innerHTML=renderRows(filtered.slice((projectCurrentPage-1)*projectPageSize,projectCurrentPage*projectPageSize));
  $('#adv-project-count').textContent=`${filtered.length} projects`;
  $('#adv-project-page-info').textContent=`Showing ${filtered.length?((projectCurrentPage-1)*projectPageSize+1):0}–${Math.min(projectCurrentPage*projectPageSize,filtered.length)} of ${filtered.length} projects · Page ${projectCurrentPage} of ${pages}`;
  $('#adv-project-prev').disabled=projectCurrentPage<=1;
  $('#adv-project-next').disabled=projectCurrentPage>=pages;
  bindProjectActions();
 };
 $('#page-content').innerHTML=`<div class="grid kpis"><div class="card"><div class="kpi-label">ACTIVE PROJECTS</div><div class="kpi-value">${activeFinancialProjects.length}</div></div><div class="card"><div class="kpi-label">ACTIVE PROJECT VALUE</div><div class="kpi-value">${advMoney(activeFinancialProjects.reduce((s,p)=>s+Number(p.total_get_project_bdt||0),0))}</div></div><div class="card"><div class="kpi-label">ACTIVE WORKER PAYMENT POOL</div><div class="kpi-value">${advMoney(activeFinancialProjects.reduce((s,p)=>s+Number(p.total_payment_bdt||0),0))}</div></div><div class="card"><div class="kpi-label">ACTIVE MY INCOME</div><div class="kpi-value">${advMoney(activeFinancialProjects.reduce((s,p)=>s+Number(p.my_income_bdt||0),0))}</div></div></div><div class="card"><div class="card-head"><h3>Advanced Project & Financial Register</h3><span id="adv-project-count">${projects.length} projects</span></div><div class="toolbar" id="adv-project-toolbar" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><input id="adv-search" class="search" placeholder="Search project, code, category…" style="min-width:220px;flex:1 1 240px"><label class="muted" style="display:flex;align-items:center;gap:7px;white-space:nowrap;font-size:12px">Rows <select id="adv-project-rows" class="input" style="width:76px;height:38px"><option>10</option><option>50</option><option>100</option></select></label><select id="adv-export-scope" class="input" aria-label="Export scope" style="width:210px;min-width:190px;height:38px"><option value="projects">Projects Only</option><option value="complete">Complete Project Details</option></select><button class="btn ghost" id="adv-export-pdf" type="button">Export PDF</button><button class="btn ghost" id="adv-export-excel" type="button">Export Excel</button></div><div id="adv-project-table">${renderRows(projects.slice(0,10))}</div><div class="toolbar" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px"><span class="muted" id="adv-project-page-info">Showing ${Math.min(projects.length,10)?1:0}–${Math.min(projects.length,10)} of ${projects.length} projects · Page 1 of ${Math.max(1,Math.ceil(projects.length/10))}</span><div style="display:flex;gap:8px"><button class="btn ghost" id="adv-project-prev" type="button" disabled>Previous</button><button class="btn ghost" id="adv-project-next" type="button" ${projects.length<=10?'disabled':''}>Next</button></div></div></div><div id="adv-form-host"></div>`;

 const showProjectDetails=p=>{
  const key=projectKey(p);
  const assignedRows=projectAssignments(p);
  const paymentRows=projectAllocations(p);
  const paymentTransactionsByAllocation=new Map();
  const allocationIds=paymentRows.map(w=>w.id).filter(Boolean);
  const serial=serialLabels.get(String(p.id))||String(p.project_id||`${projectYear(p)}-01`);
  const workerIds=[...new Set([...assignedRows.map(a=>a.member_id),...paymentRows.map(w=>w.member_id)].filter(Boolean).map(String))];
  const detailField=(label,value,kind='text',hideZero=false)=>{
   if(value===null||value===undefined||String(value).trim()==='')return '';
   if(hideZero&&Number(value)===0)return '';
   let rendered='';
   if(kind==='money')rendered=advMoney(value);
   else if(kind==='usd')rendered=`$${Number(value||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
   else if(kind==='percent')rendered=`${Number(value||0).toLocaleString('en-US',{maximumFractionDigits:2})}%`;
   else if(kind==='date')rendered=esc(formatFieldValue('start_date',value));
   else if(kind==='url'&&/^https?:\/\//i.test(String(value)))rendered=`<a href="${esc(value)}" target="_blank" rel="noopener noreferrer">${esc(value)}</a>`;
   else rendered=esc(String(value)).replace(/\n/g,'<br>');
   return `<div class="pd-field"><div class="pd-label">${esc(label)}</div><div class="pd-value">${rendered}</div></div>`;
  };
  const detailFields=items=>items.map(x=>detailField(x[0],p[x[1]],x[2]||'text',!!x[3])).join('');
   const paymentWeather=projectPaymentWeather(p);
   const readWorkerObjectBreakdown=row=>{
    let raw=row?.object_payment_breakdown||{};
    if(typeof raw==='string'){try{raw=JSON.parse(raw);}catch(_){raw={};}}
    return raw&&typeof raw==='object'?raw:{};
   };
   const memberObjectCardsHtml=workerIds.map((memberId,index)=>{
    const allocation=paymentRows.find(w=>String(w.member_id)===String(memberId));
    const breakdown=readWorkerObjectBreakdown(allocation);
    const typeDefs=[{key:'i',name:'Type I'},{key:'ii',name:'Type II'},{key:'iii',name:'Type III'},{key:'iv',name:'Type IV'},{key:'v',name:'Type V'}];
    const hasBreakdown=typeDefs.some(t=>breakdown[`type_${t.key}`]||breakdown[`type_${t.key}_count`]!==undefined||breakdown[`type_${t.key}_rate_bdt`]!==undefined);
    const rows=typeDefs.map(t=>{
     const saved=breakdown[`type_${t.key}`]||{};
     const count=Number(saved.count??breakdown[`type_${t.key}_count`]??0);
     const rate=Number(saved.rate_bdt??breakdown[`type_${t.key}_rate_bdt`]??0);
     const total=Number(saved.total_bdt??breakdown[`type_${t.key}_total_bdt`]??(count*rate));
     return {name:t.name,count,rate,total};
    });
    const enteredRows=rows.filter(r=>r.count>0||r.rate>0||r.total>0);
    const fixedPayment=Number(breakdown.fixed_payment_bdt||0);
    const bonusPayment=Number(breakdown.bonus_payment_bdt||0);
    const hasEnteredBreakdown=(hasBreakdown&&enteredRows.length>0)||fixedPayment>0||bonusPayment>0;
    const objectCount=enteredRows.reduce((sum,r)=>sum+r.count,0);
    const objectPayment=Number(enteredRows.reduce((sum,r)=>sum+r.total,0).toFixed(2));
    const assigned=Number(allocation?.assigned_amount||0),paid=Number(allocation?.paid_amount||0);
    const due=Math.max(0,Number((assigned-paid).toFixed(2)));
    return `<article class="pd-member-object-card">
     <div class="pd-member-object-head"><div><span class="pd-member-number">${index+1}</span><div><h4>${esc(memberName(memberId))}</h4><code>${esc(memberId)}</code></div></div><span class="pd-distribution-tag">${esc(allocation?.distribution_mode||'Assigned')}</span></div>
     ${hasEnteredBreakdown?`${enteredRows.length?`<div class="table-wrap"><table class="pd-member-object-table"><thead><tr><th>Object Type</th><th>Object Count</th><th>Total Payment</th></tr></thead><tbody>${enteredRows.map(r=>`<tr><td>${r.name}</td><td>${r.count.toLocaleString('en-US')}</td><td><strong>${advMoney(r.total)}</strong></td></tr>`).join('')}</tbody></table></div>`:''}
      <div class="pd-member-object-totals">${enteredRows.length?`<div><span>Total Objects</span><strong>${objectCount.toLocaleString('en-US')}</strong></div><div><span>Object Payment Total</span><strong>${advMoney(objectPayment)}</strong></div>`:''}${fixedPayment>0?`<div><span>Fixed Payment</span><strong>${advMoney(fixedPayment)}</strong></div>`:''}${bonusPayment>0?`<div><span>Bonus Payment</span><strong>${advMoney(bonusPayment)}</strong></div>`:''}</div>`
      :`<div class="pd-member-no-breakdown">No object, fixed or bonus payment entries recorded for this member.</div>`}
     ${allocation?`<div class="pd-member-payment-state"><div><span>Assigned Amount</span><strong>${advMoney(assigned)}</strong></div><div><span>Paid Amount</span><strong>${advMoney(paid)}</strong></div><div><span>Due Amount</span><strong>${advMoney(due)}</strong></div></div>`:'<div class="pd-member-no-breakdown">No worker payment allocation found.</div>'}
    </article>`;
   }).join('');
   const overlay=document.createElement('div');
  overlay.className='modal-backdrop open';
  overlay.style.zIndex='12500';
  const render=()=>{
   const totalAssigned=paymentRows.reduce((n,w)=>n+Number(w.assigned_amount||0),0);
   const totalPaid=paymentRows.reduce((n,w)=>n+Number(w.paid_amount||0),0);
   const totalDue=totalAssigned-totalPaid;
   const activeObjectTypes=[
    {name:'Type I',count:'type_i_count',rate:'type_i_rate_bdt',total:'type_i_total_bdt'},
    {name:'Type II',count:'type_ii_count',rate:'type_ii_rate_bdt',total:'type_ii_total_bdt'},
    {name:'Type III',count:'type_iii_count',rate:'type_iii_rate_bdt',total:'type_iii_total_bdt'},
    {name:'Type IV',count:'type_iv_count',rate:'type_iv_rate_bdt',total:'type_iv_total_bdt'},
    {name:'Type V',count:'type_v_count',rate:'type_v_rate_bdt',total:'type_v_total_bdt'}
   ].filter(t=>Number(p[t.count]||0)>0||Number(p[t.rate]||0)>0||Number(p[t.total]||0)>0);
   const overviewHtml=detailFields([
    ['Project Code','project_code'],['G Code','g_code'],['Project Type','project_type'],['Project From','source_platform'],
    ['Category','category'],['Client','client_name'],['Project Start Date','start_date','date'],['Project End Date','end_date','date'],
    ['Fund Clearance Date','fund_clearance_date','date'],['Payment Timespan','payment_timespan']
   ])+detailField('Fund Status',fundStatus(p))+detailField('Withdrawal Status',withdrawalStatus(p))+detailField('Total Withdrawn',advMoney(withdrawnTotal(p)))+detailField('Remaining Fund',advMoney(remainingFund(p)));
   const pricingHtml=detailFields([
    ['Project Price (USD)','price_usd','usd'],['Commission','commission_percent','percent'],
    ['Price After Commission (USD)','price_after_commission_usd','usd'],['Promotion Deduction','deduct_for_promote_percent','percent'],
    ['Promotion Deducted from Price (USD)','promote_deduct_price_usd','usd'],['Bonus (USD)','bonus_usd','usd',true],
    ['Bonus After Commission (USD)','bonus_after_commission_usd','usd',true],['Promotion Deducted from Bonus (USD)','promote_deduct_bonus_usd','usd',true],
    ['USD to BDT Rate','usd_to_bdt_rate'],['Total Project Get (BDT)','total_get_project_bdt','money']
   ]);
   const entitlementHtml=detailFields([
    ['Payment Percentage','payment_percent','percent'],['Payment Should (BDT)','payment_should_bdt','money'],
    ['Bonus Percentage','bonus_percent','percent',true],['Bonus Should (BDT)','bonus_should_bdt','money',true],
    ['Main + Bonus Should (BDT)','main_bonus_should_bdt','money']
   ]);
   const objectTypeHtml=activeObjectTypes.map(t=>`<div class="pd-object-type"><h4>${t.name}</h4><div class="pd-object-grid">
     ${detailField('Number of Objects',p[t.count])}
     ${detailField('Payment Per Object',p[t.rate],'money')}
     <div class="pd-object-total">${detailField('Total Payment',p[t.total],'money')}</div>
    </div></div>`).join('');
   const objectFooterHtml=[
    detailField('Fixed Payment for Fixed Price Project',p.fixed_payment_bdt,'money',true),
    detailField('Bonus Payment',p.bonus_payment_bdt,'money',true)
   ].join('');
   const projectSummaryHtml=[
    ['Total Payment (BDT)',advMoney(p.total_payment_bdt)],
    ['% Provide',`${Number(p.provide_percent||0).toFixed(2)}%`],
    ['My Income (BDT)',advMoney(p.my_income_bdt)]
   ].map(([label,value])=>`<div class="pd-summary-card"><div>${label}</div><strong>${value}</strong></div>`).join('');
   const assignedNamesHtml=workerIds.length?workerIds.map((id,i)=>`<div class="pd-worker-chip"><span>${i+1}</span><strong>${esc(memberName(id))}</strong></div>`).join(''):'<div class="pd-empty">No workers assigned.</div>';
   const assignedIdsHtml=workerIds.length?workerIds.map((id,i)=>`<div class="pd-worker-chip pd-worker-id"><span>${i+1}</span><code>${esc(id)}</code></div>`).join(''):'<div class="pd-empty">No worker IDs available.</div>';
   overlay.innerHTML=`<style>
    .project-details-modal{width:min(1220px,96vw)!important;max-height:92vh;overflow:auto;padding:22px}
    .pd-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:16px}
    .pd-header h2{margin:0 0 5px;font-size:21px;color:#172b4d}
    .pd-subtitle{color:#64748b;font-size:13px;overflow-wrap:anywhere}
    .pd-badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
    .pd-serial{display:inline-flex;padding:5px 10px;border-radius:8px;background:#eff6ff;color:#1d4ed8;font-size:12px;font-weight:800}
    .pd-section{margin:14px 0;padding:16px;border:1px solid #e5eaf2;border-radius:13px;background:#fff}
    .pd-section-title{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 13px;font-size:15px;color:#172b4d}
    .pd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:9px}
    .pd-field{min-width:0;border:1px solid #edf0f5;border-radius:9px;padding:10px 12px;background:#fbfcfe}
    .pd-label{font-size:10px;letter-spacing:.02em;color:#7b8798;margin-bottom:6px}
    .pd-value{font-size:14px;color:#1f2937;line-height:1.5;overflow-wrap:anywhere}
    .pd-field a{color:#2563eb;text-decoration:underline;overflow-wrap:anywhere}
    .pd-object-section{background:#f8fbff;border-color:#bfdbfe}
    .pd-object-types{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px}
    .pd-object-type{padding:12px;border:1px solid #e5eaf2;border-radius:10px;background:#fff}
    .pd-object-type h4{margin:0 0 10px;font-size:13px;color:#334155}
    .pd-object-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .pd-object-total{grid-column:1 / -1;width:70%;justify-self:center;text-align:center}
    .pd-object-total .pd-field{text-align:center;background:#eff6ff;border-color:#bfdbfe}
    .pd-object-total .pd-value{font-weight:800}
    .pd-object-footer{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
    .pd-summary{border:2px solid #bfdbfe;background:#eff6ff}
    .pd-summary-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
    .pd-summary-card{padding:14px;border-radius:10px;background:#fff;border:1px solid #dbeafe}
    .pd-summary-card div{font-size:10px;color:#64748b;margin-bottom:8px}
    .pd-summary-card strong{display:block;font-size:20px;color:#172b4d;overflow-wrap:anywhere}
    .pd-workers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .pd-worker-card{border:1px solid #dbe4f0;border-radius:11px;padding:13px;background:#fbfcff}
    .pd-worker-card h4{font-size:12px;letter-spacing:.04em;color:#64748b;margin:0 0 10px}
    .pd-worker-list{display:grid;gap:7px}
    .pd-worker-chip{display:flex;align-items:center;gap:9px;min-width:0;padding:8px 10px;background:#fff;border:1px solid #e8edf5;border-radius:8px}
    .pd-worker-chip span{flex:0 0 22px;width:22px;height:22px;display:grid;place-items:center;background:#eff6ff;color:#2563eb;border-radius:50%;font-size:10px;font-weight:800}
    .pd-worker-chip strong{font-size:13px;color:#1f2937;overflow-wrap:anywhere}
    .pd-worker-id code{font-size:12px;color:#334155;overflow-wrap:anywhere;white-space:normal}
    .pd-empty{padding:12px;color:#94a3b8;font-size:12px}
    .pd-member-object-list{display:grid;gap:12px}
    .pd-member-object-card{border:1px solid #dbe4f0;border-radius:12px;background:#fff;padding:14px;min-width:0}
    .pd-member-object-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
    .pd-member-object-head>div{display:flex;align-items:center;gap:10px;min-width:0}
    .pd-member-object-head h4{margin:0 0 4px;font-size:14px;color:#172b4d}
    .pd-member-object-head code{font-size:11px;color:#64748b;overflow-wrap:anywhere}
    .pd-member-number{width:30px;height:30px;display:grid;place-items:center;flex:0 0 30px;border-radius:50%;background:#eff6ff;color:#2563eb;font-weight:800}
    .pd-distribution-tag{font-size:10px;padding:5px 8px;background:#f1f5f9;color:#475569;border-radius:20px;white-space:nowrap}
    .pd-member-object-table{min-width:480px}
    .pd-member-object-table th,.pd-member-object-table td{padding:9px 11px;text-align:left}
    .pd-member-object-table thead th{background:#f8fafc;color:#64748b;font-size:10px}
    .pd-member-object-table td{font-size:12px}
    .pd-member-object-table td strong{color:#1d4ed8}
    .pd-member-object-totals{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
    .pd-member-object-totals>div,.pd-member-payment-state>div{padding:10px 12px;background:#eff6ff;border:1px solid #dbeafe;border-radius:9px}
    .pd-member-object-totals span,.pd-member-payment-state span{display:block;font-size:10px;color:#64748b;margin-bottom:5px}
    .pd-member-object-totals strong,.pd-member-payment-state strong{font-size:15px;color:#172b4d}
    .pd-member-payment-state{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:10px}
    .pd-member-no-breakdown{padding:12px;border-radius:9px;background:#fff7df;color:#92400e;font-size:12px}

    @media(max-width:700px){.pd-member-object-head{align-items:flex-start}.pd-member-payment-state{grid-template-columns:1fr}.pd-member-object-totals{grid-template-columns:1fr}}
    @media(max-width:700px){.project-details-modal{padding:13px!important}.pd-header{gap:8px}.pd-summary-grid{grid-template-columns:1fr}.pd-workers{grid-template-columns:1fr}.pd-object-footer{grid-template-columns:1fr}.pd-object-total{width:100%}.pd-section{padding:12px}}
   </style>
   <div class="modal project-details-modal" role="dialog" aria-modal="true">
    <div class="pd-header">
     <div><h2>Project Details</h2><div class="pd-subtitle">${esc(p.project_name||'')}</div>
      <div class="pd-badges"><span class="pd-serial">${esc(serial)}</span>${status(p.status||'—')}${status(paymentWeather)}</div>
     </div>
     <button type="button" class="btn ghost" data-project-view-close aria-label="Close">✕</button>
    </div>
    <section class="pd-section"><h3 class="pd-section-title">Project Overview</h3><div class="pd-grid">${overviewHtml}${detailField('Platform Link',p.project_link,'url')}${detailField('Related Links',p.related_links)}</div></section>
    <section class="pd-section"><h3 class="pd-section-title">Price, Commission & Promotion</h3><div class="pd-grid">${pricingHtml}</div></section>
    <section class="pd-section"><h3 class="pd-section-title">Payment Entitlement</h3><div class="pd-grid">${entitlementHtml}</div></section>
    <section class="pd-section pd-object-section"><h3 class="pd-section-title">Object Payment <span class="pd-subtitle">${Number(p.total_objects||0).toLocaleString('en-US')} total objects</span></h3>
     ${objectTypeHtml?`<div class="pd-object-types">${objectTypeHtml}</div>`:'<div class="pd-empty">No object-based payment entries.</div>'}
     ${objectFooterHtml?`<div class="pd-object-footer">${objectFooterHtml}</div>`:''}
    </section>
    <section class="pd-section pd-summary"><h3 class="pd-section-title">Project Financial Summary</h3><div class="pd-summary-grid">${projectSummaryHtml}</div></section>
    <section class="pd-section"><h3 class="pd-section-title">Assigned Workers</h3><div class="pd-workers">
     <div class="pd-worker-card"><h4>ASSIGNED WORKER NAMES</h4><div class="pd-worker-list">${assignedNamesHtml}</div></div>
     <div class="pd-worker-card"><h4>ASSIGNED WORKER IDS</h4><div class="pd-worker-list">${assignedIdsHtml}</div></div>
    </div></section>
    <section class="pd-section"><h3 class="pd-section-title">Member-wise Object Payment</h3>${memberObjectCardsHtml?`<div class="pd-member-object-list">${memberObjectCardsHtml}</div>`:'<div class="pd-empty">No assigned workers found for this project.</div>'}</section>
    <section class="pd-section"><div class="card-head"><h3 style="margin:0">Fund & Withdrawal Tracking</h3><button type="button" class="btn primary" data-open-fund-manager>Manage Fund</button></div><div class="grid kpis" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin:12px 0"><div class="card"><div class="kpi-label">FUND STATUS</div><div class="kpi-value" style="font-size:17px">${esc(fundStatus(p))}</div></div><div class="card"><div class="kpi-label">WITHDRAWAL STATUS</div><div class="kpi-value" style="font-size:17px">${esc(withdrawalStatus(p))}</div></div><div class="card"><div class="kpi-label">TOTAL WITHDRAWN</div><div class="kpi-value" style="font-size:17px">${advMoney(withdrawnTotal(p))}</div></div><div class="card"><div class="kpi-label">REMAINING FUND</div><div class="kpi-value" style="font-size:17px">${advMoney(remainingFund(p))}</div></div></div><div class="muted">Fund clearance is date-based. Withdrawal entries are recorded manually and may be split into multiple installments.</div></section>
    <section class="pd-section" style="border-top:3px solid #2563eb"><div class="card-head"><h3 style="margin:0">Project Worker Payments</h3><span>${paymentRows.length} allocations</span></div>
     <div class="grid kpis" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin:12px 0">
      <div class="card"><div class="kpi-label">TOTAL ASSIGNED</div><div class="kpi-value">${advMoney(totalAssigned)}</div></div>
      <div class="card"><div class="kpi-label">TOTAL PAID</div><div class="kpi-value">${advMoney(totalPaid)}</div></div>
      <div class="card"><div class="kpi-label">TOTAL DUE</div><div class="kpi-value">${advMoney(totalDue)}</div></div>
     </div>
     ${paymentRows.length?`<div class="table-wrap"><table><thead><tr><th>Worker</th><th>Worker ID</th><th>Distribution</th><th>Assigned Amount</th><th>Paid Amount</th><th>Due Amount</th><th>Action</th></tr></thead><tbody>
      ${paymentRows.map(w=>{const workerDue=Math.max(0,Number((Number(w.assigned_amount||0)-Number(w.paid_amount||0)).toFixed(2)));return `<tr><td>${esc(memberName(w.member_id))}</td><td>${esc(w.member_id)}</td><td>${esc(w.distribution_mode||'—')}</td><td>${advMoney(w.assigned_amount)}</td><td>${advMoney(w.paid_amount)}</td><td>${advMoney(workerDue)}</td><td><button type="button" class="btn ghost" data-worker-history="${esc(w.id)}">View</button> ${Number(w.assigned_amount||0)<=0.005?status('Not Assigned'):workerDue<=0.005?status('Paid'):'<span><button type="button" class="btn primary" data-project-paid="'+esc(w.id)+'">Add Payment</button></span>'}</td></tr>`}).join('')}
     </tbody></table></div>`:'<div class="empty">No worker payment allocations have been recorded for this project yet.</div>'}
    </section>
    <div class="modal-actions"><button type="button" class="btn primary" data-project-view-close>Close</button></div>
   </div>`;
   overlay.querySelectorAll('[data-project-view-close]').forEach(b=>b.onclick=()=>overlay.remove());
   overlay.querySelector('[data-open-fund-manager]')?.addEventListener('click',()=>{overlay.remove();openFundWithdrawalManager(p);});
   overlay.querySelectorAll('[data-project-paid]').forEach(b=>b.onclick=async()=>{
    const row=paymentRows.find(w=>String(w.id)===String(b.dataset.projectPaid));
    if(!row)return;
    const assigned=Number(row.assigned_amount||0),previous=Number(row.paid_amount||0),due=assigned-previous;
    const paymentBackdrop=document.createElement('div');
    paymentBackdrop.className='modal-backdrop open';
    paymentBackdrop.style.zIndex='13000';
    paymentBackdrop.innerHTML=`<div class="modal paid-update-modal" role="dialog" aria-modal="true" style="width:min(520px,94vw);max-height:90vh;overflow:auto">
     <div class="modal-head"><div><h2 style="margin:0">Record Worker Payment</h2><small class="muted">${esc(memberName(row.member_id))} · ${esc(row.member_id)}</small></div><button type="button" class="btn ghost" data-paid-close>✕</button></div>
     <div class="grid" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0">
      <div class="card"><div class="kpi-label">ASSIGNED</div><div class="kpi-value" style="font-size:18px">${advMoney(assigned)}</div></div>
      <div class="card"><div class="kpi-label">PREVIOUSLY PAID</div><div class="kpi-value" style="font-size:18px">${advMoney(previous)}</div></div>
      <div class="card"><div class="kpi-label">DUE</div><div class="kpi-value" style="font-size:18px">${advMoney(due)}</div></div>
     </div>
     <form id="paid-update-form">
      <label>New Installment Amount (BDT)<input id="paid-update-amount" name="amount" type="number" min="0.01" max="${due}" step="0.01" placeholder="Enter this payment amount" required></label>
      <label style="margin-top:12px">Payment Date<input id="paid-update-date" name="payment_date" type="date" required></label>
      <label style="margin-top:12px">Payment Gateway<select id="paid-update-gateway" name="payment_gateway" required><option value="">Select Payment Gateway…</option><option value="Bkash">Bkash</option><option value="Upay">Upay</option><option value="Nagad">Nagad</option><option value="Rocket">Rocket</option><option value="Bank">Bank</option><option value="Hand Cash">Hand Cash</option></select></label>
      <label id="paid-update-transaction-wrap" style="margin-top:12px;display:none">Transaction ID (Optional)<input id="paid-update-transaction-id" name="transaction_id" type="text" maxlength="160" placeholder="Enter transaction/reference ID"></label>
      <label style="margin-top:12px">Note (Optional)<textarea id="paid-update-notes" name="notes" rows="2" placeholder="Add an optional note"></textarea></label>
      <small class="muted">Enter the cash amount paid to the member. If automatic deduction is enabled, eligible advance/fine balances will also be settled against the remaining project due.</small>
      <div class="notice" id="paid-update-financial-preview" style="margin-top:12px">Checking member advance and fine balances…</div>
      <div class="notice" id="paid-update-preview" style="margin-top:8px">Due after this payment: ${advMoney(due)}</div>
      <p class="form-message" id="paid-update-message"></p>
      <div class="modal-actions"><button type="button" class="btn ghost" data-paid-close>Cancel</button><button type="submit" class="btn primary" id="paid-update-save">Save Installment</button></div>
     </form>
    </div>`;
    document.body.appendChild(paymentBackdrop);
    enhanceDateInputs(paymentBackdrop.querySelector('#paid-update-form'));
    const paidInput=paymentBackdrop.querySelector('#paid-update-amount');
    const dateInput=paymentBackdrop.querySelector('#paid-update-date');
    const gatewayInput=paymentBackdrop.querySelector('#paid-update-gateway');
    const transactionWrap=paymentBackdrop.querySelector('#paid-update-transaction-wrap');
    const transactionInput=paymentBackdrop.querySelector('#paid-update-transaction-id');
    const notesInput=paymentBackdrop.querySelector('#paid-update-notes');
    const refreshTransactionField=()=>{
     const showTransaction=['Bkash','Upay','Nagad','Rocket','Bank'].includes(gatewayInput.value);
     transactionWrap.style.display=showTransaction?'':'none';
     if(!showTransaction)transactionInput.value='';
    };
    gatewayInput.addEventListener('change',refreshTransactionField);
    refreshTransactionField();
    const preview=paymentBackdrop.querySelector('#paid-update-preview');
    const financialPreview=paymentBackdrop.querySelector('#paid-update-financial-preview');
    let autoFinancialBalance=0,autoFinancialEnabled=false;
    const updateInstallmentPreview=()=>{
     const cashAmount=Number(paidInput.value||0);
     const dueAfterCash=Math.max(0,due-cashAmount);
     const autoAmount=autoFinancialEnabled?Math.min(dueAfterCash,autoFinancialBalance):0;
     financialPreview.textContent=autoFinancialEnabled
      ?`Automatic deduction estimate: ${advMoney(autoAmount)} · Net project due after cash + deduction: ${advMoney(Math.max(0,dueAfterCash-autoAmount))}`
      :`Automatic deduction is currently disabled. Remaining project due after cash payment: ${advMoney(dueAfterCash)}`;
     preview.textContent=`Cash installment: ${advMoney(cashAmount)} · Estimated deduction: ${advMoney(autoAmount)} · Total settled: ${advMoney(cashAmount+autoAmount)}`;
     preview.className=cashAmount>due||cashAmount<=0?'notice error':'notice';
    };
    Promise.all([
     supabase.from('member_financial_entries').select('entry_type,outstanding_amount,auto_deduct,status').eq('member_id',row.member_id).in('status',['open','partial']),
     supabase.from('member_financial_settings').select('*').eq('settings_id',true).maybeSingle()
    ]).then(([entriesResult,settingsResult])=>{
     if(entriesResult.error||settingsResult.error){financialPreview.textContent='Advance/fine auto-deduction status could not be loaded. Check Member Financials database setup.';return;}
     const cfg=settingsResult.data||{};
     autoFinancialEnabled=cfg.auto_deduct_enabled!==false;
     autoFinancialBalance=(entriesResult.data||[]).filter(x=>x.auto_deduct!==false&&((x.entry_type==='advance'&&cfg.auto_advance!==false)||(x.entry_type==='fine'&&cfg.auto_fine!==false))).reduce((n,x)=>n+Number(x.outstanding_amount||0),0);
     updateInstallmentPreview();
    }).catch(()=>{financialPreview.textContent='Advance/fine auto-deduction status could not be loaded.';});
    const msg=paymentBackdrop.querySelector('#paid-update-message');
    const saveButton=paymentBackdrop.querySelector('#paid-update-save');
    const closePaidModal=()=>{if(paymentBackdrop.isConnected)paymentBackdrop.remove();document.removeEventListener('keydown',onPaidModalKey);};
    const onPaidModalKey=e=>{if(e.key==='Escape')closePaidModal();};
    paymentBackdrop.querySelectorAll('[data-paid-close]').forEach(x=>x.onclick=closePaidModal);
    paymentBackdrop.addEventListener('click',e=>{if(e.target===paymentBackdrop)closePaidModal();});
    document.addEventListener('keydown',onPaidModalKey);
    paidInput.addEventListener('input',updateInstallmentPreview);
    paidInput.focus();
    paymentBackdrop.querySelector('#paid-update-form').onsubmit=async e=>{
     e.preventDefault();
     const amount=Number(paidInput.value);
     const paymentDate=dateToISO(dateInput.value);
     if(!Number.isFinite(amount)||amount<=0||amount>due){
      msg.textContent='Installment must be greater than 0 and cannot exceed the remaining due amount.';
      return;
     }
     if(!paymentDate){msg.textContent='Payment Date is required.';dateInput.focus();return;}
     saveButton.disabled=true;saveButton.textContent='Saving…';msg.textContent='';
     const paymentGateway=gatewayInput.value;
     if(!['Bkash','Upay','Nagad','Rocket','Bank','Hand Cash'].includes(paymentGateway)){
      msg.textContent='Please select a Payment Gateway.';
      gatewayInput.focus();
      saveButton.disabled=false;saveButton.textContent='Save Installment';
      return;
     }
     const transactionId=['Bkash','Upay','Nagad','Rocket','Bank'].includes(paymentGateway)?(transactionInput.value.trim()||null):null;
     const {data,error}=await supabase.rpc('record_project_worker_installment_with_financial_deductions',{
      p_worker_payment_id:row.id,
      p_amount:amount,
      p_payment_date:paymentDate,
      p_payment_gateway:paymentGateway,
      p_transaction_id:transactionId,
      p_notes:notesInput.value.trim()||null,
      p_auto_deduct:true
     });
     if(error){msg.textContent=error.message;saveButton.disabled=false;saveButton.textContent='Save Installment';return;}
     const {data:latestAllocation,error:latestAllocationError}=await supabase.from('project_worker_payments').select('*').eq('id',row.id).maybeSingle();
     if(!latestAllocationError&&latestAllocation)Object.assign(row,latestAllocation);
     else row.paid_amount=Number((previous+amount).toFixed(2));
     const {data:txRows,error:txError}=await supabase.from('project_worker_payment_transactions').select('*').eq('worker_payment_id',row.id).order('payment_date',{ascending:false}).order('created_at',{ascending:false});
     if(!txError){paymentTransactionsByAllocation.set(String(row.id),txRows||[]);}
     closePaidModal();
     render();
     const projectTable=$('#adv-project-table');
     if(projectTable){projectTable.innerHTML=renderRows(projects);bindProjectActions();}
    };
   });
   overlay.querySelectorAll('[data-worker-history]').forEach(b=>b.onclick=async()=>{
    const row=paymentRows.find(w=>String(w.id)===String(b.dataset.workerHistory));
    if(!row)return;
    const historyBackdrop=document.createElement('div');
    historyBackdrop.className='modal-backdrop open';
    historyBackdrop.style.zIndex='14000';
    const workerName=memberName(row.member_id);
    const assigned=Number(row.assigned_amount||0);
    let paid=Number(row.paid_amount||0);
    let due=Math.max(0,assigned-paid);
    historyBackdrop.innerHTML=`<div class="modal worker-payment-history-modal" role="dialog" aria-modal="true" style="width:min(980px,96vw);max-height:88vh;overflow:auto">
     <style>.payment-tx-cancelled{opacity:.65;background:#f8fafc}.payment-tx-cancelled td{text-decoration:line-through;text-decoration-color:#cbd5e1}.payment-tx-cancelled td:nth-child(6),.payment-tx-cancelled td:nth-child(7){text-decoration:none}</style>
     <div class="modal-head"><div><h2 style="margin:0">Payment History</h2><small class="muted">${esc(workerName)} · ${esc(row.member_id)}</small></div><button type="button" class="btn ghost" data-history-close>✕</button></div>
     <div class="grid kpis" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:14px 0">
      <div class="card"><div class="kpi-label">ASSIGNED</div><div class="kpi-value" style="font-size:18px">${advMoney(assigned)}</div></div>
      <div class="card"><div class="kpi-label">TOTAL PAID</div><div class="kpi-value" style="font-size:18px" data-history-paid>${advMoney(paid)}</div></div>
      <div class="card"><div class="kpi-label">DUE</div><div class="kpi-value" style="font-size:18px" data-history-due>${advMoney(due)}</div></div>
     </div>
     <div class="card">
      <div class="card-head"><h3 style="margin:0">Installment Transactions</h3><span data-history-count>Loading…</span></div>
      <div data-history-content class="muted" style="padding:18px 4px">Loading payment history…</div>
     </div>
     <div class="modal-actions"><button type="button" class="btn primary" data-history-close>Close</button></div>
    </div>`;
    document.body.appendChild(historyBackdrop);
    const closeHistory=()=>{if(historyBackdrop.isConnected)historyBackdrop.remove();document.removeEventListener('keydown',onHistoryKey);};
    const onHistoryKey=e=>{if(e.key==='Escape')closeHistory();};
    historyBackdrop.querySelectorAll('[data-history-close]').forEach(x=>x.onclick=closeHistory);
    historyBackdrop.addEventListener('click',e=>{if(e.target===historyBackdrop)closeHistory();});
    document.addEventListener('keydown',onHistoryKey);
    const historyContent=historyBackdrop.querySelector('[data-history-content]');
    const historyCount=historyBackdrop.querySelector('[data-history-count]');
    let transactions=[];
    const refreshHistory=async()=>{
     const {data:latestRows,error:latestError}=await supabase.from('project_worker_payment_transactions')
      .select('*').eq('worker_payment_id',row.id)
      .order('payment_date',{ascending:false}).order('created_at',{ascending:false});
     if(!historyBackdrop.isConnected)return;
     if(latestError){historyContent.innerHTML=`<div class="notice error">${esc(latestError.message)}</div>`;return;}
     transactions=latestRows||[];
     paymentTransactionsByAllocation.set(String(row.id),transactions);
     paid=Number(row.paid_amount||0);
     due=Math.max(0,Number((assigned-paid).toFixed(2)));
     const activeTotal=transactions.filter(t=>!t.is_cancelled).reduce((sum,t)=>sum+Number(t.amount||0),0);
     const legacy=Math.max(0,Number((paid-activeTotal).toFixed(2)));
     const entries=[];
     if(legacy>0)entries.push({payment_date:null,amount:legacy,notes:'Previously recorded amount; individual payment dates were not stored.',legacy:true});
     transactions.forEach(t=>entries.push(t));
     entries.sort((a,b)=>String(b.payment_date||'').localeCompare(String(a.payment_date||''))||String(b.created_at||'').localeCompare(String(a.created_at||'')));
     historyCount.textContent=`${entries.length} payment record${entries.length===1?'':'s'}`;
     historyBackdrop.querySelector('[data-history-paid]').textContent=advMoney(paid);
     historyBackdrop.querySelector('[data-history-due]').textContent=advMoney(due);
     const activePaidTotal=Number((legacy+activeTotal).toFixed(2));
     historyContent.innerHTML=entries.length?`<div class="table-wrap"><table><thead><tr><th>Payment Date</th><th>Payment Gateway</th><th>Transaction ID</th><th>Installment Amount</th><th>Note</th><th>Status</th><th>Action</th></tr></thead><tbody>${entries.map(t=>{
      const cancelled=!!t.is_cancelled;
      const note=[t.notes||'',cancelled&&t.cancellation_reason?`Cancellation reason: ${t.cancellation_reason}`:''].filter(Boolean).join(' · ');
      const state=t.legacy?'Legacy':cancelled?'Cancelled':'Paid';
      const action=t.legacy?'—':cancelled?'—':`<button type="button" class="btn danger" data-payment-cancel="${esc(t.id)}">Cancel</button>`;
      return `<tr class="${cancelled?'payment-tx-cancelled':''}"><td>${t.payment_date?esc(formatDateDisplay(t.payment_date)):'Previously recorded (date unavailable)'}</td><td>${esc(t.payment_gateway||'—')}</td><td>${esc(t.transaction_id||'—')}</td><td>${advMoney(t.amount)}</td><td>${esc(note||'—')}</td><td>${status(state)}</td><td>${action}</td></tr>`;
     }).join('')}</tbody><tfoot><tr><th colspan="3">Active Paid Total</th><th>${advMoney(activePaidTotal)}</th><th colspan="3"></th></tr></tfoot></table></div>`:'<div class="empty">No payment installments have been recorded for this worker yet.</div>';
    };
    const openCancelConfirmation=tx=>{
     const confirmBackdrop=document.createElement('div');
     confirmBackdrop.className='modal-backdrop open';
     confirmBackdrop.style.zIndex='15000';
     confirmBackdrop.innerHTML=`<div class="modal payment-cancel-confirm-modal" role="dialog" aria-modal="true" style="width:min(470px,92vw);max-height:88vh;overflow:auto">
      <div class="modal-head"><div><h2 style="margin:0">Confirm Payment Cancellation</h2><small class="muted">Please review this installment before cancelling.</small></div><button type="button" class="btn ghost" data-cancel-dismiss>✕</button></div>
      <div class="notice" style="margin:14px 0">Are you sure you want to cancel this payment?</div>
      <div class="card" style="margin-bottom:12px"><div class="kpi-label">INSTALLMENT AMOUNT</div><div class="kpi-value">${advMoney(tx.amount)}</div><small class="muted">${esc(formatDateDisplay(tx.payment_date))} · ${esc(tx.payment_gateway||'—')} · ${esc(tx.transaction_id||'No Transaction ID')}</small></div>
      <label>Cancellation Note (Optional)<textarea rows="2" id="payment-cancel-reason" placeholder="Why is this payment being cancelled?"></textarea></label>
      <p class="muted" style="font-size:12px;margin-top:10px">The transaction will remain in history as Cancelled. Its amount will be removed from Total Paid and added back to Due.</p>
      <p class="form-message" data-cancel-message></p>
      <div class="modal-actions"><button type="button" class="btn ghost" data-cancel-dismiss>Keep Payment</button><button type="button" class="btn danger" data-cancel-confirm>Yes, Cancel Payment</button></div>
     </div>`;
     historyBackdrop.appendChild(confirmBackdrop);
     const closeConfirm=()=>{if(confirmBackdrop.isConnected)confirmBackdrop.remove();};
     confirmBackdrop.querySelectorAll('[data-cancel-dismiss]').forEach(btn=>btn.onclick=closeConfirm);
     confirmBackdrop.addEventListener('click',e=>{if(e.target===confirmBackdrop)closeConfirm();});
     confirmBackdrop.querySelector('[data-cancel-confirm]').onclick=async()=>{
      const confirmBtn=confirmBackdrop.querySelector('[data-cancel-confirm]');
      const message=confirmBackdrop.querySelector('[data-cancel-message]');
      const reason=confirmBackdrop.querySelector('#payment-cancel-reason').value.trim();
      confirmBtn.disabled=true;confirmBtn.textContent='Cancelling…';message.textContent='';
      const {data,error}=await supabase.rpc('cancel_project_worker_installment',{
       p_transaction_id:tx.id,
       p_reason:reason||null
      });
      if(error){message.textContent=error.message;confirmBtn.disabled=false;confirmBtn.textContent='Yes, Cancel Payment';return;}
      row.paid_amount=Number(data||0);
      paid=Number(row.paid_amount||0);
      due=Math.max(0,Number((assigned-paid).toFixed(2)));
      closeConfirm();
      await refreshHistory();
      if(overlay.isConnected)render();
      const projectTable=$('#adv-project-table');
      if(projectTable){projectTable.innerHTML=renderRows(projects);bindProjectActions();}
     };
    };
    historyContent.addEventListener('click',e=>{
     const cancelButton=e.target.closest('[data-payment-cancel]');
     if(!cancelButton)return;
     const tx=transactions.find(item=>String(item.id)===String(cancelButton.dataset.paymentCancel));
     if(tx&&!tx.is_cancelled)openCancelConfirmation(tx);
    });
    await refreshHistory();
   });
  };
  render();
  overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.remove();});
  document.body.appendChild(overlay);
  if(allocationIds.length){
   supabase.from('project_worker_payment_transactions').select('*').in('worker_payment_id',allocationIds).order('payment_date',{ascending:false}).order('created_at',{ascending:false}).then(({data,error})=>{
    if(error){console.error('Could not load project payment history:',error.message);return;}
    (data||[]).forEach(tx=>{const k=String(tx.worker_payment_id);if(!paymentTransactionsByAllocation.has(k))paymentTransactionsByAllocation.set(k,[]);paymentTransactionsByAllocation.get(k).push(tx);});
    if(overlay.isConnected)render();
   });
  }
 };

 const cancellationLocalDate=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
 const openProjectCancellation=project=>{
  if(!project.project_id){alert('This Project has no Project ID. Assign a Project ID before cancellation.');return;}
  const pid=String(project.project_id);
  const assignedRows=projectAssignments(project);
  const paymentRows=projectAllocations(project);
  const memberIds=[...new Set([...assignedRows.map(a=>a.member_id),...paymentRows.map(w=>w.member_id)].filter(Boolean).map(String))];
  const overlay=document.createElement('div');
  overlay.className='modal-backdrop open project-cancellation-backdrop';
  overlay.style.zIndex='12600';
  const memberRows=memberIds.map(id=>{
   const allocation=paymentRows.find(w=>String(w.member_id)===id);
   const assigned=Number(allocation?.assigned_amount||0);
   const paid=Number(allocation?.paid_amount||0);
   return {id,name:memberName(id),assigned,paid};
  });
  overlay.innerHTML=`<section class="modal project-cancellation-modal" role="dialog" aria-modal="true" aria-labelledby="project-cancellation-title">
   <div class="project-cancellation-head">
    <div><span>PROJECT CONTROL · FINANCIAL RECONCILIATION</span><h2 id="project-cancellation-title">Cancel Project</h2><p>${esc(project.project_name||'Project')} · ${esc(project.project_code||project.project_id)}</p></div>
    <button type="button" class="btn ghost" data-cancel-project-close aria-label="Close">✕</button>
   </div>
   <div class="project-cancellation-alert"><strong>Cancellation does not delete historical records.</strong><p>Assignments, deliveries and payment transactions will remain available. The Project will be marked Cancelled and further delivery submissions will be blocked.</p></div>
   <form data-project-cancellation-form>
    <div class="project-cancellation-fields">
     <label>Cancellation Date<input type="date" name="cancelled_at" value="${cancellationLocalDate()}" required></label>
     <label class="project-cancellation-reason">Cancellation Reason <span>Required</span><textarea name="reason" rows="3" maxlength="2000" placeholder="Explain why this project is being cancelled…" required></textarea></label>
    </div>
    <div class="project-cancellation-section-head"><div><h3>Member Payment Reconciliation</h3><p>Already-paid amounts become transferable credit by default. Enter only the portion you genuinely expect to recover in cash.</p></div><span>${memberRows.length} members</span></div>
    ${memberRows.length?`<div class="project-cancellation-member-list">${memberRows.map(m=>`<div class="project-cancellation-member">
      <div class="project-cancellation-member-info"><strong>${esc(m.name)}</strong><small>${esc(m.id)}</small></div>
      <div><span>Allocated</span><strong>${advMoney(m.assigned)}</strong></div>
      <div><span>Already Paid</span><strong>${advMoney(m.paid)}</strong></div>
      <label><span>Cash Recovery Target (BDT)</span><input type="number" min="0" max="${m.paid.toFixed(2)}" step="0.01" data-cancel-recovery="${esc(m.id)}" value="0.00"></label><div><span>Transferable Credit</span><strong>${advMoney(m.paid)}</strong></div>
    </div>`).join('')}</div>`:'<div class="empty">No assigned members or payment allocations were found for this project.</div>'}
    <div class="project-cancellation-footnote">The amount already paid minus the Cash Recovery Target will be saved as Payment Credit for this member. It will not be counted as a new cash payment when applied to another project. Any cash recovery or future-payment offset must be recorded separately after it actually happens.</div>
    <p class="project-cancellation-error" data-cancel-error hidden></p>
    <div class="modal-actions"><button type="button" class="btn ghost" data-cancel-project-close>Back</button><button type="submit" class="btn danger">Confirm Project Cancellation</button></div>
   </form>
  </section>`;
  document.body.appendChild(overlay);
  const close=()=>overlay.remove();
  overlay.querySelectorAll('[data-cancel-project-close]').forEach(b=>b.addEventListener('click',close));
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  const form=overlay.querySelector('[data-project-cancellation-form]');
  form.addEventListener('submit',async e=>{
   e.preventDefault();
   const errorBox=overlay.querySelector('[data-cancel-error]');errorBox.hidden=true;errorBox.textContent='';
   const reason=String(form.elements.reason.value||'').trim();
   const cancelledAt=form.elements.cancelled_at.value;
   if(!reason){errorBox.textContent='Cancellation reason is required.';errorBox.hidden=false;return;}
   if(!cancelledAt){errorBox.textContent='Select the cancellation date.';errorBox.hidden=false;return;}
   const reconciliationRows=memberRows.map(m=>{
    const amount=Number(form.querySelector(`[data-cancel-recovery="${CSS.escape(m.id)}"]`)?.value||0);
    return {...m,recoverable:amount};
   });
   const invalid=reconciliationRows.find(m=>!Number.isFinite(m.recoverable)||m.recoverable<0||m.recoverable>m.paid+0.005);
   if(invalid){errorBox.textContent=`Recovery target for ${invalid.name} must be between 0 and ${advMoney(invalid.paid)}.`;errorBox.hidden=false;return;}
   const submit=form.querySelector('[type="submit"]');submit.disabled=true;submit.textContent='Cancelling Project…';
   try{
    const existing=await supabase.from('project_cancellation_cases').select('cancellation_id').eq('project_id',pid).maybeSingle();
    if(existing.error)throw existing.error;
    if(existing.data)throw new Error('A cancellation record already exists for this project. Open its Cancellation record to manage recovery.');
    const {data:caseRow,error:caseError}=await supabase.from('project_cancellation_cases').insert({
     project_id:pid,reason,cancelled_at:cancelledAt,status:'Recovery Pending',cancelled_by:session.user.id
    }).select().single();
    if(caseError)throw caseError;
    const memberPayload=reconciliationRows.map(m=>({
     cancellation_id:caseRow.cancellation_id,project_id:pid,member_id:m.id,
     allocated_amount:m.assigned,paid_amount:m.paid,recoverable_amount:m.recoverable,
     recovered_amount:0,offset_amount:0,waived_amount:0
    }));
    if(memberPayload.length){
     const {error:memberError}=await supabase.from('project_cancellation_members').insert(memberPayload);
     if(memberError){
      await supabase.from('project_cancellation_cases').delete().eq('cancellation_id',caseRow.cancellation_id);
      throw memberError;
     }
    }
    const {error:projectError}=await supabase.from('projects').update({status:'Cancelled'}).eq('project_id',pid);
    if(projectError){
     await supabase.from('project_cancellation_cases').delete().eq('cancellation_id',caseRow.cancellation_id);
     throw projectError;
    }
    // Close the unpaid worker balance without deleting paid history or installment transactions.
    const {error:allocationError}=await supabase.rpc('close_cancelled_project_worker_balances',{p_project_id:pid});
    if(allocationError){
     await supabase.from('projects').update({status:project.status||'Ongoing'}).eq('project_id',pid);
     await supabase.from('project_cancellation_cases').delete().eq('cancellation_id',caseRow.cancellation_id);
     throw allocationError;
    }
    close();
    await advancedProjects();
   }catch(err){
    errorBox.textContent=err.message||String(err);errorBox.hidden=false;
    submit.disabled=false;submit.textContent='Confirm Project Cancellation';
   }
  });
 };
 const openProjectCancellationRecord=async project=>{
  const pid=String(project.project_id||'');
  if(!pid){alert('Project ID is missing.');return;}
  const caseResult=await supabase.from('project_cancellation_cases').select('*').eq('project_id',pid).maybeSingle();
  if(caseResult.error){alert(caseResult.error.message);return;}
  const caseRow=caseResult.data;
  if(!caseRow){alert('No cancellation record was found.');return;}
  const memberResult=await supabase.from('project_cancellation_members').select('*').eq('cancellation_id',caseRow.cancellation_id).order('created_at');
  if(memberResult.error){alert(memberResult.error.message);return;}
  const cancellationMembers=memberResult.data||[];
  const transactionResult=cancellationMembers.length
   ?await supabase.from('project_cancellation_transactions').select('*').in('cancellation_member_id',cancellationMembers.map(x=>x.cancellation_member_id)).order('transaction_date',{ascending:false})
   :{data:[],error:null};
  if(transactionResult.error){alert(transactionResult.error.message);return;}
  const transactions=transactionResult.data||[];
  const totalsFor=member=>{
   const tx=transactions.filter(x=>String(x.cancellation_member_id)===String(member.cancellation_member_id));
   return {
    cash:tx.filter(x=>x.transaction_type==='Cash Recovered').reduce((n,x)=>n+Number(x.amount||0),0),
    offset:tx.filter(x=>x.transaction_type==='Future Payment Offset').reduce((n,x)=>n+Number(x.amount||0),0),
    waived:tx.filter(x=>x.transaction_type==='Waived').reduce((n,x)=>n+Number(x.amount||0),0)
   };
  };
  const outstandingFor=member=>{
   const t=totalsFor(member);
   return Math.max(0,Number((Number(member.recoverable_amount||0)-t.cash-t.offset-t.waived).toFixed(2)));
  };
  const totalOutstanding=cancellationMembers.reduce((n,m)=>n+outstandingFor(m),0);
  const allResolved=totalOutstanding<=0.005;
  const nextCaseStatus=allResolved?'Resolved':'Recovery Pending';
  if(caseRow.status!==nextCaseStatus){
   const {error}=await supabase.from('project_cancellation_cases').update({status:nextCaseStatus}).eq('cancellation_id',caseRow.cancellation_id);
   if(!error)caseRow.status=nextCaseStatus;
  }
  const overlay=document.createElement('div');
  overlay.className='modal-backdrop open project-cancellation-backdrop';
  overlay.style.zIndex='12600';
  const renderRows=()=>cancellationMembers.map(m=>{
   const t=totalsFor(m),due=outstandingFor(m);
   return `<tr>
    <td><strong>${esc(memberName(m.member_id))}</strong><small>${esc(m.member_id)}</small></td>
    <td>${advMoney(m.allocated_amount)}</td><td>${advMoney(m.paid_amount)}</td><td>${advMoney(m.recoverable_amount)}</td>
    <td>${advMoney(t.cash)}</td><td>${advMoney(t.offset)}</td><td>${advMoney(t.waived)}</td>
    <td><strong class="${due>0?'project-cancel-due':'project-cancel-settled'}">${advMoney(due)}</strong></td>
    <td>${due>0?`<button class="btn primary" data-record-cancel-settlement="${esc(m.cancellation_member_id)}">Record</button>`:'<span class="pill green">Settled</span>'}</td>
   </tr>`;
  }).join('');
  overlay.innerHTML=`<section class="modal project-cancellation-record-modal" role="dialog" aria-modal="true">
   <div class="project-cancellation-head"><div><span>PROJECT CANCELLATION · AUDIT</span><h2>Cancellation & Reconciliation</h2><p>${esc(project.project_name||'Project')} · ${esc(project.project_code||pid)}</p></div><button type="button" class="btn ghost" data-cancel-record-close>✕</button></div>
   <div class="project-cancellation-record-summary">
    <div><span>Cancellation Date</span><strong>${esc(formatDateDisplay(caseRow.cancelled_at))}</strong></div>
    <div><span>Members</span><strong>${cancellationMembers.length}</strong></div>
    <div><span>Recovery Due</span><strong>${advMoney(totalOutstanding)}</strong></div>
    <div><span>Case Status</span><strong>${esc(caseRow.status||nextCaseStatus)}</strong></div>
   </div>
   <div class="project-cancellation-reason-view"><span>Cancellation Reason</span><p>${esc(caseRow.reason||'—')}</p></div>
   <div class="project-cancellation-section-head"><div><h3>Member Reconciliation</h3><p>Original payment records are retained. Record cash recovery, actual future-payment offsets or approved waivers below.</p></div></div>
   <div class="table-wrap project-cancellation-table-wrap"><table><thead><tr><th>Member</th><th>Allocated</th><th>Paid</th><th>Recovery Target</th><th>Cash Recovered</th><th>Future Offset</th><th>Waived</th><th>Balance</th><th>Action</th></tr></thead><tbody>${renderRows()}</tbody></table></div>
   <div class="project-cancellation-record-footer"><span>${transactions.length} reconciliation transactions recorded</span><button type="button" class="btn ghost" data-cancel-record-close>Close</button></div>
  </section>`;
  document.body.appendChild(overlay);
  const close=()=>overlay.remove();
  overlay.querySelectorAll('[data-cancel-record-close]').forEach(b=>b.addEventListener('click',close));
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  overlay.addEventListener('click',async e=>{
   const button=e.target.closest('[data-record-cancel-settlement]');
   if(!button)return;
   const member=cancellationMembers.find(m=>String(m.cancellation_member_id)===String(button.dataset.recordCancelSettlement));
   if(!member)return;
   const due=outstandingFor(member);
   const layer=document.createElement('div');
   layer.className='modal-backdrop open project-cancellation-settlement-backdrop';
   layer.style.zIndex='12700';
   layer.innerHTML=`<section class="modal project-cancellation-settlement-modal" role="dialog" aria-modal="true">
    <div class="project-cancellation-head"><div><span>MEMBER RECONCILIATION</span><h2>Record Recovery / Adjustment</h2><p>${esc(memberName(member.member_id))} · ${esc(member.member_id)}</p></div><button type="button" class="btn ghost" data-settlement-close>✕</button></div>
    <div class="project-cancellation-alert"><strong>Outstanding: ${advMoney(due)}</strong><p>Record this only after cash has actually been received, a future payment has actually been offset, or an amount has formally been waived.</p></div>
    <form data-cancel-settlement-form>
     <label>Transaction Type<select name="transaction_type" required><option>Cash Recovered</option><option>Future Payment Offset</option><option>Waived</option></select></label>
     <div class="project-cancellation-fields"><label>Amount (BDT)<input type="number" name="amount" min="0.01" max="${due.toFixed(2)}" step="0.01" value="${due.toFixed(2)}" required></label><label>Date<input type="date" name="transaction_date" value="${cancellationLocalDate()}" required></label></div>
     <label>Payment Method (Cash Recovered only)<select name="payment_method"><option value="">Select…</option><option>bKash</option><option>Nagad</option><option>Upay</option><option>Rocket</option><option>Bank</option><option>Hand Cash</option></select></label>
     <label>Transaction ID / Reference (Optional)<input name="transaction_reference" type="text" maxlength="150"></label>
     <label>Note (Optional)<textarea name="notes" rows="2" maxlength="1000"></textarea></label>
     <p class="project-cancellation-error" data-settlement-error hidden></p>
     <div class="modal-actions"><button type="button" class="btn ghost" data-settlement-close>Cancel</button><button type="submit" class="btn primary">Save Reconciliation</button></div>
    </form>
   </section>`;
   document.body.appendChild(layer);
   const closeLayer=()=>layer.remove();
   layer.querySelectorAll('[data-settlement-close]').forEach(x=>x.addEventListener('click',closeLayer));
   layer.addEventListener('click',ev=>{if(ev.target===layer)closeLayer();});
   const settlementForm=layer.querySelector('[data-cancel-settlement-form]');
   settlementForm.addEventListener('submit',async ev=>{
    ev.preventDefault();
    const err=layer.querySelector('[data-settlement-error]');err.hidden=true;err.textContent='';
    const type=settlementForm.elements.transaction_type.value;
    const amount=Number(settlementForm.elements.amount.value);
    if(!Number.isFinite(amount)||amount<=0||amount>due+0.005){err.textContent=`Enter an amount between 0.01 and ${advMoney(due)}.`;err.hidden=false;return;}
    if(type==='Cash Recovered'&&!settlementForm.elements.payment_method.value){err.textContent='Select the method used to receive the recovered cash.';err.hidden=false;return;}
    const save=settlementForm.querySelector('[type="submit"]');save.disabled=true;save.textContent='Saving…';
    const {error}=await supabase.from('project_cancellation_transactions').insert({
     cancellation_member_id:member.cancellation_member_id,transaction_type:type,amount,
     transaction_date:settlementForm.elements.transaction_date.value,
     payment_method:settlementForm.elements.payment_method.value||null,
     transaction_reference:settlementForm.elements.transaction_reference.value.trim()||null,
     notes:settlementForm.elements.notes.value.trim()||null,recorded_by:session.user.id
    });
    if(error){err.textContent=error.message;err.hidden=false;save.disabled=false;save.textContent='Save Reconciliation';return;}
    const current=totalsFor(member);
    const updatedTotals={recovered_amount:current.cash,offset_amount:current.offset,waived_amount:current.waived};
    await supabase.from('project_cancellation_members').update(updatedTotals).eq('cancellation_member_id',member.cancellation_member_id);
    closeLayer();close();await openProjectCancellationRecord(project);
   });
  });
 };

 const openFundWithdrawalManager=p=>{
  const layer=document.createElement('div');layer.className='modal-backdrop open';layer.style.zIndex='14000';
  const projectLabel=`${p.project_name||'Project'} · ${p.project_code||p.project_id||''}`;
  const fmtDate=v=>v?advDateDisplay(v):'—';
  const close=()=>layer.remove();
  const render=()=>{
   const rows=projectWithdrawals(p).sort((a,b)=>String(b.withdrawal_date||'').localeCompare(String(a.withdrawal_date||'')));
   const total=Number(p.total_get_project_bdt||0),done=withdrawnTotal(p),remaining=remainingFund(p),fStatus=fundStatus(p),wStatus=withdrawalStatus(p);
   layer.innerHTML=`<div class="modal" role="dialog" aria-modal="true" style="width:min(980px,96vw);max-height:92vh;overflow:auto;padding:22px"><div class="modal-head"><div><h2 style="margin:0">Fund & Withdrawal Management</h2><small class="muted">${esc(projectLabel)}</small></div><button type="button" class="btn ghost" data-fund-close>✕</button></div>
    <div class="grid kpis" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin:14px 0"><div class="card"><div class="kpi-label">PROJECT FUND</div><div class="kpi-value" style="font-size:18px">${advMoney(total)}</div></div><div class="card"><div class="kpi-label">TOTAL WITHDRAWN</div><div class="kpi-value" style="font-size:18px">${advMoney(done)}</div></div><div class="card"><div class="kpi-label">REMAINING FUND</div><div class="kpi-value" style="font-size:18px">${advMoney(remaining)}</div></div><div class="card"><div class="kpi-label">FUND STATUS</div><div class="kpi-value" style="font-size:16px">${esc(fStatus)}</div></div></div>
    <section class="card" style="margin:12px 0;padding:14px"><h3 style="margin:0 0 10px">Withdrawal Status</h3><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><strong>${esc(wStatus)}</strong><select class="input" id="fund-withdrawal-status" style="max-width:250px"><option ${p.withdrawal_status==='Not Withdrawn'?'selected':''}>Not Withdrawn</option><option ${p.withdrawal_status==='Withdrawal Requested'?'selected':''}>Withdrawal Requested</option><option ${p.withdrawal_status==='Processing'?'selected':''}>Processing</option></select><button class="btn ghost" type="button" data-save-withdrawal-status>Update Status</button></div><small class="muted">Partially Withdrawn / Fully Withdrawn are calculated automatically from recorded withdrawal transactions.</small></section>
    <div class="card-head"><h3 style="margin:0">Withdrawal History</h3><button type="button" class="btn primary" data-add-withdrawal ${remaining<=0.005?'disabled':''}>+ Record Withdrawal</button></div>
    ${rows.length?`<div class="table-wrap"><table><thead><tr><th>Date</th><th>Amount</th><th>Method</th><th>Transaction Reference</th><th>Notes</th><th>Actions</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${fmtDate(r.withdrawal_date)}</td><td><strong>${advMoney(r.amount)}</strong></td><td>${esc(r.payment_method||'—')}</td><td>${esc(r.transaction_reference||'—')}</td><td>${esc(r.notes||'—')}</td><td><button class="btn ghost" data-view-withdrawal="${esc(r.id)}">View</button> <button class="btn ghost" data-edit-withdrawal="${esc(r.id)}">Edit</button> <button class="btn danger" data-delete-withdrawal="${esc(r.id)}">Delete</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No withdrawal records yet.</div>'}
    <div class="modal-actions"><button type="button" class="btn ghost" data-fund-close>Close</button></div></div>`;
   layer.querySelectorAll('[data-fund-close]').forEach(b=>b.onclick=close);
   layer.querySelector('[data-save-withdrawal-status]')?.addEventListener('click',async()=>{
    const next=layer.querySelector('#fund-withdrawal-status').value;
    const {error}=await supabase.from('projects').update({withdrawal_status:next}).eq('id',p.id);
    if(error){alert(`Could not update withdrawal status: ${error.message}`);return;}
    p.withdrawal_status=next;renderProjectPage();render();
   });
   layer.querySelector('[data-add-withdrawal]')?.addEventListener('click',()=>openWithdrawalForm(null));
   layer.querySelectorAll('[data-edit-withdrawal]').forEach(b=>b.onclick=()=>openWithdrawalForm(rows.find(r=>String(r.id)===String(b.dataset.editWithdrawal))));
   layer.querySelectorAll('[data-view-withdrawal]').forEach(b=>b.onclick=()=>{const r=rows.find(x=>String(x.id)===String(b.dataset.viewWithdrawal));if(!r)return;const detail=document.createElement('div');detail.className='modal-backdrop open';detail.style.zIndex='14200';detail.innerHTML=`<div class="modal" role="dialog" aria-modal="true" style="width:min(560px,94vw);padding:20px"><div class="modal-head"><h3 style="margin:0">Withdrawal Details</h3><button class="btn ghost" type="button" data-close-withdrawal-view>✕</button></div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:9px;margin-top:12px">${[['Withdrawal Date',fmtDate(r.withdrawal_date)],['Amount',advMoney(r.amount)],['Method',r.payment_method||'—'],['Transaction Reference',r.transaction_reference||'—'],['Notes',r.notes||'—'],['Recorded At',r.created_at?new Date(r.created_at).toLocaleString():'—']].map(([label,value])=>`<div class="card"><small class="muted">${esc(label)}</small><strong style="display:block;margin-top:5px;overflow-wrap:anywhere">${esc(value)}</strong></div>`).join('')}</div><div class="modal-actions"><button class="btn primary" type="button" data-close-withdrawal-view>Close</button></div></div>`;layer.appendChild(detail);detail.querySelectorAll('[data-close-withdrawal-view]').forEach(x=>x.onclick=()=>detail.remove());detail.addEventListener('click',ev=>{if(ev.target===detail)detail.remove();});});
   layer.querySelectorAll('[data-delete-withdrawal]').forEach(b=>b.onclick=async()=>{const r=rows.find(x=>String(x.id)===String(b.dataset.deleteWithdrawal));if(!r||!confirm(`Delete withdrawal of ${advMoney(r.amount)} dated ${fmtDate(r.withdrawal_date)}?`))return;const {error}=await supabase.from('project_fund_withdrawals').delete().eq('id',r.id);if(error){alert(error.message);return;}const i=withdrawalRows.findIndex(x=>String(x.id)===String(r.id));if(i>=0)withdrawalRows.splice(i,1);renderProjectPage();render();});
  };
  const openWithdrawalForm=record=>{
   const editing=!!record,previous=Number(record?.amount||0),available=remainingFund(p)+previous;
   const formLayer=document.createElement('div');formLayer.className='modal-backdrop open';formLayer.style.zIndex='14100';
   const today=localToday();
   formLayer.innerHTML=`<div class="modal" role="dialog" aria-modal="true" style="width:min(560px,94vw);max-height:90vh;overflow:auto;padding:20px"><div class="modal-head"><h3 style="margin:0">${editing?'Edit':'Record'} Withdrawal</h3><button class="btn ghost" type="button" data-w-close>✕</button></div><form id="fund-withdrawal-form"><div class="notice">Available to withdraw: <strong>${advMoney(available)}</strong></div><label>Withdrawal Date<input name="withdrawal_date" type="date" value="${esc(record?.withdrawal_date||today)}" required></label><label style="margin-top:10px">Amount (BDT)<input name="amount" type="number" min="0.01" max="${available.toFixed(2)}" step="0.01" value="${editing?Number(record.amount).toFixed(2):''}" required></label><label style="margin-top:10px">Withdrawal Method<select name="payment_method" required><option value="">Select method…</option>${['Bank','bKash','Nagad','Rocket','Upay','Cash','Other'].map(x=>`<option ${record?.payment_method===x?'selected':''}>${x}</option>`).join('')}</select></label><label style="margin-top:10px">Transaction ID / Reference (Optional)<input name="transaction_reference" maxlength="160" value="${esc(record?.transaction_reference||'')}"></label><label style="margin-top:10px">Notes (Optional)<textarea name="notes" rows="3">${esc(record?.notes||'')}</textarea></label><p class="form-message" data-w-error></p><div class="modal-actions"><button type="button" class="btn ghost" data-w-close>Cancel</button><button type="submit" class="btn primary">${editing?'Save Changes':'Save Withdrawal'}</button></div></form></div>`;
   layer.appendChild(formLayer);formLayer.querySelectorAll('[data-w-close]').forEach(b=>b.onclick=()=>formLayer.remove());
   formLayer.querySelector('#fund-withdrawal-form').onsubmit=async ev=>{ev.preventDefault();const fd=new FormData(ev.currentTarget),amount=Number(fd.get('amount'));const err=formLayer.querySelector('[data-w-error]');if(!Number.isFinite(amount)||amount<=0||amount>available+0.005){err.textContent=`Amount must be between BDT 0.01 and ${advMoney(available)}.`;return;}const payload={project_uuid:p.id,project_ref:String(p.project_id||p.project_code||p.id),withdrawal_date:fd.get('withdrawal_date'),amount,payment_method:fd.get('payment_method'),transaction_reference:String(fd.get('transaction_reference')||'').trim()||null,notes:String(fd.get('notes')||'').trim()||null,recorded_by:session.user.id};const submit=ev.currentTarget.querySelector('[type="submit"]');submit.disabled=true;submit.textContent='Saving…';const result=editing?await supabase.from('project_fund_withdrawals').update(payload).eq('id',record.id).select().single():await supabase.from('project_fund_withdrawals').insert(payload).select().single();if(result.error){err.textContent=result.error.message;submit.disabled=false;submit.textContent=editing?'Save Changes':'Save Withdrawal';return;}if(editing){const i=withdrawalRows.findIndex(x=>String(x.id)===String(record.id));if(i>=0)withdrawalRows[i]=result.data;}else withdrawalRows.unshift(result.data);formLayer.remove();renderProjectPage();render();};
  };
  document.body.appendChild(layer);render();
 };

 const bindProjectActions=()=>{
   // Dismiss on outside click, Escape, and viewport movement. Manual popovers
   // prevent the browser's automatic light-dismiss from racing the toggle click.
   const closeProjectActionMenus=()=>{
    document.querySelectorAll('.adv-project-actions-popover:popover-open').forEach(menu=>{
     menu.hidePopover();
     const trigger=[...document.querySelectorAll('[data-project-actions-trigger]')].find(x=>x.dataset.projectActionsTrigger===menu.id);
     if(trigger)trigger.setAttribute('aria-expanded','false');
    });
   };
   if(!window.__teamflowProjectActionDismissBound){
    document.addEventListener('pointerdown',ev=>{
     const openMenu=document.querySelector('.adv-project-actions-popover:popover-open');
     if(!openMenu)return;
     const trigger=[...document.querySelectorAll('[data-project-actions-trigger]')].find(x=>x.dataset.projectActionsTrigger===openMenu.id);
     if(openMenu.contains(ev.target)||trigger?.contains(ev.target))return;
     closeProjectActionMenus();
    },true);
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeProjectActionMenus();});
    window.addEventListener('resize',closeProjectActionMenus,{passive:true});
    window.addEventListener('scroll',closeProjectActionMenus,{passive:true,capture:true});
    window.__teamflowProjectActionDismissBound=true;
   }
   document.querySelectorAll('[data-project-actions-trigger]').forEach(trigger=>{
    trigger.setAttribute('aria-haspopup','menu');trigger.setAttribute('aria-expanded','false');
    trigger.onclick=ev=>{
     ev.preventDefault();ev.stopPropagation();
     const menu=document.getElementById(trigger.dataset.projectActionsTrigger);
     if(!menu)return;
     if(menu.matches(':popover-open')){menu.hidePopover();trigger.setAttribute('aria-expanded','false');return;}
     closeProjectActionMenus();
     menu.showPopover();trigger.setAttribute('aria-expanded','true');
     const rect=trigger.getBoundingClientRect();
     const menuRect=menu.getBoundingClientRect();
     const gap=9,edge=12;
     let left=rect.right-menuRect.width;
     left=Math.max(edge,Math.min(left,window.innerWidth-menuRect.width-edge));
     let top=rect.bottom+gap;
     if(top+menuRect.height>window.innerHeight-edge)top=rect.top-menuRect.height-gap;
     top=Math.max(edge,Math.min(top,window.innerHeight-menuRect.height-edge));
     menu.style.left=`${Math.round(left)}px`;
     menu.style.top=`${Math.round(top)}px`;
    };
   });
   document.querySelectorAll('.adv-project-actions-popover').forEach(menu=>{
    menu.querySelectorAll('.adv-project-menu-item').forEach(item=>item.setAttribute('role','menuitem'));
    menu.onclick=ev=>{if(ev.target.closest('.adv-project-menu-item')){
     menu.hidePopover();
     const trigger=[...document.querySelectorAll('[data-project-actions-trigger]')].find(x=>x.dataset.projectActionsTrigger===menu.id);
     if(trigger)trigger.setAttribute('aria-expanded','false');
    }};
   });
   document.querySelectorAll('[data-adv-view]').forEach(b=>{b.onclick=()=>{const p=projects.find(x=>String(x.id)===String(b.dataset.advView));if(p)showProjectDetails(p);};});
   document.querySelectorAll('[data-adv-edit]').forEach(b=>b.onclick=()=>showForm(projects.find(p=>String(p.id)===String(b.dataset.advEdit))||null));
   document.querySelectorAll('[data-fund-manage]').forEach(b=>b.onclick=()=>{const p=projects.find(x=>String(x.id)===String(b.dataset.fundManage));if(p)openFundWithdrawalManager(p);});
   document.querySelectorAll('[data-adv-delete]').forEach(b=>b.onclick=()=>deleteRecord('projects','id',b.dataset.advDelete));
   document.querySelectorAll('[data-adv-cancel]').forEach(b=>b.onclick=()=>{const p=projects.find(x=>String(x.id)===String(b.dataset.advCancel));if(p)openProjectCancellation(p);});
   document.querySelectorAll('[data-adv-cancellation-view]').forEach(b=>b.onclick=()=>{const p=projects.find(x=>String(x.id)===String(b.dataset.advCancellationView));if(p)openProjectCancellationRecord(p);});
  };bindProjectActions();
 renderProjectPage();
 $('#adv-search').oninput=e=>{projectSearchQuery=e.target.value.toLowerCase();projectCurrentPage=1;renderProjectPage();};
 $('#adv-project-rows').onchange=e=>{projectPageSize=Number(e.target.value)||10;projectCurrentPage=1;renderProjectPage();};
 $('#adv-project-prev').onclick=()=>{projectCurrentPage=Math.max(1,projectCurrentPage-1);renderProjectPage();};
 $('#adv-project-next').onclick=()=>{projectCurrentPage++;renderProjectPage();};

 const projectExportColumns=[
  ['S/N',p=>serialLabels.get(String(p.id))||`${projectYear(p)}-01`],
  ['Project',p=>p.project_name],['Project Code',p=>p.project_code],['Project ID',p=>p.project_id],['Assigned Workers',p=>[...new Set([...projectAssignments(p).map(a=>a.member_id),...projectAllocations(p).map(w=>w.member_id)].filter(Boolean))].map(memberName).join(', ')],['Worker IDs',p=>[...new Set([...projectAssignments(p).map(a=>a.member_id),...projectAllocations(p).map(w=>w.member_id)].filter(Boolean))].join(', ')],
  ['G Code',p=>p.g_code],['Status',p=>p.status],['Payment Status',p=>projectPaymentWeather(p)],
  ['Project Type',p=>p.project_type],['Project From',p=>p.source_platform],['Category',p=>p.category],
  ['Client',p=>p.client_name],['Platform Link',p=>p.platform_link],['Related Links',p=>p.related_links],
  ['USD Price',p=>p.price_usd],['Net Get (BDT)',p=>p.status==='Cancelled'?0:p.total_get_project_bdt],
  ['Worker Cost (BDT)',p=>p.status==='Cancelled'?0:p.total_payment_bdt],
  ['My Income (BDT)',p=>p.status==='Cancelled'?0:p.my_income_bdt],
  ['Start Date',p=>p.start_date],['End Date',p=>p.end_date],['Fund Clearance Date',p=>p.fund_clearance_date],['Fund Status',p=>fundStatus(p)],['Withdrawal Status',p=>withdrawalStatus(p)],['Total Withdrawn (BDT)',p=>withdrawnTotal(p)],['Remaining Fund (BDT)',p=>remainingFund(p)],['Created At',p=>p.created_at],['Updated At',p=>p.updated_at]
 ];
 const rowsForObjects=(rows,columns)=>[columns.map(c=>c[0]),...rows.map(row=>columns.map(c=>c[1](row)??''))];
 const xmlEscape=value=>String(value&&typeof value==='object'?JSON.stringify(value):value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
 const buildExcelWorkbook=sheets=>{
  const sheetXml=sheets.map((sheet,index)=>`<Worksheet ss:Name="${xmlEscape(String(sheet.name).slice(0,31))}"><Table>${sheet.rows.map((row,r)=>`<Row>${row.map(value=>`<Cell><Data ss:Type="${typeof value==='number'&&Number.isFinite(value)?'Number':'String'}">${xmlEscape(value)}</Data></Cell>`).join('')}</Row>`).join('')}</Table></Worksheet>`).join('');
  return `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">${sheetXml}</Workbook>`;
 };
 const loadCompleteProjectExport=async()=>{
  const refs=[...new Set(projects.flatMap(p=>[p.project_id,p.project_code,p.id]).filter(v=>v!==null&&v!==undefined&&String(v).trim()!=='').map(String))];
  const projectIds=[...new Set(projects.map(p=>String(p.project_id||p.project_code||p.id)).filter(Boolean))];
  const assignmentIds=[...new Set(assignments.map(a=>a.assignment_id).filter(Boolean).map(String))];
  const allocationIds=[...new Set(workerPays.map(w=>w.id).filter(Boolean).map(String))];
  const queryIn=(table,column,values)=>values.length?supabase.from(table).select('*').in(column,values).limit(10000):Promise.resolve({data:[],error:null});
  const requests=await Promise.all([
   queryIn('delivery_submissions','assignment_id',assignmentIds),
   queryIn('tasks','project_id',refs),
   queryIn('work_logs','project_id',refs),
   queryIn('payments','project_id',refs),
   queryIn('project_member_payment_details','project_id',refs),
   queryIn('project_worker_payment_transactions','worker_payment_id',allocationIds),
   queryIn('project_cancellation_cases','project_id',refs)
  ]);
  const failed=requests.find(r=>r.error);if(failed)throw failed.error;
  const [submissions,tasksByProject,workLogsByProject,payments,memberPaymentDetails,workerPaymentTransactions,cancellationCases]=requests.map(r=>r.data||[]);
  const [tasksByAssignment,workLogsByAssignment]=await Promise.all([
   queryIn('tasks','assignment_id',assignmentIds),
   queryIn('work_logs','assignment_id',assignmentIds)
  ]);
  const uniqueRows=rows=>[...new Map(rows.map(row=>[String(row.id||row.task_id||row.work_log_id||row.assignment_id||JSON.stringify(row)),row])).values()];
  const tasks=uniqueRows([...tasksByProject,...(tasksByAssignment.data||[])]);
  const workLogs=uniqueRows([...workLogsByProject,...(workLogsByAssignment.data||[])]);
  if(tasksByAssignment.error)throw tasksByAssignment.error;
  if(workLogsByAssignment.error)throw workLogsByAssignment.error;
  const cancellationIds=cancellationCases.map(x=>x.cancellation_id).filter(Boolean).map(String);
  const cancellationMembersResult=await queryIn('project_cancellation_members','cancellation_id',cancellationIds);
  if(cancellationMembersResult.error)throw cancellationMembersResult.error;
  const cancellationMembers=cancellationMembersResult.data||[];
  const cancellationMemberIds=cancellationMembers.map(x=>x.cancellation_member_id).filter(Boolean).map(String);
  const cancellationTransactionsResult=await queryIn('project_cancellation_transactions','cancellation_member_id',cancellationMemberIds);
  if(cancellationTransactionsResult.error)throw cancellationTransactionsResult.error;
  const cancellationTransactions=cancellationTransactionsResult.data||[];
  const memberIds=[...new Set([...assignments.map(x=>x.member_id),...workerPays.map(x=>x.member_id),...payments.map(x=>x.member_id),...memberPaymentDetails.map(x=>x.member_id)].filter(Boolean).map(String))];
  const relatedMembers=members.filter(m=>memberIds.includes(String(m.member_id)));
  const projectSheets=[
   {name:'Projects',rows:rowsForObjects(projects,projectExportColumns)},
   {name:'Fund Withdrawals',rows:rowsForObjects(withdrawalRows,Object.keys(withdrawalRows[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Members',rows:rowsForObjects(relatedMembers,Object.keys(relatedMembers[0]||{}).map(k=>[k,m=>m[k]]))},
   {name:'Assignments',rows:rowsForObjects(assignments,Object.keys(assignments[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Worker Payments',rows:rowsForObjects(workerPays,Object.keys(workerPays[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Payment Transactions',rows:rowsForObjects(workerPaymentTransactions,Object.keys(workerPaymentTransactions[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Member Payment Details',rows:rowsForObjects(memberPaymentDetails,Object.keys(memberPaymentDetails[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Payments',rows:rowsForObjects(payments,Object.keys(payments[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Deliveries',rows:rowsForObjects(submissions,Object.keys(submissions[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Tasks',rows:rowsForObjects(tasks,Object.keys(tasks[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Work Logs',rows:rowsForObjects(workLogs,Object.keys(workLogs[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Cancellation Cases',rows:rowsForObjects(cancellationCases,Object.keys(cancellationCases[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Cancellation Members',rows:rowsForObjects(cancellationMembers,Object.keys(cancellationMembers[0]||{}).map(k=>[k,r=>r[k]]))},
   {name:'Cancellation Transactions',rows:rowsForObjects(cancellationTransactions,Object.keys(cancellationTransactions[0]||{}).map(k=>[k,r=>r[k]]))}
  ].filter(s=>s.rows.length>1);
  return projectSheets;
 };
 const makeProjectPdf=async()=>{
  const scope=$('#adv-export-scope').value;
  const sheets=scope==='projects'?[{name:'Projects',rows:rowsForObjects(projects,projectExportColumns)}]:await loadCompleteProjectExport();
  if(!sheets.some(s=>s.rows.length>1)){alert('There are no project records to export.');return;}
  const win=window.open('','_blank');if(!win){alert('Please allow pop-ups to export PDF.');return;}
  const html=sheets.map(sheet=>`<section><h2>${xmlEscape(sheet.name)}</h2><table><thead><tr>${sheet.rows[0].map(x=>`<th>${xmlEscape(x)}</th>`).join('')}</tr></thead><tbody>${sheet.rows.slice(1).map(row=>`<tr>${row.map(v=>`<td>${xmlEscape(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`).join('');
  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Project Export</title><style>body{font:10px Arial,sans-serif;color:#182235;padding:20px}h1{font-size:20px}h2{font-size:15px;margin:24px 0 8px}table{width:100%;border-collapse:collapse;table-layout:auto;margin-bottom:20px}th,td{border:1px solid #cbd5e1;padding:5px;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{background:#edf2f7}section{page-break-inside:auto}tr{page-break-inside:avoid}@media print{section{page-break-before:always}section:first-of-type{page-break-before:auto}}</style></head><body><h1>${scope==='projects'?'Projects Only':'Complete Project Details'}</h1><p>Exported: ${new Date().toLocaleString()}</p>${html}<script>window.onload=()=>window.print();<\/script></body></html>`);
  win.document.close();
 };
 const makeProjectExcel=async()=>{
  const scope=$('#adv-export-scope').value;
  const sheets=scope==='projects'?[{name:'Projects',rows:rowsForObjects(projects,projectExportColumns)}]:await loadCompleteProjectExport();
  if(!sheets.some(s=>s.rows.length>1)){alert('There are no project records to export.');return;}
  const blob=new Blob([buildExcelWorkbook(sheets)],{type:'application/vnd.ms-excel;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;
  a.download=scope==='projects'?'projects-only.xls':'complete-project-details.xls';
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
 };
 const runProjectExport=async kind=>{
  const button=$(`#adv-export-${kind}`);if(button.disabled)return;
  const original=button.textContent;button.disabled=true;button.textContent='Preparing…';
  try{if(kind==='pdf')await makeProjectPdf();else await makeProjectExcel();}
  catch(error){console.error('Project export failed:',error);alert(`Export failed: ${error.message||error}`);}
  finally{button.disabled=false;button.textContent=original;}
 };
 $('#adv-export-pdf').onclick=()=>runProjectExport('pdf');
 $('#adv-export-excel').onclick=()=>runProjectExport('excel');

 if($('#add-record'))$('#add-record').onclick=()=>showForm(null);
 async function showForm(edit){
  const projectRefs=edit?[edit.project_id,edit.project_code,edit.id].filter(v=>v!==null&&v!==undefined&&String(v)!=='').map(String):[];
  const key=edit?(edit.project_id||edit.project_code||edit.id):null, oldA=edit?assignments.filter(a=>projectRefs.includes(String(a.project_id))):[],oldW=edit?workerPays.filter(w=>projectRefs.includes(String(w.project_id))):[];
  const selected=[...new Set([...oldA.map(a=>a.member_id),...oldW.map(w=>w.member_id)].filter(Boolean).map(String))], val=k=>edit?.[k]??'';
  const groups=[
   {title:'Project Information',className:'adv-section-info',fields:['project_name','project_code','g_code','project_type','source_platform','category','project_link','related_links','start_date','end_date','fund_clearance_date','payment_timespan']},
   {title:'Price, Commission & Promotion',className:'adv-section-pricing',subgroups:[
    {title:'Project Price & Bonus',fields:['price_usd','price_after_commission_usd','bonus_usd','bonus_after_commission_usd']},
    {title:'Commission & Promotion',fields:['commission_percent','deduct_for_promote_percent','promote_deduct_price_usd','promote_deduct_bonus_usd','usd_to_bdt_rate','total_get_project_bdt']}
   ]},
   {title:'Payment Entitlement',className:'adv-section-entitlement',fields:['payment_percent','payment_should_bdt','bonus_percent','bonus_should_bdt','main_bonus_should_bdt']},
   {title:'Object Payment',className:'adv-section-object',headerFields:['total_objects'],subgroups:[
    {title:'Type I',objectType:true,fields:['type_i_count','type_i_rate_bdt','type_i_total_bdt']},
    {title:'Type II',objectType:true,fields:['type_ii_count','type_ii_rate_bdt','type_ii_total_bdt']},
    {title:'Type III',objectType:true,fields:['type_iii_count','type_iii_rate_bdt','type_iii_total_bdt']},
    {title:'Type IV',objectType:true,fields:['type_iv_count','type_iv_rate_bdt','type_iv_total_bdt']},
    {title:'Type V',objectType:true,fields:['type_v_count','type_v_rate_bdt','type_v_total_bdt']}
   ],footerFields:['fixed_payment_bdt','bonus_payment_bdt']},
   {title:'Project Financial Summary',className:'adv-section-summary',fields:['total_payment_bdt','provide_percent','my_income_bdt']}
  ];
  const byKey=new Map(advProjectFields.map(f=>[f[0],f]));
  const renderAdvField=k=>{const f=byKey.get(k),computed=f[3]==='computed';return `<label class="adv-field">${f[1]}${f[2]==='select'?`<select name="${k}"><option value="">Select…</option>${f[3].map(o=>`<option ${String(val(k))===o?'selected':''}>${o}</option>`).join('')}</select>`:f[2]==='textarea'?`<textarea name="${k}" rows="2">${esc(val(k))}</textarea>`:f[2]==='date'?`<div class="adv-date-wrap" style="display:flex;gap:6px;align-items:center"><input name="${k}" type="text" inputmode="numeric" placeholder="DD/MM/YYYY" value="${esc(advDateDisplay(val(k)))}" maxlength="10" class="adv-date-input" style="flex:1"><button type="button" class="btn ghost adv-date-open" aria-label="Open calendar" title="Open calendar">▣</button><input type="date" class="adv-native-date" value="${esc(String(val(k)||'').slice(0,10))}" aria-label="Choose date" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none"></div>`:`<input name="${k}" type="${f[2]}" step="any" value="${esc(val(k))}" ${computed?'readonly':''}>`}</label>`;};
  $('#adv-form-host').innerHTML=`<style>
    .adv-modal-backdrop{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(15,23,42,.62);overflow-y:auto}
    .adv-project-modal{width:min(1160px,96vw);max-height:92vh;overflow-y:auto;overscroll-behavior:contain;scroll-behavior:auto;margin:0!important;padding:24px;border-radius:16px;box-shadow:0 24px 70px rgba(0,0,0,.30)}
    .adv-modal-backdrop .adv-project-modal .card-head{position:sticky;top:-24px;z-index:3;background:#fff;padding:4px 0 14px}
    .adv-form-section{margin:18px 0;padding:18px;border:1px solid #e5eaf2;border-radius:14px;background:#fff}
    .adv-form-section>h3{font-size:16px;margin:0 0 14px;color:#172b4d}
    .adv-field-subgroup{margin-top:10px;padding:14px;border:1px solid #eef1f6;border-radius:11px;background:#fbfcfe}
    .adv-field-subgroup h4{font-size:13px;margin:0 0 12px;color:#475569}
    .adv-status-panel{display:grid;grid-template-columns:minmax(180px,.85fr) minmax(260px,1.4fr);gap:16px;align-items:center;margin:14px 0 18px;padding:18px 20px;border:2px solid #d97706;border-left:7px solid #d97706;border-radius:14px;background:linear-gradient(110deg,#fff7df,#fffdf6)}
    .adv-status-panel h3{margin:0 0 5px;font-size:17px;color:#7c2d12}
    .adv-status-panel p{margin:0;color:#92400e;font-size:12px}
    .adv-status-label{display:inline-flex;align-items:center;gap:6px;margin-bottom:7px;font-size:10px;font-weight:800;letter-spacing:.09em;color:#9a3412}
    .adv-status-panel select{font-size:15px;font-weight:700;border:2px solid #d97706;background:#fff;min-height:46px}
    .adv-section-pricing{border-color:#cbd5e1;background:#fbfdff}
    .adv-section-pricing .adv-field-subgroup{background:#fff}
    .adv-section-object{border-color:#bfdbfe;background:#f8fbff}
    .adv-object-header{width:50%;max-width:520px;margin:0 auto 16px;display:flex;justify-content:center;text-align:center}
    .adv-object-header .adv-field{display:block;width:100%;text-align:center;font-weight:700}
    .adv-object-header .adv-field input{width:100%;box-sizing:border-box;text-align:center;font-size:17px;font-weight:800;background:#fff;border:2px solid #93c5fd}
    @media(max-width:700px){.adv-object-header{width:100%;max-width:none}}
    .adv-object-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .adv-object-total{grid-column:1 / -1;width:50%;max-width:520px;justify-self:center;margin-inline:auto;display:flex;flex-direction:column;align-items:center;text-align:center}
    .adv-object-total .adv-field{display:block;width:100%;text-align:center}
    .adv-object-total .adv-field input{display:block;width:100%;box-sizing:border-box;text-align:center;margin-inline:auto}
    .adv-object-footer{margin-top:16px;padding:14px;border:1px solid #bfdbfe;border-radius:10px;background:#fff;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .adv-object-footer .adv-field{min-width:0}
    @media(max-width:700px){.adv-object-footer{grid-template-columns:1fr}}
    @media(max-width:700px){.adv-object-fields{grid-template-columns:1fr}.adv-object-total{grid-column:1;width:100%;max-width:none;justify-self:stretch}.adv-object-total .adv-field input{width:100%}}
    .adv-temporary-workers{display:grid;gap:8px;margin-top:10px}
    .adv-temp-worker-card{display:grid;grid-template-columns:1fr 1fr auto;gap:10px;align-items:end;padding:12px;border:1px solid #f1d29a;border-radius:10px;background:#fffbeb}
    .adv-temp-worker-card .adv-temp-heading{grid-column:1 / -1;display:flex;justify-content:space-between;align-items:center;gap:8px;color:#92400e;font-size:12px;font-weight:800}
    .adv-temp-worker-card label{display:block;font-size:11px;color:#475569;font-weight:600}
    .adv-temp-worker-card input{margin-top:5px;background:#fff}
    .adv-temp-worker-remove{white-space:nowrap}
    .adv-temp-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end}
    .adv-temp-actions{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px}
    .adv-temp-confirmed{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px;padding:10px 12px;border:1px solid #bbf7d0;border-radius:8px;background:#f0fdf4}
    .adv-temp-confirmed[hidden],.adv-temp-fields[hidden],.adv-temp-actions[hidden]{display:none!important}
    .adv-temp-confirmed>div{display:flex;flex-direction:column;gap:3px;min-width:0}
    .adv-temp-confirmed strong{font-size:13px;color:#166534;overflow-wrap:anywhere}
    .adv-temp-confirmed small{font-size:11px;color:#64748b}
    .adv-temp-worker-card.is-submitted{background:#f7fdf8;border-color:#bbf7d0}

    @media(max-width:700px){.adv-temp-worker-card{grid-template-columns:1fr}.adv-temp-worker-card .adv-temp-heading{grid-column:1}}
    .adv-worker-picker{position:relative;margin-top:8px}
    .adv-worker-picker-toggle{width:100%;min-height:46px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border:1px solid #cbd5e1;border-radius:9px;background:#fff;color:#1f2937;text-align:left;font-size:13px;font-weight:600;cursor:pointer}
    .adv-worker-picker-toggle:focus{outline:3px solid rgba(59,130,246,.16);border-color:#3b82f6}
    .adv-worker-picker-chevron{color:#64748b;font-size:17px}
    .adv-worker-picker-panel{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:20;padding:12px;border:1px solid #cbd5e1;border-radius:12px;background:#fff;box-shadow:0 16px 38px rgba(15,23,42,.16);max-height:360px;overflow:hidden;display:flex;flex-direction:column}
    .adv-worker-picker-panel[hidden],.adv-worker-option[hidden],.adv-worker-no-results[hidden]{display:none!important}
    .adv-worker-search{width:100%;margin-bottom:10px}
    .adv-worker-selected{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
    .adv-worker-selected:empty{display:none}
    .adv-worker-selected-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 8px;border-radius:20px;background:#eff6ff;color:#1d4ed8;font-size:11px;font-weight:700}
    .adv-worker-selected-chip button{border:0;background:transparent;color:#1d4ed8;font-size:14px;line-height:1;cursor:pointer;padding:0 1px}
    .adv-worker-options-scroll{display:block;flex:0 0 220px;height:220px;min-height:120px;max-height:220px;min-width:0;overflow-y:scroll!important;overflow-x:hidden;overscroll-behavior-y:contain;touch-action:pan-y;scrollbar-gutter:stable;border:1px solid #e2e8f0;border-radius:9px;background:#fff;padding:6px 8px 6px 6px}
    .adv-worker-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:max-content;align-content:start;gap:5px;margin:0;min-height:100%;overflow:visible}
    .adv-worker-option{display:flex;align-items:center;gap:9px;padding:9px 10px;border:1px solid #edf0f5;border-radius:8px;background:#fff;cursor:pointer;min-width:0}
    .adv-worker-option.is-selected{border-color:#bfdbfe;background:#f5f9ff}
    .adv-worker-option input{width:auto;flex:0 0 auto;margin:0}
    .adv-worker-option span{display:flex;flex-direction:column;gap:2px;min-width:0}
    .adv-worker-option strong{font-size:12px;color:#1f2937;overflow-wrap:anywhere}
    .adv-worker-option small{font-size:10px;color:#64748b;overflow-wrap:anywhere}
    .adv-worker-options-scroll::-webkit-scrollbar{width:13px}
    .adv-worker-options-scroll::-webkit-scrollbar-track{background:#e2e8f0;border-radius:8px}
    .adv-worker-options-scroll::-webkit-scrollbar-thumb{background:#64748b;border:3px solid #e2e8f0;border-radius:8px}
    .adv-worker-options-scroll{scrollbar-width:auto;scrollbar-color:#64748b #e2e8f0}
    .adv-worker-no-results{padding:14px;text-align:center;color:#64748b;font-size:12px}
    @media(max-width:700px){.adv-worker-options{grid-template-columns:1fr}.adv-worker-options-scroll{flex-basis:180px;height:180px;max-height:180px;min-height:100px}.adv-worker-picker-panel{max-height:300px}}
    .adv-worker-object-card{margin:14px 0;padding:16px;border:1px solid #dbe4f0;border-radius:14px;background:#fff}
    .adv-worker-object-head{display:flex;justify-content:space-between;align-items:center;gap:14px;padding-bottom:12px;border-bottom:1px solid #edf1f6;margin-bottom:12px}
    .adv-worker-object-head h4{margin:0 0 4px;font-size:15px;color:#172b4d}
    .adv-worker-object-head small{color:#64748b}
    .adv-worker-object-assigned{text-align:right;display:flex;flex-direction:column;gap:4px}
    .adv-worker-object-assigned span,.adv-worker-object-footer span{font-size:11px;color:#64748b}
    .adv-worker-object-assigned strong,.adv-worker-object-footer strong{font-size:18px;color:#1d4ed8}
    .adv-worker-object-types{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .adv-worker-object-section-label{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0 8px}
    .adv-worker-object-section-label strong{font-size:13px;color:#334155}
    .adv-worker-object-section-label span{font-size:10px;color:#718096;text-align:right}
    .adv-worker-fixed-bonus-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch;gap:12px;margin-top:12px;padding:12px;border:1px solid #dbe6f4;border-radius:10px;background:#fbfdff}
    .adv-worker-fixed-bonus-row label{display:grid;grid-template-rows:36px 42px;align-content:start;align-items:stretch;gap:0;font-size:11px;line-height:1.25;font-weight:650;color:#4b5b70;min-width:0;min-height:78px}
    .adv-worker-fixed-bonus-row input{display:block;width:100%;height:42px;min-width:0;min-height:42px;box-sizing:border-box;background:#fff;margin:0}
    .adv-worker-fixed-bonus-row input::placeholder{color:#a0acba;font-weight:400}
    @media(max-width:480px){.adv-worker-fixed-bonus-row{grid-template-columns:1fr}.adv-worker-object-section-label{align-items:flex-start;flex-direction:column}.adv-worker-object-section-label span{text-align:left}}

    .adv-worker-type-subgroup{padding:12px;border:1px solid #e8edf5;border-radius:10px;background:#f8fbff}
    .adv-worker-type-subgroup h5{margin:0 0 10px;font-size:13px;color:#334155}
    .adv-worker-type-inputs{display:grid;grid-template-columns:1fr 1fr;gap:9px}
    .adv-worker-type-total{grid-column:1 / -1;width:50%;justify-self:center;text-align:center}
    .adv-worker-type-total input{text-align:center;font-weight:700}
    .adv-worker-object-footer{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:16px;margin-top:12px;padding:12px 14px;border-radius:10px;background:#eff6ff}
    .adv-worker-object-footer.adv-worker-object-footer-total-only{grid-template-columns:1fr;justify-items:center}
    .adv-worker-object-footer.adv-worker-object-footer-total-only>div{width:100%;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px}

    .adv-worker-object-footer>div:last-child{text-align:center;display:flex;flex-direction:column;gap:4px}
    .adv-worker-object-footer input{background:#fff}
    .adv-worker-legacy-hint{padding:9px 11px;background:#fff7df;border-radius:8px;color:#92400e}
    @media(max-width:700px){.adv-worker-object-head{align-items:flex-start;flex-direction:column}.adv-worker-object-types{grid-template-columns:1fr}.adv-worker-type-total{width:100%}.adv-worker-object-footer{grid-template-columns:1fr}}
    .adv-section-summary{border:2px solid #2563eb;background:#eff6ff}
    .adv-section-summary>h3{color:#1d4ed8}
    .adv-section-summary .adv-field{font-weight:700}
    .adv-section-summary input{font-weight:800;font-size:16px;background:#fff;border-color:#93c5fd}
    .adv-form-section .form-grid{gap:12px}
    @media(max-width:700px){.adv-modal-backdrop{padding:8px;align-items:flex-start}.adv-project-modal{width:100%;max-height:calc(100vh - 16px);padding:14px}.adv-modal-backdrop .adv-project-modal .card-head{top:-14px}.adv-status-panel{grid-template-columns:1fr}.adv-form-section{padding:12px}}
   </style><div class="adv-modal-backdrop" id="adv-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="adv-modal-title"><form id="adv-project-form" class="card adv-project-modal"><div class="card-head"><h3 id="adv-modal-title" tabindex="-1">${edit?'Edit':'Create'} Advanced Project</h3><button type="button" class="btn ghost" id="adv-cancel">Close</button></div>
   <div class="form-grid"><label>Year<select name="serial_year" id="adv-serial-year">${[2026,2027,2028,2029,2030].map(y=>`<option value="${y}" ${String(edit&&[2026,2027,2028,2029,2030].includes(projectYear(edit))?projectYear(edit):2027)===String(y)?'selected':''}>${y}</option>`).join('')}</select></label></div>
   <section class="adv-status-panel"><div><div class="adv-status-label">IMPORTANT PROJECT CONTROL</div><h3>Project Status</h3><p>This status controls the project's workflow position and status-based sorting.</p></div><div><label style="font-weight:700">Current Project Status<select name="status"><option value="">Select Project Status…</option>${['Planned','Ongoing','On Hold','Completed','Cancelled'].map(o=>`<option value="${o}" ${String(val('status')||'')===o?'selected':''}>${o}</option>`).join('')}</select></label></div></section>
   <div class="notice">Commission is deducted from both Project Price and Bonus. Promotion deduction is then applied to both net values. Promotion deduction on Project Price is calculated from the original Project Price before commission. Bonus promotion deduction is calculated from the original Bonus amount.</div>
   ${groups.map(group=>`<section class="adv-form-section ${group.className}"><h3>${group.title}</h3>${group.headerFields?`<div class="adv-object-header">${group.headerFields.map(renderAdvField).join('')}</div>`:''}${group.subgroups?group.subgroups.map(sub=>`<div class="adv-field-subgroup"><h4>${sub.title}</h4>${sub.objectType?`<div class="adv-object-fields"><div>${renderAdvField(sub.fields[0])}</div><div>${renderAdvField(sub.fields[1])}</div><div class="adv-object-total">${renderAdvField(sub.fields[2])}</div></div>`:`<div class="form-grid">${sub.fields.map(renderAdvField).join('')}</div>`}</div>`).join('')+(group.footerFields?`<div class="form-grid adv-object-footer">${group.footerFields.map(renderAdvField).join('')}</div>`:''):`<div class="form-grid">${group.fields.map(renderAdvField).join('')}</div>`}</section>`).join('')}
   <section class="adv-form-section"><h3>Assigned Workers & Payment Distribution</h3><label>Distribution method<select name="distribution_mode" id="adv-distribution"><option value="equal">Equal distribution</option><option value="individual">Individual Object Payment</option></select></label><div class="adv-worker-picker" id="adv-worker-picker">
     <button type="button" class="adv-worker-picker-toggle" id="adv-worker-picker-toggle" aria-expanded="false" aria-controls="adv-worker-picker-panel"><span id="adv-worker-picker-label">Select team members</span><span class="adv-worker-picker-chevron">▾</span></button>
     <div class="adv-worker-picker-panel" id="adv-worker-picker-panel" hidden>
      <input type="search" id="adv-worker-search" class="adv-worker-search" placeholder="Search by member name or ID…">
      <div class="adv-worker-selected" id="adv-worker-selected"></div>
      <div class="adv-worker-options-scroll" id="adv-worker-options-scroll"><div class="adv-worker-options form-grid" id="adv-workers">${[...members].sort((a,b)=>String(a.full_name||'').localeCompare(String(b.full_name||''))).map(m=>`<label class="adv-worker-option" data-worker-temporary="${isTemporaryWorker(m)?'true':'false'}" data-worker-search="${esc(`${memberDisplayLabel(m)} ${m.member_id||''} ${m.phone||''}`.toLowerCase())}"><input type="checkbox" name="worker_ids" value="${esc(m.member_id)}" ${selected.includes(m.member_id)?'checked':''}> <span><strong>${esc(memberDisplayLabel(m))}</strong><small>${esc(m.member_id)}</small></span></label>`).join('')}</div></div>
      <div class="adv-worker-no-results" id="adv-worker-no-results" hidden>No matching team members.</div>
     </div>
    </div><div id="adv-temporary-workers" class="adv-temporary-workers"></div><div id="adv-individual-amounts" class="form-grid"></div><p class="muted">Equal: the worker payment pool is divided evenly. Individual Object Payment is optional: enter Type I–V counts/rates and/or Fixed Payment and Bonus for each member as applicable. Leave any fields blank when not needed. Worker totals are calculated automatically and combined allocations cannot exceed the project payment pool.</p></section>
   <div class="modal-actions"><button type="submit" class="btn primary">${edit?'Save changes':'Create project'}</button><span id="adv-form-message" class="form-message"></span></div></form></div>`;
  const form=$('#adv-project-form'),fill=()=>{const c=calcAdvProject(new FormData(form));Object.entries(c).forEach(([k,v])=>{if(form.elements[k])form.elements[k].value=Number(v).toFixed(2);});};
  const workerPicker=$('#adv-worker-picker'),workerPickerToggle=$('#adv-worker-picker-toggle'),workerPickerPanel=$('#adv-worker-picker-panel'),workerSearch=$('#adv-worker-search'),workerOptions=$('#adv-workers'),workerSelected=$('#adv-worker-selected'),workerPickerLabel=$('#adv-worker-picker-label'),workerNoResults=$('#adv-worker-no-results'),tempWorkerHost=$('#adv-temporary-workers');
  const temporaryDrafts=new Map(),workerObjectDrafts=new Map();let temporaryDraftCounter=0,updateAmounts=()=>{};
  const makeTemporaryDraftId=()=>`TEMP-DRAFT-${Date.now()}-${++temporaryDraftCounter}`;
  const draftWorkerLabel=d=>`Temporary Member (${d.name.trim()||'Name required'}${d.phone.trim()?`-${d.phone.trim()}`:''})`;
  const renderWorkerPicker=()=>{
   const options=[...workerOptions.querySelectorAll('.adv-worker-option')];
   const chosen=options.filter(option=>option.querySelector('input[name="worker_ids"]').checked);
   const query=String(workerSearch.value||'').trim().toLowerCase();
   options.sort((a,b)=>{
    // Temporary Members always have lowest priority and remain at the bottom,
    // even when selected. Selected-member chips remain displayed separately above.
    const at=a.dataset.workerTemporary==='true'?1:0;
    const bt=b.dataset.workerTemporary==='true'?1:0;
    if(at!==bt)return at-bt;
    const ac=a.querySelector('input[name="worker_ids"]').checked?0:1;
    const bc=b.querySelector('input[name="worker_ids"]').checked?0:1;
    if(ac!==bc)return ac-bc;
    return a.querySelector('strong').textContent.localeCompare(b.querySelector('strong').textContent);
   }).forEach(option=>{
    workerOptions.appendChild(option);
    option.hidden=!!query&&!option.dataset.workerSearch.includes(query);
    option.classList.toggle('is-selected',option.querySelector('input[name="worker_ids"]').checked);
   });
   workerSelected.innerHTML=chosen.map(option=>{
    const input=option.querySelector('input[name="worker_ids"]');
    return `<span class="adv-worker-selected-chip">${esc(option.querySelector('strong').textContent)}<button type="button" data-worker-unselect="${esc(input.value)}" aria-label="Remove ${esc(option.querySelector('strong').textContent)}">×</button></span>`;
   }).join('');
   workerPickerLabel.textContent=chosen.length?`${chosen.length} member${chosen.length===1?'':'s'} selected`:'Select team members';
   workerNoResults.hidden=options.some(option=>!option.hidden);
  };
  const removeTemporaryWorker=id=>{
   temporaryDrafts.delete(id);
   tempWorkerHost.querySelector(`[data-temp-worker-editor="${id}"]`)?.remove();
   workerOptions.querySelector(`[data-temp-draft="${id}"]`)?.remove();
   renderWorkerPicker();updateAmounts();
  };
  const addTemporaryWorker=()=>{
   const id=makeTemporaryDraftId(),draft={id,name:'',phone:'',submitted:false,normalizedPhone:''};temporaryDrafts.set(id,draft);
   const editor=document.createElement('div');editor.className='adv-temp-worker-card';editor.dataset.tempWorkerEditor=id;
   editor.innerHTML=`<div class="adv-temp-heading"><span>Temporary Member #${temporaryDraftCounter}</span><button type="button" class="btn ghost adv-temp-worker-remove" data-temp-remove="${esc(id)}">Remove</button></div><div class="adv-temp-fields" data-temp-fields="${esc(id)}"><label>Member Name<input type="text" data-temp-name="${esc(id)}" placeholder="Enter temporary member name" required></label><label>Mobile Number<input type="tel" data-temp-phone="${esc(id)}" placeholder="01XXXXXXXXX" inputmode="numeric" maxlength="14" required></label></div><div class="adv-temp-actions" data-temp-actions="${esc(id)}"><div class="muted">This temporary worker will be saved separately for this project.</div><button type="button" class="btn primary" data-temp-submit="${esc(id)}">Submit</button></div><div class="adv-temp-confirmed" data-temp-confirmed="${esc(id)}" hidden><div><strong data-temp-confirmed-name></strong><small data-temp-confirmed-phone></small></div><button type="button" class="btn ghost" data-temp-edit="${esc(id)}">Edit</button></div>`;
   tempWorkerHost.appendChild(editor);
   const option=document.createElement('label');option.className='adv-worker-option is-selected';option.dataset.tempDraft=id;option.dataset.workerTemporary='true';option.dataset.workerSearch='temporary member';
   option.innerHTML=`<input type="checkbox" name="worker_ids" checked value="${esc(id)}"> <span><strong>Temporary Member (Name required)</strong><small>Enter name and mobile below</small></span>`;
   workerOptions.appendChild(option);
   const syncDraft=()=>{
    draft.name=editor.querySelector(`[data-temp-name="${id}"]`).value.trim();
    draft.phone=editor.querySelector(`[data-temp-phone="${id}"]`).value.trim();
    draft.submitted=false;
    editor.querySelector(`[data-temp-fields="${id}"]`).hidden=false;
    editor.querySelector(`[data-temp-actions="${id}"]`).hidden=false;
    editor.querySelector(`[data-temp-confirmed="${id}"]`).hidden=true;
    const label=draftWorkerLabel(draft);
    option.querySelector('strong').textContent=label;option.querySelector('small').textContent='Temporary worker';
    option.dataset.workerSearch=`${label} ${draft.name} ${draft.phone}`.toLowerCase();
    const card=form.querySelector(`[data-worker-card="${id}"]`);
    if(card){const h=card.querySelector('.adv-worker-object-head h4'),small=card.querySelector('.adv-worker-object-head small');if(h)h.textContent=`Temporary Member (${draft.name||'Name required'})`;if(small)small.textContent=draft.phone||'Mobile required';}
    renderWorkerPicker();
   };
   editor.querySelector(`[data-temp-name="${id}"]`).addEventListener('input',syncDraft);
   editor.querySelector(`[data-temp-phone="${id}"]`).addEventListener('input',syncDraft);
   option.querySelector('input').addEventListener('change',()=>{if(!option.querySelector('input').checked)removeTemporaryWorker(id);});
   
   renderWorkerPicker();updateAmounts();
   // The dropdown panel is absolutely positioned above the form host. Close it after adding a temporary member so the name/mobile editor below the picker is not hidden underneath the dropdown.
   workerPickerPanel.hidden=true;
   workerPickerToggle.setAttribute('aria-expanded','false');
   const firstNameInput=editor.querySelector(`[data-temp-name="${id}"]`);
   firstNameInput?.focus({preventScroll:true});
   editor.scrollIntoView({block:'nearest',behavior:'smooth'});
  };
  workerPickerToggle.addEventListener('click',()=>{
   workerPickerPanel.hidden=!workerPickerPanel.hidden;
   workerPickerToggle.setAttribute('aria-expanded',String(!workerPickerPanel.hidden));
   if(!workerPickerPanel.hidden)workerSearch.focus();
  });
  workerSearch.addEventListener('input',renderWorkerPicker);
  workerOptions.querySelectorAll('input[name="worker_ids"]').forEach(input=>input.addEventListener('change',()=>{
   const member=members.find(m=>String(m.member_id)===String(input.value));
   if(input.checked&&isTemporaryPlaceholder(member)){input.checked=false;addTemporaryWorker();return;}
   renderWorkerPicker();updateAmounts();
  }));
  workerSelected.addEventListener('click',e=>{
   const remove=e.target.closest('[data-worker-unselect]');if(!remove)return;
   const input=[...workerOptions.querySelectorAll('input[name="worker_ids"]')].find(item=>item.value===remove.dataset.workerUnselect);
   if(input){input.checked=false;input.dispatchEvent(new Event('change',{bubbles:true}));}
  });
  tempWorkerHost.addEventListener('click',e=>{
   const submitBtn=e.target.closest('[data-temp-submit]');
   if(submitBtn){
    const id=submitBtn.dataset.tempSubmit,draft=temporaryDrafts.get(id),editor=tempWorkerHost.querySelector(`[data-temp-worker-editor="${id}"]`);
    if(!draft||!editor)return;
    draft.name=editor.querySelector(`[data-temp-name="${id}"]`).value.trim();
    draft.phone=editor.querySelector(`[data-temp-phone="${id}"]`).value.trim();
    const digits=draft.phone.replace(/\D/g,'').replace(/^880/,'0');
    if(!draft.name){$('#adv-form-message').textContent='Enter a name for this Temporary Member.';editor.querySelector(`[data-temp-name="${id}"]`).focus();return;}
    if(!/^01[3-9]\d{8}$/.test(digits)){$('#adv-form-message').textContent='Enter a valid 11-digit Bangladesh mobile number.';editor.querySelector(`[data-temp-phone="${id}"]`).focus();return;}
    draft.normalizedPhone=digits;draft.submitted=true;
    const confirmed=editor.querySelector(`[data-temp-confirmed="${id}"]`);
    confirmed.querySelector('[data-temp-confirmed-name]').textContent=draftWorkerLabel(draft);
    confirmed.querySelector('[data-temp-confirmed-phone]').textContent='';
    editor.querySelector(`[data-temp-fields="${id}"]`).hidden=true;
    editor.querySelector(`[data-temp-actions="${id}"]`).hidden=true;
    confirmed.hidden=false;
    editor.classList.add('is-submitted');
    const option=workerOptions.querySelector(`[data-temp-draft="${id}"]`);
    if(option){option.querySelector('strong').textContent=draftWorkerLabel(draft);option.dataset.workerSearch=`${draftWorkerLabel(draft)} ${draft.name} ${draft.phone}`.toLowerCase();}
    renderWorkerPicker();
    return;
   }
   const editBtn=e.target.closest('[data-temp-edit]');
   if(editBtn){
    const id=editBtn.dataset.tempEdit,editor=tempWorkerHost.querySelector(`[data-temp-worker-editor="${id}"]`);
    if(!editor)return;
    const draft=temporaryDrafts.get(id);
    if(draft)draft.submitted=false;
    editor.querySelector(`[data-temp-fields="${id}"]`).hidden=false;
    editor.querySelector(`[data-temp-actions="${id}"]`).hidden=false;
    editor.querySelector(`[data-temp-confirmed="${id}"]`).hidden=true;
    editor.classList.remove('is-submitted');
    editor.querySelector(`[data-temp-name="${id}"]`).focus();
    return;
   }
   const removeBtn=e.target.closest('[data-temp-remove]');
   if(removeBtn)removeTemporaryWorker(removeBtn.dataset.tempRemove);
  });
  document.addEventListener('click',e=>{
   if(workerPickerPanel&&!workerPickerPanel.hidden&&!workerPicker.contains(e.target)&&!tempWorkerHost.contains(e.target)){
    workerPickerPanel.hidden=true;workerPickerToggle.setAttribute('aria-expanded','false');
   }
  });
  renderWorkerPicker();
  form.querySelectorAll('.adv-date-wrap').forEach(wrap=>{
    const textInput=wrap.querySelector('.adv-date-input'),nativeInput=wrap.querySelector('.adv-native-date'),openButton=wrap.querySelector('.adv-date-open');
    advDateMask(textInput);
    openButton.addEventListener('click',()=>{
      try{if(typeof nativeInput.showPicker==='function')nativeInput.showPicker();else nativeInput.click();}
      catch(_){nativeInput.focus();nativeInput.click();}
    });
    nativeInput.addEventListener('change',()=>{if(nativeInput.value){const [y,m,d]=nativeInput.value.split('-');textInput.value=`${d}/${m}/${y}`;}});
   });
    ['price_usd','commission_percent','bonus_usd','deduct_for_promote_percent','usd_to_bdt_rate','payment_percent','bonus_percent','type_i_count','type_i_rate_bdt','type_ii_count','type_ii_rate_bdt','type_iii_count','type_iii_rate_bdt','type_iv_count','type_iv_rate_bdt','type_v_count','type_v_rate_bdt','fixed_payment_bdt','bonus_payment_bdt'].forEach(k=>form.elements[k]?.addEventListener('input',fill));
  const workerObjectTypes=[
    {key:'i',label:'Type I'},
    {key:'ii',label:'Type II'},
    {key:'iii',label:'Type III'},
    {key:'iv',label:'Type IV'},
    {key:'v',label:'Type V'}
   ];
   const readOldWorkerBreakdown=old=>{
    let raw=old?.object_payment_breakdown||{};
    if(typeof raw==='string'){try{raw=JSON.parse(raw);}catch(_){raw={};}}
    return raw&&typeof raw==='object'?raw:{};
   };
   const updateWorkerCard=card=>{
    const breakdown={};
    let totalObjects=0,objectPayment=0;
    const fixedPayment=Number(card.querySelector('[data-worker-field="fixed_payment_bdt"]')?.value||0);
    const bonusPayment=Number(card.querySelector('[data-worker-field="bonus_payment_bdt"]')?.value||0);
    workerObjectTypes.forEach(t=>{
     const count=Number(card.querySelector(`[data-worker-field="type_${t.key}_count"]`)?.value||0);
     const rate=Number(card.querySelector(`[data-worker-field="type_${t.key}_rate_bdt"]`)?.value||0);
     const amount=Number((count*rate).toFixed(2));
     const totalInput=card.querySelector(`[data-worker-field="type_${t.key}_total_bdt"]`);
     if(totalInput)totalInput.value=amount.toFixed(2);
     breakdown[`type_${t.key}`]={count,rate_bdt:rate,total_bdt:amount};
     totalObjects+=count;
     objectPayment+=amount;
    });
    objectPayment=Number(objectPayment.toFixed(2));
    const totalPayment=Number((objectPayment+fixedPayment+bonusPayment).toFixed(2));
    const assignedEls=card.querySelectorAll('[data-worker-assigned-total]');
    assignedEls.forEach(el=>el.textContent=advMoney(totalPayment));
    card.dataset.calculatedAssigned=String(totalPayment);
    card.dataset.calculatedObjects=String(totalObjects);
    card.dataset.breakdownJson=JSON.stringify({...breakdown,total_objects:totalObjects,object_payment_bdt:objectPayment,fixed_payment_bdt:fixedPayment,bonus_payment_bdt:bonusPayment,total_payment_bdt:totalPayment});
   };
   const saveWorkerObjectDraft=card=>{
    updateWorkerCard(card);
    const fields={};
    card.querySelectorAll('[data-worker-field]').forEach(input=>{
     fields[input.dataset.workerField]=input.value;
    });
    let breakdown={};
    try{breakdown=JSON.parse(card.dataset.breakdownJson||'{}');}catch(_){breakdown={};}
    const key=String(card.dataset.workerCard);
    const previous=workerObjectDrafts.get(key)||{};
    workerObjectDrafts.set(key,{
     ...previous,
     fields,
     breakdown,
     calculatedAssigned:Number(card.dataset.calculatedAssigned||0),
     calculatedObjects:Number(card.dataset.calculatedObjects||0),
     useLegacy:card.dataset.useLegacy==='true',
     legacyAssigned:Number(card.dataset.legacyAssigned||0)
    });
   };
   updateAmounts=()=>{
    const chosen=[...form.querySelectorAll('input[name="worker_ids"]:checked')],host=$('#adv-individual-amounts');
    // Save every currently rendered worker's object counts/rates before rebuilding the cards.
    // This prevents a newly selected worker (especially a Temporary Member) from clearing
    // values already entered for other selected workers.
    host.querySelectorAll('[data-worker-card]').forEach(card=>saveWorkerObjectDraft(card));
    if(form.elements.distribution_mode.value!=='individual'){host.innerHTML='';return;}
    host.innerHTML=chosen.map(cb=>{
     const m=members.find(x=>x.member_id===cb.value),draft=temporaryDrafts.get(cb.value),old=oldW.find(w=>w.member_id===cb.value),workerLabel=draft?draftWorkerLabel(draft):(memberDisplayLabel(m)||cb.value),workerSubline=draft?'Temporary worker':(isTemporaryWorker(m)?(m.member_id||cb.value):cb.value);
     const liveDraft=workerObjectDrafts.get(String(cb.value));
     const liveFields=liveDraft?.fields||{};
     const saved=liveDraft?.breakdown||readOldWorkerBreakdown(old);
     const hasBreakdown=Object.keys(saved).some(k=>k.startsWith('type_')||['fixed_payment_bdt','bonus_payment_bdt'].includes(k));
     const legacyHint=old&&!hasBreakdown?`<p class="muted adv-worker-legacy-hint">Previously assigned: ${advMoney(old.assigned_amount)}. Existing allocation is preserved unless you enter object counts/rates or a fixed/bonus amount.</p>`:'';
     return `<div class="adv-worker-object-card" data-worker-card="${esc(cb.value)}">
      <div class="adv-worker-object-head"><div><h4>${esc(workerLabel)}</h4><small>${esc(workerSubline)}</small></div><div class="adv-worker-object-assigned"><span>Worker Assigned Total</span><strong data-worker-assigned-total>${advMoney(liveDraft?(liveDraft.useLegacy?liveDraft.legacyAssigned:liveDraft.calculatedAssigned):(old?.assigned_amount||0))}</strong></div></div>
      ${legacyHint}
      <div class="adv-worker-object-section-label"><strong>Object Payment</strong><span>Optional — complete only the types applicable to this member.</span></div><div class="adv-worker-object-types">${workerObjectTypes.map(t=>{
       const savedType=saved[`type_${t.key}`]||{};
       const count=Number(liveFields[`type_${t.key}_count`]??savedType.count??saved[`type_${t.key}_count`]??0);
       const rate=Number(liveFields[`type_${t.key}_rate_bdt`]??savedType.rate_bdt??saved[`type_${t.key}_rate_bdt`]??0);
       return `<div class="adv-worker-type-subgroup"><h5>${t.label}</h5>
        <div class="adv-worker-type-inputs">
         <label>Number of Objects<input type="number" min="0" step="any" data-worker-field="type_${t.key}_count" value="${count}"></label>
         <label>Payment Per Object (BDT)<input type="number" min="0" step="any" data-worker-field="type_${t.key}_rate_bdt" value="${rate}"></label>
         <label class="adv-worker-type-total">Total Payment (BDT)<input type="number" readonly data-worker-field="type_${t.key}_total_bdt" value="${Number(liveFields[`type_${t.key}_total_bdt`]??savedType.total_bdt??count*rate).toFixed(2)}"></label>
        </div>
       </div>`;
      }).join('')}</div>
      <div class="adv-worker-fixed-bonus-row">
       <label>Fixed Payment For Fixed Price Project (BDT)<input type="number" min="0" step="any" data-worker-field="fixed_payment_bdt" value="${liveFields.fixed_payment_bdt??saved.fixed_payment_bdt??''}" placeholder="Optional"></label>
       <label>Bonus Payment (BDT)<input type="number" min="0" step="any" data-worker-field="bonus_payment_bdt" value="${liveFields.bonus_payment_bdt??saved.bonus_payment_bdt??''}" placeholder="Optional"></label>
      </div>
      <div class="adv-worker-object-footer adv-worker-object-footer-total-only"><div><span>Worker Assigned Total</span><strong data-worker-assigned-total>${advMoney(liveDraft?(liveDraft.useLegacy?liveDraft.legacyAssigned:liveDraft.calculatedAssigned):(old?.assigned_amount||0))}</strong></div></div>
     </div>`;
    }).join('');
    host.querySelectorAll('[data-worker-card]').forEach(card=>{
     const old=oldW.find(w=>w.member_id===card.dataset.workerCard);
     const liveDraft=workerObjectDrafts.get(String(card.dataset.workerCard));
     const saved=liveDraft?.breakdown||readOldWorkerBreakdown(old);
     const hasBreakdown=Object.keys(saved).some(k=>k.startsWith('type_')||['fixed_payment_bdt','bonus_payment_bdt'].includes(k));
     updateWorkerCard(card);
     if((liveDraft?.useLegacy===true)||(!hasBreakdown&&old)){
      card.dataset.legacyAssigned=String(Number(liveDraft?.legacyAssigned??old?.assigned_amount??0));
      card.dataset.useLegacy=String(liveDraft?.useLegacy??true);
      const updateAssigned=()=>{
       const anyInput=[...card.querySelectorAll('[data-worker-field$="_count"],[data-worker-field$="_rate_bdt"],[data-worker-field="fixed_payment_bdt"],[data-worker-field="bonus_payment_bdt"]')].some(x=>Number(x.value||0)!==0);
       card.dataset.useLegacy=String(!anyInput);
       const amount=anyInput?Number(card.dataset.calculatedAssigned||0):Number(card.dataset.legacyAssigned||0);
       card.querySelectorAll('[data-worker-assigned-total]').forEach(el=>el.textContent=advMoney(amount));
      };
      card.querySelectorAll('[data-worker-field]').forEach(input=>input.addEventListener('input',()=>{updateWorkerCard(card);updateAssigned();saveWorkerObjectDraft(card);}));
      updateAssigned();
      saveWorkerObjectDraft(card);
     }else{
      card.querySelectorAll('[data-worker-field]').forEach(input=>input.addEventListener('input',()=>saveWorkerObjectDraft(card)));
      saveWorkerObjectDraft(card);
     }
    });
   };
  form.elements.distribution_mode.value=oldW[0]?.distribution_mode||'equal';form.elements.distribution_mode.addEventListener('change',updateAmounts);updateAmounts();fill();
  const closeAdvModal=()=>{$('#adv-form-host').innerHTML='';document.removeEventListener('keydown',onAdvModalKey);};
   const onAdvModalKey=e=>{if(e.key==='Escape')closeAdvModal();};
   $('#adv-cancel').onclick=closeAdvModal;
   const backdrop=$('#adv-modal-backdrop');
   backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeAdvModal();});
   document.addEventListener('keydown',onAdvModalKey);
   // Open Add/Edit Project at the top; auto-focusing the submit button scrolled to the bottom.
   const projectModal=$('#adv-modal-backdrop');
   form.scrollTop=0;
   projectModal.scrollTop=0;
   form.querySelector('#adv-modal-title')?.focus({preventScroll:true});
  form.onsubmit=async e=>{e.preventDefault();const msg=$('#adv-form-message'),fd=new FormData(form);let workerIds=fd.getAll('worker_ids');const tempDraftRows=[...temporaryDrafts.values()];if(!workerIds.length){msg.textContent='Select at least one assigned worker.';return;}
   for(const draft of tempDraftRows){
    if(!draft.submitted){msg.textContent=`Please click Submit for Temporary Member (${draft.name||'Name required'}) before creating the project.`;tempWorkerHost.querySelector(`[data-temp-submit="${draft.id}"]`)?.focus();return;}
    const digits=String(draft.phone||'').replace(/\D/g,'').replace(/^880/,'0');
    if(!draft.name.trim()){msg.textContent='Enter a name for every Temporary Member.';form.querySelector(`[data-temp-name="${draft.id}"]`)?.focus();return;}
    if(!/^01[3-9]\d{8}$/.test(digits)){msg.textContent=`Enter a valid 11-digit Bangladesh mobile number for Temporary Member (${draft.name}).`;form.querySelector(`[data-temp-phone="${draft.id}"]`)?.focus();return;}
    draft.normalizedPhone=digits;
   }
   const c=calcAdvProject(fd);
    if((fd.get('distribution_mode')||'equal')==='individual'){
     const preCards=[...form.querySelectorAll('[data-worker-card]')];
     const preAmounts=new Map(preCards.map(card=>[card.dataset.workerCard,card.dataset.useLegacy==='true'?Number(card.dataset.legacyAssigned||0):Number(card.dataset.calculatedAssigned||0)]));
     const previewAmounts=workerIds.map(id=>preAmounts.get(id)??Number(oldW.find(w=>String(w.member_id)===String(id))?.assigned_amount||0));
     const previewTotal=Number(previewAmounts.reduce((sum,n)=>sum+n,0).toFixed(2));
     if(previewTotal>Number(c.total_payment_bdt||0)+0.01){msg.textContent=`Worker object-based allocations ${previewTotal.toFixed(2)} exceed project worker payment pool ${Number(c.total_payment_bdt||0).toFixed(2)}.`;return;}
     const paidConflict=workerIds.find((id,i)=>Number(oldW.find(w=>String(w.member_id)===String(id))?.paid_amount||0)>previewAmounts[i]+0.005);
     if(paidConflict){msg.textContent='A worker’s new assigned amount cannot be lower than the amount already paid. Increase the allocation or review payment history.';return;}
    }
    const selectedWorkerSet=new Set(workerIds.map(String));
    const removedMemberIds=edit?[...new Set([...oldA.map(a=>a.member_id),...oldW.map(w=>w.member_id)].filter(Boolean).map(String))].filter(id=>!selectedWorkerSet.has(id)):[];
    const removedAllocationRows=oldW.filter(w=>removedMemberIds.includes(String(w.member_id)));
    const removedAllocationIds=removedAllocationRows.map(w=>w.id).filter(Boolean);
    if(removedAllocationRows.some(w=>Number(w.paid_amount||0)>0.005)){
     const paidWorker=removedAllocationRows.find(w=>Number(w.paid_amount||0)>0.005);
     msg.textContent=`Cannot remove ${memberName(paidWorker.member_id)} because a payment has already been recorded. Preserve the payment history and settle/review it before removing this member.`;
     return;
    }
    if(removedAllocationIds.length){
     const {data:removedTxRows,error:removedTxError}=await supabase
      .from('project_worker_payment_transactions').select('id,worker_payment_id')
      .in('worker_payment_id',removedAllocationIds).limit(1);
     if(removedTxError){msg.textContent=`Could not verify payment history for removed workers: ${removedTxError.message}`;return;}
     if((removedTxRows||[]).length){
      msg.textContent='A selected worker has payment transaction history (including cancelled installments). The worker cannot be removed from this project while those financial records are attached.';
      return;
     }
    }
    const payload={};advProjectFields.forEach(f=>{const k=f[0];if(f[3]==='computed')payload[k]=c[k];else if(f[2]==='number')payload[k]=Number(fd.get(k)||0);else if(f[2]==='date'){const raw=fd.get(k);payload[k]=raw?advDateISO(raw):null;}else payload[k]=fd.get(k)||null;});
   for(const k of ['start_date','end_date','fund_clearance_date']){const raw=fd.get(k);if(raw&&!payload[k]){msg.textContent=`${k==='start_date'?'Project Start Date':k==='end_date'?'Project End Date':'Fund Clearance Date'} must be a valid DD/MM/YYYY date.`;return;}}
   const selectedYear=Number(fd.get('serial_year')||2027);
   const currentSerial=String(edit?.project_id||'').match(/^(\d{4})-\d+$/);
   const yearChanged=!!edit&&selectedYear!==projectYear(edit);
   const nextProjectSerial=edit&&!yearChanged&&currentSerial?edit.project_id:serialForYear(selectedYear,edit?.id||null);
   const oldProjectRefs=edit?[edit.project_id,edit.project_code].filter(v=>v!==null&&v!==undefined&&String(v)!=='').map(String):[];
   payload.project_id=nextProjectSerial;
   payload.project_code=String(payload.project_code||edit?.project_code||payload.project_id).trim();
   if(!payload.project_code){msg.textContent='Project Code is required and must be unique.';return;}
   const {data:existingCodes,error:existingCodesError}=await supabase.from('projects').select('id,project_code');
   if(existingCodesError){msg.textContent=`Could not verify Project Code uniqueness: ${existingCodesError.message}`;return;}
   const duplicateCode=(existingCodes||[]).find(p=>String(p.id)!==String(edit?.id||'')&&String(p.project_code||'').trim().toLowerCase()===payload.project_code.toLowerCase());
   if(duplicateCode){msg.textContent=`Project Code "${payload.project_code}" is already used by another project. Enter a unique Project Code.`;return;}
   payload.status=payload.status||edit?.status||'Planned';
   if(edit&&String(payload.status).toLowerCase()==='cancelled'&&String(edit.status||'').toLowerCase()!=='cancelled'){
    msg.textContent='Use the Cancel Project action so the member payment reconciliation and cancellation history are recorded.';
    return;
   }
   if(edit&&String(edit.status||'').toLowerCase()==='cancelled'&&String(payload.status).toLowerCase()!=='cancelled'){
    msg.textContent='A cancelled project cannot be reactivated from Edit. Review its cancellation record first.';
    return;
   }
   msg.textContent='Saving project…';let saved;
   if(edit){
    const r=await supabase.from('projects').update(payload).eq('id',edit.id).select().single();
    if(r.error){msg.textContent=`Project update failed: ${r.error.message}`;return;}
    saved=r.data;
   }else{
    const r=await supabase.from('projects').insert(payload).select().single();
    if(r.error){msg.textContent=`Project creation failed: ${r.error.message}`;return;}
    saved=r.data;
   }
   const projectId=saved.project_id||saved.project_code;
   const temporaryIdMap=new Map();
   if(tempDraftRows.length){
    const temporaryMemberRows=tempDraftRows.map(draft=>{
     let randomPart='',member_id='';
     const idYear=String(new Date().getFullYear()).slice(-2);
     const usedMemberIds=new Set([...members.map(m=>String(m.member_id)),...temporaryIdMap.values()]);
     do{
      randomPart=(typeof crypto!=='undefined'&&crypto.randomUUID)?crypto.randomUUID().replace(/-/g,'').slice(0,8).toUpperCase():Math.random().toString(36).slice(2,10).toUpperCase();
      member_id=`TMAT${idYear}${randomPart}`;
     }while(usedMemberIds.has(member_id));
     temporaryIdMap.set(draft.id,member_id);
     return {member_id,full_name:`Temporary Member (${draft.name.trim()})`,phone:draft.normalizedPhone,role:'Temporary Member',status:'Active',notes:`Temporary worker added for project ${projectId}.`};
    });
    const tm=await supabase.from('members').insert(temporaryMemberRows);
    if(tm.error){msg.textContent=`Project saved, but Temporary Member creation failed: ${tm.error.message}`;return;}
    workerIds=workerIds.map(id=>temporaryIdMap.get(id)||id);
   }
   if(edit){
    for(const oldRef of oldProjectRefs){
     if(oldRef===String(projectId))continue;
     for(const table of ['assignments','tasks','work_logs','payments','project_worker_payments']){
      const {error:refError}=await supabase.from(table).update({project_id:projectId}).eq('project_id',oldRef);
      if(refError){msg.textContent=`Project saved, but ${table} references could not be updated: ${refError.message}`;return;}
     }
    }
   }
       const mode=fd.get('distribution_mode')||'equal',pool=Number(c.total_payment_bdt||0);let alloc;
    if(mode==='equal')alloc=workerIds.map(member_id=>({project_id:projectId,member_id,distribution_mode:mode,assigned_amount:Number((pool/workerIds.length).toFixed(2)),object_payment_breakdown:{},paid_amount:Number(oldW.find(w=>w.member_id===member_id)?.paid_amount||0)}));
    else{
     const cards=[...form.querySelectorAll('[data-worker-card]')];
     const totalsByMember=new Map(cards.map(card=>[temporaryIdMap.get(card.dataset.workerCard)||card.dataset.workerCard,{amount:Number(card.dataset.calculatedAssigned||0),breakdown:JSON.parse(card.dataset.breakdownJson||'{}'),useLegacy:card.dataset.useLegacy==='true',legacyAmount:Number(card.dataset.legacyAssigned||0)}]));
     alloc=workerIds.map(member_id=>{
      const entry=totalsByMember.get(member_id)||{amount:0,breakdown:{},useLegacy:false,legacyAmount:0};
      const old=oldW.find(w=>w.member_id===member_id);
      const assigned=entry.useLegacy?entry.legacyAmount:entry.amount;
      return {project_id:projectId,member_id,distribution_mode:mode,assigned_amount:Number(assigned.toFixed(2)),object_payment_breakdown:entry.useLegacy?(old?.object_payment_breakdown||{}):entry.breakdown,paid_amount:Number(old?.paid_amount||0)};
     });
     const sum=Number(alloc.reduce((x,y)=>x+y.assigned_amount,0).toFixed(2));
     if(sum>pool+0.01){msg.textContent=`Worker object-based allocations ${sum.toFixed(2)} exceed project worker payment pool ${pool.toFixed(2)}.`;return;}
    }
   const invalidPaid=alloc.find(a=>a.paid_amount>a.assigned_amount);if(invalidPaid){msg.textContent=`Assigned amount for ${memberName(invalidPaid.member_id)} is lower than the amount already paid. Increase allocation or review payment history.`;return;}
   const wr=await supabase.from('project_worker_payments').upsert(alloc,{onConflict:'project_id,member_id'});if(wr.error){msg.textContent=wr.error.message;return;}
   // If this Project already has an Assignment group, append only newly added workers.
   // A Project that has never been assigned still waits for Assignments -> Add New.
   if(edit&&!isClearedProjectStatus(payload.status)){
    const {data:currentAssignmentRows,error:currentAssignmentRowsError}=await supabase
     .from('assignments').select('*').eq('project_id',projectId).order('created_at',{ascending:true});
    if(currentAssignmentRowsError){msg.textContent=`Project saved, but existing Assignments could not be checked: ${currentAssignmentRowsError.message}`;return;}
    const currentRows=currentAssignmentRows||[];
    if(currentRows.length){
     const currentMemberIds=new Set(currentRows.filter(row=>row.member_id).map(row=>String(row.member_id)));
     const newlyAddedMemberIds=workerIds.filter(id=>!currentMemberIds.has(String(id)));
     if(newlyAddedMemberIds.length){
      const activeRevisionRows=currentRows.filter(row=>String(row.delivery_stage||'').toLowerCase()==='revision'&&!['Approved','Rejected'].includes(String(row.delivery_status||'')));
      const template=activeRevisionRows[0]||currentRows.find(row=>row.is_project_assignment_owner)||currentRows[0];
      const isRevision=activeRevisionRows.length>0;
      const allocationByMember=new Map((alloc||[]).map(row=>[String(row.member_id),row]));
      const projectState=String(payload.status||'').trim().toLowerCase();
      const assignmentState=projectState==='planned'?'Assigned':projectState==='on hold'?'On Hold':'In Progress';
      const today=new Date().toISOString().slice(0,10);
      const newAssignmentRows=newlyAddedMemberIds.map(member_id=>{
       const allocation=allocationByMember.get(String(member_id));
       return {
        project_id:projectId,
        member_id,
        is_project_assignment_owner:false,
        assigned_date:today,
        due_date:template?.due_date||null,
        delivery_deadline_at:template?.delivery_deadline_at||null,
        revision_deadline_at:isRevision?(template?.revision_deadline_at||null):null,
        delivery_stage:isRevision?'revision':'delivery',
        revision_count:isRevision?Number(template?.revision_count||0):0,
        status:assignmentState,
        delivery_status:'Pending',
        delivered_at:null,
        submission_link:null,
        delivery_notes:null,
        reviewed_at:null,
        agreed_payment:Number(allocation?.assigned_amount||0),
        approved_payment:0,
        notes:template?.notes||null,
        related_links:template?.related_links||payload.related_links||[]
       };
      });
      const {error:syncInsertError}=await supabase.from('assignments').insert(newAssignmentRows);
      if(syncInsertError){
       msg.textContent=`Project and payment allocations were saved, but ${newlyAddedMemberIds.length} new member Assignment(s) could not be synced: ${syncInsertError.message}`;
       return;
      }
     }
    }
   }
   if(edit&&removedMemberIds.length){
    // Preserve assignment/task/delivery audit links by detaching the assignment from this project.
    const removedAssignmentIds=oldA.filter(a=>a.member_id&&removedMemberIds.includes(String(a.member_id))).map(a=>a.assignment_id).filter(Boolean);
    if(removedAllocationIds.length){
     const {error:removeAllocationError}=await supabase.from('project_worker_payments').delete().in('id',removedAllocationIds);
     if(removeAllocationError){msg.textContent=`Project saved, but removed workers' payment allocations could not be detached: ${removeAllocationError.message}`;return;}
    }
    if(removedAssignmentIds.length){
     const {error:detachAssignmentError}=await supabase.from('assignments').update({project_id:null,status:'Unassigned'}).in('assignment_id',removedAssignmentIds);
     if(detachAssignmentError){msg.textContent=`Project saved, but removed workers' assignments could not be detached: ${detachAssignmentError.message}`;return;}
    }
   }
   $('#adv-form-host').innerHTML='';await advancedProjects();
  };
 }
 const requestedTaskBoardEdit=new URLSearchParams(location.search).get('edit');
 if(requestedTaskBoardEdit){
  const targetProject=projects.find(p=>[p.id,p.project_id,p.project_code].some(v=>String(v||'')===String(requestedTaskBoardEdit)));
  const params=new URLSearchParams(location.search);
  params.delete('edit');
  const remainingQuery=params.toString();
  history.replaceState(null,'',`${location.pathname}${remainingQuery?`?${remainingQuery}`:''}${location.hash}`);
  if(targetProject)showForm(targetProject);
  else alert('The requested Project could not be found. Refresh the Projects page and try again.');
 }

}

function assignmentDeadline(a){
 const raw=a?.delivery_stage==='revision'?(a?.revision_deadline_at||a?.delivery_deadline_at):(a?.delivery_deadline_at||a?.due_date);
 if(!raw)return null;
 const d=new Date(raw);
 if(Number.isNaN(d.getTime()))return null;
 // Legacy date-only deadlines are treated as end-of-day local time.
 if(/^\d{4}-\d{2}-\d{2}$/.test(String(raw)))d.setHours(23,59,59,999);
 return d;
}
function assignmentHasDelivered(a,latestSubmission=null){
 const statusValue=String(a?.delivery_status||'');
 const submissionStatus=String(latestSubmission?.status||'');
 // When moved to Revision, earlier Delivered/Approved submissions are historical.
 // Only a fresh Pending Review submission or a new assignment-level Delivered/Approved
 // state should pause the new revision countdown.
 if(String(a?.delivery_stage||'').toLowerCase()==='revision'){
  if(['Delivered','Approved'].includes(statusValue))return true;
  return submissionStatus==='Pending Review';
 }
 if(['Delivered','Approved'].includes(statusValue))return true;
 return ['Delivered','Approved','Completed','Pending Review'].includes(submissionStatus);
}
function assignmentIsLate(a,latestSubmission=null,now=Date.now()){
 if(assignmentHasDelivered(a,latestSubmission))return false;
 const deadline=assignmentDeadline(a);
 return !!deadline&&deadline.getTime()<=now;
}
function assignmentClockMarkup(a,latestSubmission=null){
 const phase=String(a?.delivery_stage||'delivery').toLowerCase();
 if(assignmentHasDelivered(a,latestSubmission)){
  return latestSubmission?.status==='Pending Review'?'<span class="pill blue">Submitted · Awaiting Review</span>':'<span class="pill green">Delivered</span>';
 }
 const deadline=assignmentDeadline(a);
 if(!deadline)return '<span class="muted">Deadline not set</span>';
 if(assignmentIsLate(a,latestSubmission)){
  return `<span class="assignment-countdown assignment-countdown-expired pill red" data-expired="true">00:00:00</span>`;
 }
 return `<span class="assignment-countdown" data-deadline="${deadline.getTime()}" data-phase="${phase==='revision'?'revision':'delivery'}" data-assignment-id="${esc(a?.assignment_id||'')}">${phase==='revision'?'Revision · ':''}--</span>`;
}
function startAssignmentCountdowns(){
 const render=()=>{
  document.querySelectorAll('[data-deadline]').forEach(el=>{
   if(el.dataset.expired==='true')return;
   const end=Number(el.dataset.deadline),left=end-Date.now();
   if(!Number.isFinite(end))return;
   if(left<=0){
    const assignmentId=el.dataset.assignmentId;
    const projectGroup=el.dataset.projectGroup;
    el.dataset.expired='true';
    el.classList.add('assignment-countdown-expired','pill','red');
    el.textContent='00:00:00';
    if(assignmentId){
     const statusCell=[...document.querySelectorAll('[data-member-delivery-status]')].find(x=>x.dataset.memberDeliveryStatus===assignmentId);
     if(statusCell)statusCell.innerHTML='<span class="pill red">Late</span>';
     const submitButton=[...document.querySelectorAll('[data-submit]')].find(x=>x.dataset.submit===assignmentId);
     if(submitButton){
      submitButton.disabled=true;
      submitButton.classList.add('is-deadline-locked');
      submitButton.title='Deadline passed. Contact the owner/admin to extend the deadline.';
      submitButton.setAttribute('aria-disabled','true');
     }
     const lateNote=[...document.querySelectorAll('[data-deadline-lock-note]')].find(x=>x.dataset.deadlineLockNote===assignmentId);
     if(lateNote)lateNote.hidden=false;
    }
    if(projectGroup){
     const statusCell=[...document.querySelectorAll('[data-project-status]')].find(x=>x.dataset.projectStatus===projectGroup);
     if(statusCell)statusCell.innerHTML='<span class="pill red">Late</span>';
    }
    return;
   }
   const seconds=Math.floor(left/1000),days=Math.floor(seconds/86400),hours=Math.floor((seconds%86400)/3600),minutes=Math.floor((seconds%3600)/60),secs=seconds%60;
   const value=days?`${days}d ${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`:`${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
   el.textContent=(el.dataset.phase==='revision'?'Revision · ':'')+value;
  });
 };
 render();
 if(window.__teamflowAssignmentClock)clearInterval(window.__teamflowAssignmentClock);
 window.__teamflowAssignmentClock=setInterval(render,1000);
}
async function setAssignmentDeadline(projectId,deadline,phase='delivery'){
 const {data:groupRows,error:groupError}=await supabase.from('assignments')
  .select('assignment_id,revision_count').eq('project_id',projectId);
 if(groupError){alert(groupError.message);return false;}
 if(!groupRows?.length){alert('No assignments were found for this project.');return false;}
 let patch;
 if(phase==='revision'){
  const nextRevision=Math.max(0,...groupRows.map(x=>Number(x.revision_count||0)))+1;
  patch={delivery_stage:'revision',revision_deadline_at:deadline,delivery_status:'Pending',status:'In Progress',delivered_at:null,revision_count:nextRevision};
 }else{
  patch={delivery_stage:'delivery',delivery_deadline_at:deadline,revision_deadline_at:null};
 }
 const {error}=await supabase.from('assignments').update(patch).eq('project_id',projectId);
 if(error){alert(error.message);return false;}
 return true;
}
async function promptAssignmentDeadline(projectId,groupRows,phase='delivery'){
 const current=(groupRows||[]).map(a=>phase==='revision'?(a.revision_deadline_at||a.delivery_deadline_at):(a.delivery_deadline_at||a.due_date)).filter(Boolean).sort()[0];
 const d=current?new Date(current):new Date(Date.now()+24*60*60*1000);
 const local=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
 const value=prompt(phase==='revision'?'Set the shared revision deadline (YYYY-MM-DDTHH:MM) for all members on this project:':'Set the shared project delivery deadline (YYYY-MM-DDTHH:MM) for all members on this project:',local);
 if(value===null)return;
 const parsed=new Date(value);
 if(Number.isNaN(parsed.getTime())){alert('Please enter a valid date and time.');return;}
 if(await setAssignmentDeadline(projectId,parsed.toISOString(),phase))await records();
}
async function openTaskBoardRevisionModal(projectId,projectTitle,groupRows,projectRow=null){
 const rows=(groupRows||[]).filter(a=>a.member_id);
 if(!rows.length){alert('No assigned members were found for this project.');return;}
 const current=rows.map(a=>a.revision_deadline_at||a.delivery_deadline_at||a.due_date).filter(Boolean).map(v=>new Date(v)).filter(d=>!Number.isNaN(d.getTime())).sort((a,b)=>a-b)[0];
 const defaultDate=current&&current.getTime()>Date.now()?current:new Date(Date.now()+24*60*60*1000);
 const local=new Date(defaultDate.getTime()-defaultDate.getTimezoneOffset()*60000).toISOString().slice(0,16);
 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open task-board-revision-backdrop';
 overlay.style.zIndex='12500';
 overlay.innerHTML=`<section class="modal task-board-revision-modal" role="dialog" aria-modal="true" aria-labelledby="task-board-revision-title">
  <header><div><span class="task-board-revision-eyebrow">PROJECT DELIVERY</span><h2 id="task-board-revision-title">Move Project to Revision?</h2><p>${esc(projectTitle||projectId)}</p></div><button type="button" class="btn ghost" data-revision-close aria-label="Close">✕</button></header>
  <div class="task-board-revision-summary"><div><span>Assigned members</span><strong>${rows.length}</strong></div><div><span>Revision deadline</span><strong>Shared for all members</strong></div></div>
  <form class="task-board-revision-form">
   <label>Revision delivery deadline <span>*</span><input type="datetime-local" name="revision_deadline" value="${local}" required></label>
   <div class="task-board-revision-hint">All assigned members will receive the same new revision countdown. Their previous submission history will remain saved.${projectRow&&isClearedProjectStatus(projectRow.status)?' This project will return to Ongoing so it becomes visible again in Assignments and Deliveries.':''}</div>
   <p class="task-board-revision-error" hidden></p>
   <footer><button type="button" class="btn ghost" data-revision-close>Cancel</button><button type="submit" class="btn primary">Confirm In Revision</button></footer>
  </form>
 </section>`;
 document.body.appendChild(overlay);
 const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey);};
 const onKey=e=>{if(e.key==='Escape')close();};
 overlay.querySelectorAll('[data-revision-close]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 document.addEventListener('keydown',onKey);
 overlay.querySelector('form').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget,button=form.querySelector('button[type="submit"]'),error=form.querySelector('.task-board-revision-error');
  const value=form.elements.revision_deadline.value,parsed=new Date(value);
  error.hidden=true;
  if(!value||Number.isNaN(parsed.getTime())||parsed.getTime()<=Date.now()){
   error.textContent='Please choose a future revision deadline.';
   error.hidden=false;return;
  }
  button.disabled=true;button.textContent='Saving…';
  const previousProjectStatus=String(projectRow?.status||'');
  const reopenProject=!!projectRow&&isClearedProjectStatus(previousProjectStatus);
  if(reopenProject){
   const {error:reopenError}=await supabase.from('projects').update({status:'Ongoing'}).eq('project_id',projectId);
   if(reopenError){button.disabled=false;button.textContent='Confirm In Revision';error.textContent=`Could not reopen this project: ${reopenError.message}`;error.hidden=false;return;}
  }
  const saved=await setAssignmentDeadline(projectId,parsed.toISOString(),'revision');
  if(saved){close();await records();}
  else{
   if(reopenProject){
    const {error:rollbackError}=await supabase.from('projects').update({status:previousProjectStatus}).eq('project_id',projectId);
    if(rollbackError)console.error('Could not restore project status after revision update failed:',rollbackError);
   }
   button.disabled=false;button.textContent='Confirm In Revision';error.textContent='Could not update the revision deadline. Please check the connection and try again.';error.hidden=false;
  }
 });
}

function parseRelatedLinks(value){
 if(Array.isArray(value))return [...new Set(value.map(x=>String(x||'').trim()).filter(Boolean))];
 if(typeof value==='string'&&value.trim()){
  try{const parsed=JSON.parse(value);if(Array.isArray(parsed))return parseRelatedLinks(parsed);}catch(_){}
  return [value.trim()];
 }
 return [];
}
function relatedLinksEditorMarkup(value=[]){
 const initial=parseRelatedLinks(value);
 return `<div class="related-links-field wide" data-related-links-editor>
  <div class="related-links-heading"><div><strong>Related Links</strong><small>Add one or more project reference links.</small></div><button type="button" class="btn ghost" data-related-link-add>+ Add Link</button></div>
  <div class="related-links-list" data-related-links-list></div>
  <input type="hidden" name="related_links" value="${esc(JSON.stringify(initial))}">
 </div>`;
}
function mountRelatedLinksEditor(root,value=[]){
 if(!root)return;
 const list=root.querySelector('[data-related-links-list]');
 const hidden=root.querySelector('input[name="related_links"]');
 const addButton=root.querySelector('[data-related-link-add]');
 const sync=()=>{
  const links=[...list.querySelectorAll('input[type="url"]')].map(input=>input.value.trim()).filter(Boolean);
  hidden.value=JSON.stringify([...new Set(links)]);
 };
 const addRow=(url='')=>{
  const row=document.createElement('div');
  row.className='related-link-row';
  row.innerHTML=`<input type="url" inputmode="url" placeholder="https://example.com/your-link" aria-label="Related link URL" value="${esc(url)}"><button type="button" class="btn ghost" aria-label="Remove link">Remove</button>`;
  row.querySelector('input').addEventListener('input',sync);
  row.querySelector('button').addEventListener('click',()=>{row.remove();sync();});
  list.appendChild(row);
  sync();
 };
 parseRelatedLinks(value).forEach(addRow);
 if(!list.children.length)addRow('');
 addButton.addEventListener('click',()=>{addRow('');list.lastElementChild?.querySelector('input')?.focus();});
}

async function openProjectAssignmentView(projectId){
 const [{data:assignmentRows,error:assignmentError},{data:project,error:projectError}] = await Promise.all([
  supabase.from('assignments').select('*').eq('project_id',projectId).order('created_at',{ascending:true}),
  supabase.from('projects').select('*').eq('project_id',projectId).maybeSingle()
 ]);
 if(assignmentError||projectError){alert((assignmentError||projectError).message);return;}
 if(!assignmentRows?.length){alert('No assignments found for this project.');return;}
 const memberIds=[...new Set(assignmentRows.map(a=>a.member_id).filter(Boolean))];
 const projectRelatedLinks=parseRelatedLinks(assignmentRows.find(a=>parseRelatedLinks(a.related_links).length)?.related_links);
 const {data:memberRows,error:memberError}=await supabase.from('members').select('member_id,full_name,role,phone').in('member_id',memberIds);
 if(memberError){alert(memberError.message);return;}
 const byId=new Map((memberRows||[]).map(m=>[String(m.member_id),m]));
 const deadlineValues=assignmentRows.map(a=>a.delivery_stage==='revision'?(a.revision_deadline_at||a.delivery_deadline_at):(a.delivery_deadline_at||a.due_date)).filter(Boolean).map(v=>new Date(v)).filter(d=>!Number.isNaN(d.getTime())).sort((a,b)=>a-b);
 const deadline=deadlineValues[0]||null;
 const revision=assignmentRows.some(a=>a.delivery_stage==='revision');
 const delivered=assignmentRows.filter(a=>['Delivered','Approved'].includes(a.delivery_status)).length;
 const allDelivered=delivered===assignmentRows.length;
 const groupStatus=allDelivered?'Delivered':revision?'In Revision':deadline&&deadline.getTime()<Date.now()?'Late Delivery':delivered?'Partially Delivered':'Pending';
 const names=assignmentRows.map(a=>byId.get(String(a.member_id))?.full_name||a.member_id||'Unknown Member');
 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open';
 overlay.style.zIndex='12050';
 overlay.innerHTML=`<section class="modal assignment-project-view-modal" role="dialog" aria-modal="true">
  <div class="modal-head"><div><h2>Project Assignment Details</h2><p class="muted">${esc(project?.project_name||projectId)}</p></div><button type="button" class="btn ghost" data-close>✕</button></div>
  <div class="assignment-view-summary">
   <div><span>Project Code</span><strong>${esc(project?.project_code||'—')}</strong></div>
   <div><span>Assigned Members</span><strong>${assignmentRows.length}</strong></div>
   <div><span>Delivery Status</span><strong>${status(groupStatus)}</strong></div>
   <div><span>Shared Deadline</span><strong>${esc(deadline?formatDateTimeDisplay(deadline.toISOString()):'—')}</strong></div>
   <div><span>Delivery Date</span><strong>${esc(assignmentRows.map(a=>a.delivered_at).filter(Boolean).sort().at(-1)?formatDateDisplay(assignmentRows.map(a=>a.delivered_at).filter(Boolean).sort().at(-1)):'—')}</strong></div>
  </div>
  <section class="assignment-view-members"><div class="assignment-view-section-head"><h3>Assigned Members</h3><span>${assignmentRows.length} members</span></div>
   <div class="assignment-view-member-list">${assignmentRows.map(a=>{
    const m=byId.get(String(a.member_id))||{},memberStatus=['Delivered','Approved'].includes(a.delivery_status)?'Delivered':revision?'In Revision':deadline&&deadline.getTime()<Date.now()?'Late Delivery':a.delivery_status||'Pending';
    return `<article class="assignment-view-member"><div class="assignment-view-member-main"><strong>${esc(m.full_name||a.member_id||'Unknown Member')}</strong><small>${esc(a.member_id||'—')}${m.role?` · ${esc(m.role)}`:''}</small></div><div class="assignment-view-member-status">${status(memberStatus)}</div>${a.submission_link?`<a href="${esc(a.submission_link)}" target="_blank" rel="noopener">Submission ↗</a>`:''}</article>`;
   }).join('')}</div>
  </section>
  ${projectRelatedLinks.length?`<section class="assignment-view-related-links"><div class="assignment-view-section-head"><h3>Related Links</h3><span>${projectRelatedLinks.length} links</span></div><div class="assignment-related-link-view-list">${projectRelatedLinks.map((url,index)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span>${index+1}. ${esc(url)}</span><span>Open ↗</span></a>`).join('')}</div></section>`:''}
  ${project?.notes?`<div class="assignment-view-notes"><strong>Project Notes</strong><p>${esc(project.notes)}</p></div>`:''}
  <div class="modal-actions"><button type="button" class="btn ghost" data-close>Close</button>${profile?.role==='admin'?'<button type="button" class="btn primary" data-edit-from-view>Edit Assignment</button>':''}</div>
 </section>`;
 document.body.appendChild(overlay);
 const close=()=>overlay.remove();
 overlay.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 overlay.querySelector('[data-edit-from-view]')?.addEventListener('click',()=>{close();openProjectAssignmentEdit(projectId);});
}

async function openProjectAssignmentEdit(projectId){
 const [{data:assignmentRows,error:assignmentError},{data:project,error:projectError},{data:memberRows,error:memberError}] = await Promise.all([
  supabase.from('assignments').select('*').eq('project_id',projectId).order('created_at',{ascending:true}),
  supabase.from('projects').select('project_id,project_name,project_code').eq('project_id',projectId).maybeSingle(),
  supabase.from('members').select('member_id,full_name,role,status').order('full_name')
 ]);
 const fetchError=assignmentError||projectError||memberError;
 if(fetchError){alert(fetchError.message);return;}
 if(!assignmentRows?.length){alert('No assignments found for this project.');return;}
 const existingIds=new Set(assignmentRows.map(a=>String(a.member_id)).filter(Boolean));
 const base=assignmentRows[0];
 const revision=assignmentRows.some(a=>a.delivery_stage==='revision');
 const deadlines=assignmentRows.map(a=>revision?(a.revision_deadline_at||a.delivery_deadline_at):(a.delivery_deadline_at||a.due_date)).filter(Boolean).map(v=>new Date(v)).filter(d=>!Number.isNaN(d.getTime())).sort((a,b)=>a-b);
 const deadline=deadlines[0]||null;
 const deadlineLocal=deadline?new Date(deadline.getTime()-deadline.getTimezoneOffset()*60000).toISOString().slice(0,16):'';
 const selectedAssignedDate=assignmentRows.map(a=>a.assigned_date).filter(Boolean).sort()[0]||'';
 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open';
 overlay.style.zIndex='12060';
 overlay.innerHTML=`<section class="modal assignment-project-edit-modal" role="dialog" aria-modal="true">
  <div class="modal-head"><div><h2>Edit Project Assignment</h2><p class="muted">${esc(project?.project_name||projectId)}</p></div><button type="button" class="btn ghost" data-close>✕</button></div>
  <form id="project-assignment-edit-form">
   <div class="assignment-edit-project-info"><div><span>Project ID</span><strong>${esc(project?.project_id||projectId)}</strong></div><div><span>Project Code</span><strong>${esc(project?.project_code||'—')}</strong></div></div>
   <div class="form-grid assignment-edit-fields">
    <label>Assigned Date<input name="assigned_date" type="date" value="${esc(selectedAssignedDate)}"></label>
    <label>Shared Delivery Deadline<input name="delivery_deadline_at" type="datetime-local" value="${esc(deadlineLocal)}"></label>
    <label>Assignment Status<select name="status">${['Assigned','In Progress','Submitted','Approved','Rejected'].map(s=>`<option value="${s}" ${String(base.status||'Assigned')===s?'selected':''}>${s}</option>`).join('')}</select></label>
   </div>
   ${relatedLinksEditorMarkup(base.related_links)}
   <section class="assignment-edit-members"><div class="assignment-view-section-head"><h3>Assigned Members</h3><span data-selected-count>${existingIds.size} selected</span></div>
    <input type="search" class="assignment-member-search" placeholder="Search member name or ID…">
    <div class="assignment-edit-member-list">${memberRows.map(m=>`<label class="assignment-edit-member-option"><input type="checkbox" name="member_id" value="${esc(m.member_id)}" ${existingIds.has(String(m.member_id))?'checked':''}><span><strong>${esc(m.full_name)}</strong><small>${esc(m.member_id)}${m.role?` · ${esc(m.role)}`:''}${m.status==='Inactive'?' · Inactive':''}</small></span></label>`).join('')}</div>
   </section>
   <p class="assignment-edit-note">All selected members will share the same deadline. A member with delivery submissions, work logs, tasks or payment records cannot be removed from this project assignment.</p>
   <p class="form-message" data-edit-message></p>
   <div class="modal-actions"><button type="button" class="btn ghost" data-close>Cancel</button><button type="submit" class="btn primary">Save Changes</button></div>
  </form>
 </section>`;
 document.body.appendChild(overlay);
 const close=()=>overlay.remove();
 overlay.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 const form=overlay.querySelector('#project-assignment-edit-form');
 mountRelatedLinksEditor(form.querySelector('[data-related-links-editor]'),base.related_links);
 const message=overlay.querySelector('[data-edit-message]');
 const selectedCount=overlay.querySelector('[data-selected-count]');
 const updateCount=()=>{selectedCount.textContent=`${form.querySelectorAll('input[name="member_id"]:checked').length} selected`;};
 form.querySelectorAll('input[name="member_id"]').forEach(cb=>cb.addEventListener('change',updateCount));
 const search=overlay.querySelector('.assignment-member-search');
 search.addEventListener('input',()=>{
  const term=search.value.trim().toLowerCase();
  overlay.querySelectorAll('.assignment-edit-member-option').forEach(label=>{label.hidden=!label.textContent.toLowerCase().includes(term);});
 });
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  message.textContent='';
  const selectedIds=[...new Set([...form.querySelectorAll('input[name="member_id"]:checked')].map(x=>String(x.value)))];
  if(!selectedIds.length){message.textContent='Select at least one member.';return;}
  const existingByMember=new Map(assignmentRows.map(a=>[String(a.member_id),a]));
  const removed=assignmentRows.filter(a=>!selectedIds.includes(String(a.member_id)));
  const added=selectedIds.filter(id=>!existingByMember.has(id));
  if(removed.length){
   if(removed.some(a=>['Delivered','Approved'].includes(a.delivery_status))){
    message.textContent='A delivered member cannot be removed from this assignment. Keep the member selected to preserve the delivery record.';return;
   }
   const removedAssignmentIds=removed.map(a=>a.assignment_id);
   const removedMemberIds=removed.map(a=>a.member_id);
   const checks=await Promise.all([
    supabase.from('delivery_submissions').select('submission_id').in('assignment_id',removedAssignmentIds).limit(1),
    supabase.from('work_logs').select('work_entry_id').in('assignment_id',removedAssignmentIds).limit(1),
    supabase.from('tasks').select('task_id').in('assignment_id',removedAssignmentIds).limit(1),
    supabase.from('payments').select('payment_id').eq('project_id',projectId).in('member_id',removedMemberIds).limit(1),
    supabase.from('project_member_payment_details').select('id').eq('project_id',projectId).in('member_id',removedMemberIds).limit(1)
   ]);
   const failed=checks.find(x=>x.error);
   if(failed){message.textContent=`Could not verify related records before removing a member: ${failed.error.message}`;return;}
   if(checks.some(x=>(x.data||[]).length)){
    message.textContent='A member you unchecked has delivery, task, work-log or payment history. Keep that member selected to preserve the records.';
    return;
   }
   const {error:removeError}=await supabase.from('assignments').delete().in('assignment_id',removedAssignmentIds);
   if(removeError){message.textContent=removeError.message;return;}
  }
  const assignedDate=form.elements.assigned_date.value||null;
  const deadlineValue=form.elements.delivery_deadline_at.value||null;
  const deadlineIso=deadlineValue?new Date(deadlineValue).toISOString():null;
  const dueDate=deadlineValue?deadlineValue.slice(0,10):null;
  const commonPatch={assigned_date:assignedDate,due_date:dueDate,status:form.elements.status.value,related_links:parseRelatedLinks(form.elements.related_links.value)};
  if(revision){commonPatch.delivery_stage='revision';commonPatch.revision_deadline_at=deadlineIso;}
  else{commonPatch.delivery_stage='delivery';commonPatch.delivery_deadline_at=deadlineIso;commonPatch.revision_deadline_at=null;}
  const {error:updateError}=await supabase.from('assignments').update(commonPatch).eq('project_id',projectId);
  if(updateError){message.textContent=updateError.message;return;}
  if(added.length){
   const newRows=added.map(member_id=>({...commonPatch,project_id:projectId,member_id,delivery_status:'Pending',delivery_stage:revision?'revision':'delivery',revision_deadline_at:revision?deadlineIso:null,delivery_deadline_at:revision?base.delivery_deadline_at:deadlineIso,is_project_assignment_owner:false}));
   const {error:insertError}=await supabase.from('assignments').insert(newRows);
   if(insertError){message.textContent=insertError.message;return;}
  }
  const {data:remaining,error:remainingError}=await supabase.from('assignments').select('assignment_id,is_project_assignment_owner').eq('project_id',projectId).order('created_at',{ascending:true});
  if(remainingError){message.textContent=remainingError.message;return;}
  if(remaining?.length&&!remaining.some(a=>a.is_project_assignment_owner)){
   const {error:ownerError}=await supabase.from('assignments').update({is_project_assignment_owner:true}).eq('assignment_id',remaining[0].assignment_id);
   if(ownerError){message.textContent=ownerError.message;return;}
  }
  close();
  await records();
 });
}


async function confirmDeleteProjectAssignment(projectId){
 if(profile?.role!=='admin')return;
 const {data:project,error:projectError}=await supabase.from('projects')
  .select('project_id,project_name,project_code').eq('project_id',projectId).maybeSingle();
 if(projectError){alert(projectError.message);return;}
 const {data:assignmentRows,error:assignmentError}=await supabase.from('assignments')
  .select('assignment_id,member_id,delivery_status').eq('project_id',projectId);
 if(assignmentError){alert(assignmentError.message);return;}
 if(!assignmentRows?.length){alert('No assignment records were found for this project.');return;}

 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open';
 overlay.style.zIndex='12100';
 overlay.innerHTML=`<section class="modal assignment-delete-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="assignment-delete-title" aria-describedby="assignment-delete-description">
  <div class="assignment-delete-topbar">
   <div class="assignment-delete-heading">
    <div class="assignment-delete-heading-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5 21 19H3L12 3.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9v4.5M12 16.5v.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
    <div><span class="assignment-delete-eyebrow">CONFIRM DELETION</span><h2 id="assignment-delete-title">Delete Project Assignment?</h2><p>This action requires your confirmation.</p></div>
   </div>
   <button type="button" class="assignment-delete-close" data-delete-cancel aria-label="Close">×</button>
  </div>
  <div class="assignment-delete-project-card">
   <div class="assignment-delete-project-card-top"><span>PROJECT</span><span class="assignment-delete-member-count">${assignmentRows.length} MEMBER${assignmentRows.length===1?'':'S'}</span></div>
   <strong class="assignment-delete-project-name">${esc(project?.project_name||projectId)}</strong>
   <div class="assignment-delete-meta">
    <div><span>PROJECT ID</span><b>${esc(project?.project_id||projectId)}</b></div>
    <div><span>PROJECT CODE</span><b>${esc(project?.project_code||'—')}</b></div>
   </div>
  </div>
  <div class="assignment-delete-impact">
   <div class="assignment-delete-impact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
   <div><strong>What will be removed?</strong><p>The assignment group for <b>${assignmentRows.length}</b> assigned member(s) will be deleted.</p><small>The original project and its details in Projects will remain unchanged.</small></div>
  </div>
  <p class="assignment-delete-message" id="assignment-delete-description" data-delete-message>Are you sure you want to permanently delete this assignment group?</p>
  <div class="assignment-delete-footer"><span class="assignment-delete-footnote">This action cannot be undone.</span><div class="assignment-delete-buttons"><button type="button" class="btn ghost" data-delete-cancel>Cancel</button><button type="button" class="btn danger" data-delete-confirm><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Yes, Delete</button></div></div>
 </section>`;
 document.body.appendChild(overlay);
 const close=()=>overlay.remove();
 overlay.querySelectorAll('[data-delete-cancel]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 overlay.querySelector('[data-delete-confirm]').addEventListener('click',async e=>{
  const button=e.currentTarget, message=overlay.querySelector('[data-delete-message]');
  button.disabled=true;button.textContent='Checking records…';
  try{
   const assignmentIds=assignmentRows.map(a=>a.assignment_id).filter(Boolean);
   const memberIds=[...new Set(assignmentRows.map(a=>a.member_id).filter(Boolean))];
   const checks=await Promise.all([
    supabase.from('delivery_submissions').select('submission_id').in('assignment_id',assignmentIds).limit(1),
    supabase.from('work_logs').select('work_entry_id').in('assignment_id',assignmentIds).limit(1),
    supabase.from('tasks').select('task_id').in('assignment_id',assignmentIds).limit(1),
    supabase.from('payments').select('payment_id').eq('project_id',projectId).in('member_id',memberIds).limit(1),
    supabase.from('project_member_payment_details').select('id').eq('project_id',projectId).in('member_id',memberIds).limit(1)
   ]);
   const failed=checks.find(result=>result.error);
   if(failed)throw new Error(`Could not verify related records: ${failed.error.message}`);
   if(checks.some(result=>(result.data||[]).length)){
    throw new Error('This assignment has Delivery, Task, Work Log or Payment records. They are protected and must be reviewed/reassigned before this assignment group can be deleted.');
   }
   button.textContent='Deleting…';
   const {error:deleteError}=await supabase.from('assignments').delete().in('assignment_id',assignmentIds);
   if(deleteError)throw deleteError;
   close();
   await records();
  }catch(error){
   message.textContent=error.message||String(error);
   message.classList.add('is-error');
   button.disabled=false;button.textContent='Yes, Delete Assignment';
  }
 });
}


async function openUnlinkedAssignmentView(assignmentId){
 const {data:assignment,error}=await supabase.from('assignments').select('*').eq('assignment_id',assignmentId).maybeSingle();
 if(error){alert(error.message);return;}
 if(!assignment){alert('Assignment record not found.');return;}
 let member=null;
 if(assignment.member_id){const result=await supabase.from('members').select('member_id,full_name,role,phone').eq('member_id',assignment.member_id).maybeSingle();if(result.error){alert(result.error.message);return;}member=result.data;}
 const links=parseRelatedLinks(assignment.related_links);
 openRecordView('Unlinked Assignment Details',{
  assignment_id:assignment.assignment_id,
  project_name:'Not linked to a Project',
  member_name:member?.full_name||assignment.member_id||'—',
  member_id:assignment.member_id,
  member_role:member?.role||null,
  assigned_date:assignment.assigned_date,
  delivery_deadline_at:assignment.delivery_stage==='revision'?(assignment.revision_deadline_at||assignment.delivery_deadline_at):assignment.delivery_deadline_at,
  assignment_status:assignment.status,
  delivery_status:assignment.delivery_status,
  related_links:links,
  notes:assignment.notes
 });
}

async function confirmDeleteUnlinkedAssignment(assignmentId){
 if(profile?.role!=='admin')return;
 const {data:assignment,error}=await supabase.from('assignments').select('*').eq('assignment_id',assignmentId).maybeSingle();
 if(error){alert(error.message);return;}
 if(!assignment){alert('Assignment record not found.');return;}
 const {data:member}=assignment.member_id?await supabase.from('members').select('member_id,full_name').eq('member_id',assignment.member_id).maybeSingle():{data:null};
 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open';overlay.style.zIndex='12120';
 overlay.innerHTML=`<section class="modal assignment-delete-confirm-modal" role="dialog" aria-modal="true">
  <div class="assignment-delete-topbar"><div class="assignment-delete-heading"><div class="assignment-delete-heading-icon" aria-hidden="true">!</div><div><span class="assignment-delete-eyebrow">CONFIRM DELETION</span><h2>Delete Unlinked Assignment?</h2><p>Please confirm this action.</p></div></div><button type="button" class="assignment-delete-close" data-cancel aria-label="Close">×</button></div>
  <div class="assignment-delete-project-card"><div class="assignment-delete-project-card-top"><span>ASSIGNMENT</span><span class="assignment-delete-member-count">1 MEMBER</span></div><strong class="assignment-delete-project-name">${esc(member?.full_name||assignment.member_id||'Unknown Member')}</strong><div class="assignment-delete-meta"><div><span>ASSIGNMENT ID</span><b>${esc(assignment.assignment_id)}</b></div><div><span>PROJECT</span><b>Not linked</b></div></div></div>
  <div class="assignment-delete-impact"><div class="assignment-delete-impact-icon" aria-hidden="true">⌫</div><div><strong>What will be removed?</strong><p>This unlinked assignment record will be deleted.</p><small>Member profile and other Projects will remain unchanged.</small></div></div>
  <p class="assignment-delete-message" data-message>Are you sure you want to permanently delete this assignment?</p>
  <div class="assignment-delete-footer"><span class="assignment-delete-footnote">This action cannot be undone.</span><div class="assignment-delete-buttons"><button type="button" class="btn ghost" data-cancel>Cancel</button><button type="button" class="btn danger" data-confirm>Yes, Delete</button></div></div>
 </section>`;
 document.body.appendChild(overlay);
 const close=()=>overlay.remove();
 overlay.querySelectorAll('[data-cancel]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 overlay.querySelector('[data-confirm]').addEventListener('click',async e=>{
  const button=e.currentTarget,message=overlay.querySelector('[data-message]');button.disabled=true;button.textContent='Checking records…';
  try{
   const checks=await Promise.all([
    supabase.from('delivery_submissions').select('submission_id').eq('assignment_id',assignmentId).limit(1),
    supabase.from('work_logs').select('work_entry_id').eq('assignment_id',assignmentId).limit(1),
    supabase.from('tasks').select('task_id').eq('assignment_id',assignmentId).limit(1),
    assignment.member_id?supabase.from('payments').select('payment_id').is('project_id',null).eq('member_id',assignment.member_id).limit(1):Promise.resolve({data:[],error:null})
   ]);
   const failed=checks.find(x=>x.error);if(failed)throw new Error(`Could not verify related records: ${failed.error.message}`);
   if(checks.some(x=>(x.data||[]).length))throw new Error('This assignment has Delivery, Task, Work Log or Payment history. The record is protected and cannot be deleted until that history is reviewed.');
   button.textContent='Deleting…';
   const {error:deleteError}=await supabase.from('assignments').delete().eq('assignment_id',assignmentId);
   if(deleteError)throw deleteError;
   close();await records();
  }catch(err){message.textContent=err.message||String(err);message.classList.add('is-error');button.disabled=false;button.textContent='Yes, Delete';}
 });
}


function openProjectMemberDeliveryManager(projectId,projectTitle,assignmentRows,getMemberName,getMemberRecord){
 const getName=getMemberName||((id)=>id||'Member');
 const getRecord=getMemberRecord||(()=>null);
 const items=(assignmentRows||[]).filter(a=>a.member_id).slice().sort((a,b)=>String(getName(a.member_id)).localeCompare(String(getName(b.member_id))));
 const completed=items.filter(a=>a.delivery_status==='Approved').length;
 const delivered=items.filter(a=>a.delivery_status==='Delivered').length;
 const pending=items.filter(a=>!['Delivered','Approved'].includes(a.delivery_status)).length;
 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open';
 overlay.style.zIndex='12040';
 const isTemporary=member=>{
  const role=String(member?.role||'').trim().toLowerCase();
  const name=String(member?.full_name||'').trim().toLowerCase();
  return role==='temporary member'||name==='temporary member'||name.startsWith('temporary member (');
 };
 const temporaryName=member=>{
  const fullName=String(member?.full_name||'').trim();
  const match=fullName.match(/^Temporary Member\s*\((.*?)\)\s*$/i);
  return match?match[1].trim():'';
 };
 const renderItems=()=>items.map(a=>{
  const approved=a.delivery_status==='Approved';
  const isDelivered=a.delivery_status==='Delivered';
  const member=getRecord(a.member_id);
  const displayName=getName(a.member_id);
  const phone=String(member?.phone||'').trim();
  const temporary=isTemporary(member);
  const deliveryState=approved?'Completed':assignmentIsLate(a)?'Late':isDelivered?'Delivered':a.delivery_stage==='revision'?'In Revision':a.delivery_status||'Pending';
  return `<div class="assignment-delivery-manager-row ${temporary?'is-temporary-member':''}">
   <div class="assignment-delivery-avatar">${esc(String(displayName||'M').trim().slice(0,1).toUpperCase())}</div>
   <div class="assignment-delivery-manager-person">
    <strong>${esc(displayName)}</strong>
    <small>${esc(a.member_id)}</small>
    ${temporary?`<small class="assignment-temporary-phone">${phone?`Mobile: ${esc(phone)}`:'Mobile number not added yet'}</small>`:''}
   </div>
   <div class="assignment-delivery-manager-status">${status(deliveryState)}</div>
   <div class="assignment-delivery-manager-actions">
    ${temporary?`<button type="button" class="btn ghost assignment-temp-edit-button" data-edit-temp-member="${esc(a.member_id)}">Edit Details</button>`:''}
    ${approved?'':`<button type="button" class="btn ${isDelivered?'ghost':'primary'}" data-manager-submit="${esc(a.assignment_id)}">${isDelivered?'Resubmit':'Deliver'}</button>`}
   </div>
  </div>`;
 }).join('');
 overlay.innerHTML=`<section class="modal assignment-delivery-manager-modal" role="dialog" aria-modal="true">
  <div class="modal-head assignment-delivery-manager-head">
   <div><span class="assignment-delivery-eyebrow">PROJECT DELIVERY</span><h2>Manage Member Deliveries</h2><p>${esc(projectTitle)}</p></div>
   <button type="button" class="btn ghost" data-delivery-manager-close aria-label="Close">✕</button>
  </div>
  <div class="assignment-delivery-manager-summary">
   <div><strong>${items.length}</strong><span>Assigned Members</span></div>
   <div><strong>${completed}</strong><span>Completed</span></div>
   <div><strong>${delivered}</strong><span>Submitted · Awaiting Review</span></div>
  </div>
  <div class="assignment-delivery-manager-list">${items.length?renderItems():'<div class="empty">No assigned members found.</div>'}</div>
  <div class="modal-actions"><button type="button" class="btn ghost" data-delivery-manager-close>Close</button></div>
 </section>`;
 document.body.appendChild(overlay);
 const close=()=>overlay.remove();
 overlay.querySelectorAll('[data-delivery-manager-close]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 overlay.addEventListener('click',e=>{
  const editButton=e.target.closest('[data-edit-temp-member]');
  if(editButton){
   const memberId=String(editButton.dataset.editTempMember);
   const member=getRecord(memberId);
   if(!member)return;
   openTemporaryMemberDetailsEditor(member,async updated=>{
    Object.assign(member,updated);
    const list=overlay.querySelector('.assignment-delivery-manager-list');
    if(list)list.innerHTML=renderItems();
    try{await records();}catch(err){console.warn('Assignment list refresh failed after temporary member update:',err);}
   });
   return;
  }
  const submitButton=e.target.closest('[data-manager-submit]');
  if(submitButton){
   const a=items.find(x=>String(x.assignment_id)===String(submitButton.dataset.managerSubmit));
   if(!a)return;
   close();
   memberSubmit(a.assignment_id,projectTitle,a,getName(a.member_id));
  }
 });
}

function openTemporaryMemberDetailsEditor(member,onSaved){
 const current=String(member.full_name||'').trim().match(/^Temporary Member\s*\((.*?)\)\s*$/i);
 const initialName=current?current[1].trim():'';
 const initialPhone=String(member.phone||'').trim();
 const layer=document.createElement('div');
 layer.className='modal-backdrop open assignment-temp-member-edit-backdrop';
 layer.style.zIndex='12070';
 layer.innerHTML=`<section class="modal assignment-temp-member-edit-modal" role="dialog" aria-modal="true" aria-labelledby="assignment-temp-member-edit-title">
  <div class="modal-head">
   <div><span class="assignment-delivery-eyebrow">TEMPORARY MEMBER</span><h2 id="assignment-temp-member-edit-title">Member Details</h2><p class="muted">${esc(member.member_id||'')}</p></div>
   <button type="button" class="btn ghost" data-temp-edit-close aria-label="Close">✕</button>
  </div>
  <form data-temp-member-form>
   <label>Member Name<input type="text" name="member_name" value="${esc(initialName)}" placeholder="Enter member name" maxlength="120" required></label>
   <label>Mobile Number<input type="tel" name="phone" value="${esc(initialPhone)}" placeholder="01XXXXXXXXX" inputmode="numeric" maxlength="14" required></label>
   <p class="assignment-temp-member-help">Use a valid 11-digit Bangladesh mobile number. This updates the existing Temporary Member; the Member ID and delivery history remain unchanged.</p>
   <p class="assignment-temp-member-error" data-temp-member-error hidden></p>
   <div class="modal-actions"><button type="button" class="btn ghost" data-temp-edit-close>Cancel</button><button type="submit" class="btn primary">Save Details</button></div>
  </form>
 </section>`;
 document.body.appendChild(layer);
 const close=()=>layer.remove();
 layer.querySelectorAll('[data-temp-edit-close]').forEach(button=>button.addEventListener('click',close));
 layer.addEventListener('click',event=>{if(event.target===layer)close();});
 const form=layer.querySelector('[data-temp-member-form]');
 const error=layer.querySelector('[data-temp-member-error]');
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  error.hidden=true;error.textContent='';
  const name=String(form.elements.member_name.value||'').trim();
  const rawPhone=String(form.elements.phone.value||'').trim();
  const digits=rawPhone.replace(/\D/g,'').replace(/^880/,'0');
  if(!name){error.textContent='Enter the Temporary Member name.';error.hidden=false;return;}
  if(!/^01[3-9]\d{8}$/.test(digits)){error.textContent='Enter a valid 11-digit Bangladesh mobile number.';error.hidden=false;return;}
  const save=form.querySelector('[type="submit"]');
  save.disabled=true;save.textContent='Saving…';
  const {error:saveError}=await supabase.from('members')
   .update({full_name:`Temporary Member (${name})`,phone:digits,role:'Temporary Member'})
   .eq('member_id',member.member_id);
  if(saveError){
   error.textContent=saveError.message||'Could not save member details.';
   error.hidden=false;save.disabled=false;save.textContent='Save Details';return;
  }
  const updated={full_name:`Temporary Member (${name})`,phone:digits,role:'Temporary Member'};
  close();
  if(typeof onSaved==='function')await onSaved(updated);
 });
}
async function records(){
 const cfg=configs[page];let rows=page==='payments'?[]:await query(cfg.table);

 if(page==='members'){
   const memberStatusOrder={active:0,inactive:1,'on leave':2};
   const isTemporaryMember=m=>String(m?.role||'').trim().toLowerCase()==='temporary member'||String(m?.full_name||'').trim().toLowerCase()==='temporary member'||String(m?.full_name||'').trim().toLowerCase().startsWith('temporary member (');
   rows.sort((a,b)=>
    Number(isTemporaryMember(a))-Number(isTemporaryMember(b))||
    (memberStatusOrder[String(a.status||'').trim().toLowerCase()]??99)-(memberStatusOrder[String(b.status||'').trim().toLowerCase()]??99)||
    String(a.full_name||'').localeCompare(String(b.full_name||''))
   );
 }
 let projects=[],members=[],assignments=[],assignmentLatestSubmissions=new Map();
 if(page==='payments'){
  const [memberResult,projectResult,transactionResult]=await Promise.all([
   supabase.from('members').select('member_id,full_name,role').order('full_name',{ascending:true}).limit(10000),
   supabase.from('projects').select('project_id,project_code,id,project_name').limit(10000),
   (()=>{let q=supabase.from('project_worker_payment_transactions').select('*').order('payment_date',{ascending:false}).order('created_at',{ascending:false}).limit(50000);if(profile?.role!=='admin')q=q.eq('member_id',profile.member_id);return q;})()
  ]);
  if(memberResult.error)throw memberResult.error;
  if(projectResult.error)throw projectResult.error;
  if(transactionResult.error)throw transactionResult.error;
  let paymentMembers=memberResult.data||[];
  if(profile?.role!=='admin')paymentMembers=paymentMembers.filter(m=>String(m.member_id)===String(profile.member_id));
  members=paymentMembers;
  projects=projectResult.data||[];
  const memberMap=new Map(paymentMembers.map(m=>[String(m.member_id),m]));
  const projectMap=new Map();
  projects.forEach(p=>[p.project_id,p.project_code,p.id].filter(v=>v!==null&&v!==undefined&&String(v).trim()).forEach(v=>projectMap.set(String(v),p)));
  rows=(transactionResult.data||[]).map(tx=>{
   const member=memberMap.get(String(tx.member_id||''));
   const project=projectMap.get(String(tx.project_id||''));
   const cancelled=tx.is_cancelled===true||String(tx.is_cancelled).toLowerCase()==='true';
   return {
    ...tx,
    payment_id:tx.id,
    payment_type:'Member Payment',
    currency:'BDT',
    method:tx.payment_gateway||tx.payment_method||'—',
    transaction_reference:tx.transaction_id||tx.transaction_reference||'—',
    status:cancelled?'Cancelled':'Paid',
    _member_name:member?.full_name||tx.member_id||'Unknown member',
    _project_name:project?.project_name||tx.project_id||'—',
    _project_code:project?.project_code||''
   };
  }).sort((a,b)=>(Date.parse(b.payment_date||b.created_at||'')||0)-(Date.parse(a.payment_date||a.created_at||'')||0));
 }
 let workLogProjectBoard={members:[],projects:[]};
 if(page==='work_logs'){
   const [projectResult,memberResult,assignmentResult,submissionResult]=await Promise.all([
    supabase.from('projects').select('*').order('created_at',{ascending:false}).limit(10000),
    supabase.from('members').select('*').order('full_name').limit(10000),
    supabase.from('assignments').select('*').order('created_at',{ascending:false}).limit(20000),
    supabase.from('delivery_submissions').select('*').order('submitted_at',{ascending:false}).limit(20000)
   ]);
   const workLogLoadError=projectResult.error||memberResult.error||assignmentResult.error||submissionResult.error;
   if(workLogLoadError)throw workLogLoadError;
   projects=projectResult.data||[];
   members=memberResult.data||[];
   assignments=await hideUnconfirmedLegacyAutoAssignments(assignmentResult.data||[]);
   const projectByRef=new Map();
   projects.forEach(p=>[p.project_id,p.project_code,p.id].filter(v=>v!==null&&v!==undefined&&String(v).trim()).forEach(v=>projectByRef.set(String(v),p)));
   const latestSubmission=new Map();
   (submissionResult.data||[]).forEach(sub=>{
    const aid=String(sub.assignment_id||'');
    if(aid&&!latestSubmission.has(aid))latestSubmission.set(aid,sub);
   });
   const memberById=new Map(members.map(m=>[String(m.member_id),m]));
   const grouped=new Map();
   assignments.forEach(a=>{
    const memberId=String(a.member_id||'');
    const project=projectByRef.get(String(a.project_id||''));
    const member=memberById.get(memberId);
    if(!member||!project||!memberId)return;
    const sub=latestSubmission.get(String(a.assignment_id||''))||null;
    const projectStatus=String(project.status||'').trim().toLowerCase();
    const submissionStatus=String(sub?.status||'').trim().toLowerCase();
    const deliveryStatus=String(a.delivery_status||'').trim().toLowerCase();
    const isCancelled=['cancelled','canceled'].includes(projectStatus);
    const hasDelivery=!!sub||['delivered','submitted','approved','accepted','pending review','revision requested','rejected'].includes(deliveryStatus);
    let bucket='';
    if(isCancelled)bucket='cancelled';
    else if(hasDelivery)bucket='delivery';
    else if(['ongoing','in progress','active','in revision'].includes(projectStatus)||String(a.delivery_stage||'').toLowerCase()==='revision')bucket='ongoing';
    if(!bucket)return;
    const statusLabel=sub?.status||(
      ['approved','accepted'].includes(deliveryStatus)?'Accepted':
      ['delivered','submitted'].includes(deliveryStatus)?'Submitted':
      deliveryStatus==='rejected'?'Rejected':
      deliveryStatus==='revision requested'?'Revision Requested':
      'Not Submitted'
    );
    const row={
      member_id:memberId,member_name:member.full_name||memberId,
      project_id:project.project_id||a.project_id,project_name:project.project_name||'Untitled Project',
      project_code:project.project_code||project.project_id||'—',project_status:project.status||'—',
      delivery_status:statusLabel,assigned_date:a.assigned_date||'',
      deadline:a.delivery_deadline_at||a.revision_deadline_at||a.due_date||'',
      submitted_at:sub?.submitted_at||a.delivered_at||'',
      assignment_id:a.assignment_id||''
    };
    if(!grouped.has(memberId))grouped.set(memberId,{member,delivery:[],ongoing:[],cancelled:[]});
    grouped.get(memberId)[bucket].push(row);
   });
   const dateSort=(a,b)=>(Date.parse(b.submitted_at||b.deadline||b.assigned_date||'')||0)-(Date.parse(a.submitted_at||a.deadline||a.assigned_date||'')||0);
   workLogProjectBoard.members=[...grouped.values()].map(g=>{
    ['delivery','ongoing','cancelled'].forEach(k=>g[k].sort(dateSort));
    return g;
   }).sort((a,b)=>String(a.member.full_name||'').localeCompare(String(b.member.full_name||'')));
 }
 if(page==='projects'||page==='assignments'){
   [projects,members,assignments]=await Promise.all([query('projects'),query('members'),query('assignments')]);
   if(page==='assignments'){
    const [{data:allAssignmentRows,error:allAssignmentRowsError},{data:assignmentSubmissions,error:assignmentSubmissionsError}]=await Promise.all([
     supabase.from('assignments').select('*').order('created_at',{ascending:false}).limit(10000),
     supabase.from('delivery_submissions').select('submission_id,assignment_id,status,submitted_at').order('submitted_at',{ascending:false}).limit(5000)
    ]);
    if(allAssignmentRowsError)throw allAssignmentRowsError;
    if(assignmentSubmissionsError)throw assignmentSubmissionsError;
    for(const sub of (assignmentSubmissions||[])){
     if(sub.assignment_id&&!assignmentLatestSubmissions.has(String(sub.assignment_id)))assignmentLatestSubmissions.set(String(sub.assignment_id),sub);
    }
    assignments=allAssignmentRows||[];
    assignments=await hideUnconfirmedLegacyAutoAssignments(assignments);
    rows=assignments.slice();
    const clearedProjects=(projects||[]).filter(p=>isClearedProjectStatus(p.status));
    const clearedProjectIds=new Set(clearedProjects
      .filter(p=>p.project_id!==null&&p.project_id!==undefined&&String(p.project_id).trim()!=='')
      .map(p=>String(p.project_id).trim()));
    rows=rows.filter(a=>!clearedProjectIds.has(String(a.project_id||'').trim()));
    assignments=assignments.filter(a=>!clearedProjectIds.has(String(a.project_id||'').trim()));
   }
 }
 window.__rows=rows;
 if(page==='tasks'&&profile.role==='admin'){
   const [projectResult,memberResult,assignmentResult]=await Promise.all([
    supabase.from('projects').select('*').order('created_at',{ascending:false}).limit(5000),
    supabase.from('members').select('*').order('full_name').limit(5000),
    supabase.from('assignments').select('*').order('created_at',{ascending:false}).limit(10000)
   ]);
   const loadError=projectResult.error||memberResult.error||assignmentResult.error;if(loadError)throw loadError;
   projects=projectResult.data||[];members=memberResult.data||[];
   assignments=await hideUnconfirmedLegacyAutoAssignments(assignmentResult.data||[]);
 }else if(page==='tasks'){
   const [memberResult,assignmentResult]=await Promise.all([
    query('members'),
    supabase.from('assignments').select('*').eq('member_id',profile.member_id).order('created_at',{ascending:false}).limit(5000)
   ]);
   if(assignmentResult.error)throw assignmentResult.error;
   members=memberResult;assignments=await hideUnconfirmedLegacyAutoAssignments(assignmentResult.data||[]);
 }
 const projectName=id=>projects.find(p=>String(p.project_id)===String(id))?.project_name||id||'—';
 const memberName=id=>members.find(m=>String(m.member_id)===String(id))?.full_name||id||'—';
 const workLogProjectBoardHtml=page==='work_logs'?`<div class="card worklog-project-board" style="margin-bottom:14px">
  <div class="card-head"><h3>Member-wise Project Activity</h3><span>${workLogProjectBoard.members.length} members</span></div>
  <div class="toolbar" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0">
   <input class="search" id="worklog-project-search" placeholder="Search member, project, code or status…" style="min-width:220px;flex:1">
   <label class="muted" style="font-size:12px;display:flex;align-items:center;gap:6px">Rows <select id="worklog-project-size" style="width:76px;padding:8px;border:1px solid #d7dee8;border-radius:8px"><option value="10">10</option><option value="50">50</option><option value="100">100</option></select></label>
   <button class="btn ghost" id="worklog-project-pdf" type="button">Export PDF</button>
   <button class="btn ghost" id="worklog-project-excel" type="button">Export Excel</button>
  </div>
  <div id="worklog-member-project-list"></div>
  <div class="toolbar" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px">
   <span id="worklog-project-page-info" class="muted" style="font-size:12px"></span>
   <div style="display:flex;gap:8px"><button class="btn ghost" id="worklog-project-prev" type="button">Previous</button><button class="btn ghost" id="worklog-project-next" type="button">Next</button></div>
  </div>
 </div>`:'';
 if(page==='assignments')rows.forEach(a=>{const p=projects.find(x=>String(x.project_id)===String(a.project_id));a._project_name=p?.project_name||'';a._project_code=p?.project_code||'';a._member_name=memberName(a.member_id);});
 const pct=p=>{const a=assignments.filter(x=>String(x.project_id)===String(p.project_id));const delivered=a.filter(x=>['Delivered','Approved'].includes(x.delivery_status)).length;return {total:a.length,delivered,pct:a.length?Math.round(delivered/a.length*100):0};};
 if(page==='members'){
   const overviewId=new URLSearchParams(location.search).get('member');
   if(overviewId){await memberOverview(overviewId);return;}
 }
 let memberAssignedProjects=[];
 if(page==='tasks'){
   const projectFields=profile.role==='admin'?'*':'id,project_id,project_name,project_code,project_type,status,source_platform,category,start_date,end_date,project_link,related_links,payment_timespan,created_at';
   const assignedIds=[...new Set((assignments||[]).map(a=>String(a.project_id||'').trim()).filter(Boolean))];
   if(profile.role==='admin'){
     const assignedSet=new Set(assignedIds);
     memberAssignedProjects=(projects||[]).filter(p=>[p.project_id,p.project_code,p.id].some(v=>v!==null&&v!==undefined&&assignedSet.has(String(v))));
   }else if(assignedIds.length){
     // Text project keys must be queried only against text columns; UUIDs use projects.id.
     const uuidPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
     const uuidIds=assignedIds.filter(v=>uuidPattern.test(v));
     const textIds=assignedIds.filter(v=>!uuidPattern.test(v));
     const lookups=[];
     if(textIds.length){
       const [byProjectId,byProjectCode]=await Promise.all([
         supabase.from('projects').select(projectFields).in('project_id',textIds),
         supabase.from('projects').select(projectFields).in('project_code',textIds)
       ]);
       if(byProjectId.error)throw byProjectId.error;
       if(byProjectCode.error)throw byProjectCode.error;
       lookups.push(...(byProjectId.data||[]),...(byProjectCode.data||[]));
     }
     if(uuidIds.length){
       const {data,error}=await supabase.from('projects').select(projectFields).in('id',uuidIds);
       if(error)throw error;
       lookups.push(...(data||[]));
     }
     const unique=new Map();
     lookups.forEach(p=>{const keys=[p.project_id,p.project_code,p.id].filter(Boolean).map(String);if(keys.some(k=>assignedIds.includes(k)))unique.set(String(p.project_id||p.id||p.project_code),p);});
     memberAssignedProjects=[...unique.values()];
   }
   const projectStatusRank=p=>{
     const s=String(p.status||'').trim().toLowerCase();
     if(['ongoing','in progress','active'].includes(s))return 0;
     if(['planned','on hold','pending'].includes(s))return 1;
     if(['completed','complete','done'].includes(s))return 2;
     if(['cancelled','canceled'].includes(s))return 3;
     return 1;
   };
   memberAssignedProjects.sort((a,b)=>
     projectStatusRank(a)-projectStatusRank(b)||
     (Date.parse(b.created_at||b.start_date||'')||0)-(Date.parse(a.created_at||a.start_date||'')||0)||
     String(a.project_name||'').localeCompare(String(b.project_name||''))
   );
 }

 const projectTable=arr=>arr.length?`<div class="table-wrap"><table><thead><tr><th>Project</th><th>Code</th><th>Platform</th><th>Status</th><th>Price (USD)</th><th>Project Owner</th><th>Assigned Members</th><th>Action</th></tr></thead><tbody>${arr.map(p=>{const assigned=assignments.filter(a=>String(a.project_id)===String(p.project_id));const names=assigned.map(a=>memberName(a.member_id)).filter(Boolean);return `<tr><td>${esc(p.project_name)}</td><td>${esc(p.project_code||p.project_id||'—')}</td><td>${esc(p.source_platform||'—')}</td><td>${status(p.status||'—')}</td><td>${esc(p.price_usd??'—')}</td><td>${esc(members.find(m=>String(m.member_id)===String(p.owner_member_id))?.full_name||'—')}</td><td>${names.length?names.map(esc).join(', '):'<span class="muted">No one has been assigned yet.</span>'}</td>${deleteCell('projects',p)}</tr>`}).join('')}</tbody></table></div>`:'<div class="empty">No projects yet.</div>';
  const assignmentTable=arr=>{
   if(!arr.length)return '<div class="empty">No assignments yet. Click Add New, select a Project to load its pre-assigned members, then Save. The Project will appear here only after it is saved as an assignment.</div>';
   const groups=new Map();
   arr.forEach(a=>{
    const projectKey=String(a.project_id||'').trim()||`__unlinked_${a.assignment_id}`;
    if(!groups.has(projectKey))groups.set(projectKey,[]);
    groups.get(projectKey).push(a);
   });
   const grouped=[...groups.entries()].map(([key,items])=>({
    key,items:items.sort((a,b)=>String(memberName(a.member_id)).localeCompare(String(memberName(b.member_id))))
   })).sort((a,b)=>String(projectName(a.key)).localeCompare(String(projectName(b.key))));
   const displayDate=raw=>raw?formatDateDisplay(raw):'—';
   return `<div class="table-wrap assignment-project-table-wrap"><table class="assignment-project-table">
    <thead><tr><th>Project</th><th>Project Code</th><th>Assigned Members</th><th>Member IDs</th><th>Delivery Options</th><th>Assigned Date</th><th>Shared Deadline</th><th>Countdown</th><th>Delivery Status</th><th>Delivery Date</th>${profile?.role==='admin'?'<th>Action</th>':''}</tr></thead>
    <tbody>${grouped.map(group=>{
     const items=group.items,first=items[0],project=projects.find(p=>String(p.project_id)===String(first.project_id));
     const projectCode=project?.project_code||'—';
     const memberNames=[...new Set(items.map(a=>memberName(a.member_id)).filter(Boolean))];
     const memberIds=[...new Set(items.map(a=>String(a.member_id||'')).filter(Boolean))];
     const assignedDates=items.map(a=>a.assigned_date).filter(Boolean).sort();
     const assignedDate=assignedDates[0]||null;
     const inRevision=items.some(a=>a.delivery_stage==='revision');
     const latestFor=a=>assignmentLatestSubmissions.get(String(a.assignment_id||''))||null;
     const deadlineValues=items.map(a=>assignmentDeadline(a)).filter(Boolean).sort((a,b)=>a-b);
     const commonDeadline=deadlineValues[0]||null;
     const allDelivered=items.every(a=>assignmentHasDelivered(a,latestFor(a)));
     const deliveredCount=items.filter(a=>assignmentHasDelivered(a,latestFor(a))).length;
     const lateCount=items.filter(a=>assignmentIsLate(a,latestFor(a))).length;
     const isLate=!allDelivered&&lateCount>0;
     const groupStatus=allDelivered?'Delivered':isLate?'Late':inRevision?'In Revision':deliveredCount?'Partially Delivered':items.every(a=>a.delivery_status==='Rejected')?'Rejected':'Pending';
     const latestDelivery=items.map(a=>a.delivered_at).filter(Boolean).sort().at(-1)||null;
     const countdown=allDelivered?'<span class="pill green">Completed</span>':!commonDeadline?'<span class="muted">Deadline not set</span>':isLate?'<span class="assignment-countdown assignment-countdown-expired pill red" data-expired="true">00:00:00</span>':(()=>{
      const remaining=commonDeadline.getTime()-Date.now();
      if(remaining<=0)return '<span class="assignment-countdown assignment-countdown-expired pill red" data-expired="true">00:00:00</span>';
      return `<span class="assignment-countdown" data-deadline="${commonDeadline.getTime()}" data-phase="${inRevision?'revision':'delivery'}" data-project-group="${esc(first.project_id||'')}">--</span>`;
     })();
     const memberDeliveryCell=profile?.role==='admin'&&first.project_id?(()=>{
      const assignedCount=items.filter(a=>a.member_id).length;
      const deliveredMembers=items.filter(a=>a.member_id&&['Delivered','Approved'].includes(a.delivery_status)).length;
      const pendingMembers=Math.max(0,assignedCount-deliveredMembers);
      return `<div class="assignment-delivery-manage"><div class="assignment-delivery-manage-count"><strong>${assignedCount} member${assignedCount===1?'':'s'}</strong><small>${deliveredMembers} delivered · ${pendingMembers} pending</small></div><button type="button" class="btn primary" data-manage-member-delivery="${esc(first.project_id)}">Manage Deliveries</button></div>`;
     })():profile?.role==='admin'?'<span class="muted">Project not linked</span>':'—';
     const actionCell=profile?.role!=='admin'?'—':first.project_id?`<div class="assignment-project-actions assignment-project-actions-full"><button class="btn ghost" data-view-assignment-project="${esc(first.project_id)}">View</button><button class="btn ghost" data-edit-assignment-project="${esc(first.project_id)}">Edit</button><button class="btn danger" data-delete-project-assignment="${esc(first.project_id)}">Delete</button></div>`:`<div class="assignment-project-actions assignment-project-actions-full"><button class="btn ghost" data-view-unlinked-assignment="${esc(first.assignment_id)}">View</button><button class="btn ghost" data-edit-unlinked-assignment="${esc(first.assignment_id)}">Edit</button><button class="btn danger" data-delete-unlinked-assignment="${esc(first.assignment_id)}">Delete</button></div>`;
     return `<tr>
      <td class="assignment-project-name"><div class="assignment-project-name-scroll" title="${esc(project?.project_name||(first.project_id?projectName(first.project_id):'Project not linked'))}"><strong>${esc(project?.project_name||(first.project_id?projectName(first.project_id):'Project not linked'))}</strong></div></td>
      <td><div class="assignment-cell-scroll" title="${esc(projectCode)}">${esc(projectCode)}</div></td>
      <td class="assignment-member-list"><div class="assignment-cell-scroll" title="${esc(memberNames.join(', ')||'—')}">${esc(memberNames.join(', ')||'—')}</div></td>
      <td class="assignment-member-ids"><div class="assignment-cell-scroll" title="${esc(memberIds.join(', ')||'—')}">${esc(memberIds.join(', ')||'—')}</div></td>
      <td class="assignment-member-delivery-cell">${memberDeliveryCell}</td>
      <td>${esc(displayDate(assignedDate))}</td>
      <td>${esc(commonDeadline?formatDateTimeDisplay(commonDeadline.toISOString()):'—')}</td>
      <td><div class="assignment-countdown-cell">${countdown}</div></td>
      <td><span data-project-status="${esc(first.project_id||'')}">${status(groupStatus)}</span></td>
      <td>${esc(displayDate(latestDelivery))}</td>
      ${profile?.role==='admin'?`<td>${actionCell}</td>`:''}
     </tr>`;
    }).join('')}</tbody>
   </table></div>`;
  };
  const memberTable=arr=>arr.length?`<div class="table-wrap"><table><thead><tr><th>Member ID</th><th>Name</th><th>Role</th><th>Phone</th><th>Email</th><th>Status</th><th>Overview</th><th>Action</th></tr></thead><tbody>${arr.map(m=>`<tr><td>${esc(m.member_id)}</td><td>${esc(m.full_name)}</td><td>${esc(m.role||'—')}</td><td>${esc(m.phone||'—')}</td><td>${esc(m.email||'—')}</td><td>${status(m.status)}</td><td><button class="btn primary" data-member-overview="${esc(m.member_id)}">View Overview</button></td>${deleteCell('members',m)}</tr>`).join('')}</tbody></table></div>`:'<div class="empty">No team members yet.</div>';
 const paymentHistoryTable=arr=>arr.length?`<div class="table-wrap payment-history-table-wrap"><table class="payment-history-table"><thead><tr><th>Payment Date</th><th>Member</th><th>Project</th><th>Payment Type</th><th>Amount</th><th>Method</th><th>Transaction ID</th><th>Payment Status</th><th>Action</th></tr></thead><tbody>${arr.map(r=>`<tr><td><strong>${esc(formatDateDisplay(r.payment_date||r.created_at||''))}</strong><small class="payment-history-time">${esc(r.created_at?formatDateTimeDisplay(r.created_at):'')}</small></td><td><div class="payment-history-member"><span class="payment-history-avatar">${esc(String(r._member_name||'M').trim().slice(0,1).toUpperCase())}</span><span><strong>${esc(r._member_name||r.member_id||'—')}</strong><small>${esc(r.member_id||'')}</small></span></div></td><td><strong>${esc(r._project_name||'—')}</strong>${r._project_code?`<small class="payment-history-time">${esc(r._project_code)}</small>`:''}</td><td>${esc(r.payment_type||'—')}</td><td><strong class="payment-history-amount">${esc(`BDT ${Number(r.amount||0).toLocaleString('en-BD',{minimumFractionDigits:2,maximumFractionDigits:2})}`)}</strong><small class="payment-history-time">${esc(r.currency||'BDT')}</small></td><td>${esc(r.method||'—')}</td><td>${esc(r.transaction_reference||'—')}</td><td>${status(r.status||'—')}</td><td><button class="btn ghost" data-view-record="payments" data-view-id="${esc(r.payment_id||'')}" data-view-key="payment_id">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty payment-history-empty"><strong>No payment history found</strong><span>Payment transactions will appear here once recorded.</span></div>';
 const render=arr=>page==='payments'?paymentHistoryTable(arr):page==='projects'?projectTable(arr):page==='assignments'?assignmentTable(arr):page==='members'?memberTable(arr):renderTable(arr,columns[page]);
 const lowerRecordsCard=page==='tasks'?'':page==='payments'?`<div class="card payment-history-card"><div class="payment-history-toolbar"><div class="payment-history-filter"><label for="payment-member-filter">MEMBER FILTER</label><select id="payment-member-filter" class="input"><option value="">All Members</option>${members.map(m=>`<option value="${esc(m.member_id)}">${esc(m.full_name||m.member_id)} · ${esc(m.member_id)}</option>`).join('')}</select></div><div class="payment-history-search"><label for="search">SEARCH HISTORY</label><input class="search" id="search" placeholder="Search member, project, transaction ID…" /></div><label class="payment-history-rows">Rows<select id="page-size" class="input"><option value="10">10</option><option value="50">50</option><option value="100">100</option></select></label><div class="payment-history-export"><button class="btn ghost" type="button" id="export-pdf">Export PDF</button><button class="btn ghost" type="button" id="export-excel">Export Excel</button></div><span class="payment-history-record-count" id="records-count">0 records</span></div><div class="payment-history-section-head"><div><span class="payment-history-eyebrow">TRANSACTION REGISTER</span><h3>Payment History</h3><p>Complete, member-wise record of payments made.</p></div><span class="payment-history-live"><i></i> Live records</span></div><div id="table-area"></div><div class="payment-history-pagination" id="pagination-controls"><span id="page-info" class="muted"></span><div><button class="btn ghost" type="button" id="page-prev">Previous</button><button class="btn ghost" type="button" id="page-next">Next</button></div></div></div>`:`<div class="card"><div class="toolbar" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><input class="search" id="search" placeholder="Search ${esc(cfg.title||page)}…" style="min-width:220px;flex:1"><label class="muted" style="font-size:12px;display:flex;align-items:center;gap:6px">Rows <select id="page-size" class="input" style="width:auto;min-width:76px"><option value="10">10</option><option value="50">50</option><option value="100">100</option></select></label><button class="btn ghost" type="button" id="export-pdf">Export PDF</button><button class="btn ghost" type="button" id="export-excel">Export Excel</button><span class="muted" id="records-count" style="font-size:11px"></span></div><div id="table-area"></div><div id="pagination-controls" class="toolbar" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:12px"><span id="page-info" class="muted" style="font-size:12px"></span><div style="display:flex;gap:8px"><button class="btn ghost" type="button" id="page-prev">Previous</button><button class="btn ghost" type="button" id="page-next">Next</button></div></div></div>`;
 $('#page-content').innerHTML=`${page==='work_logs'?workLogProjectBoardHtml:''}${page==='assignments'?`<div class="notice">The first Assignment group is created using Add New and Save. When you select a Project, its members and Member IDs load from Projects and are preselected automatically. After a Project has an Assignment group, any additional members added in Projects and saved are automatically added to Assignments, Task Board and Deliveries. Existing members' delivery, revision and payment history is preserved. Completed and Cancelled projects stay hidden from active lists.</div>`:''}${page==='tasks'?`<div class="card" style="margin-bottom:14px"><div class="card-head"><h3>${profile.role==='admin'?'Project Task Board':'My Assigned Projects'}</h3><span>${memberAssignedProjects.length} projects</span></div>${memberAssignedProjects.length?`<div class="table-wrap"><table class="task-project-register"><thead><tr><th>Project</th><th>Project Code</th><th>Project Status</th><th>Assigned Members</th><th>Delivery Progress</th><th>Action</th></tr></thead><tbody>${memberAssignedProjects.map(p=>{const refs=[p.project_id,p.project_code,p.id].filter(Boolean).map(String);const group=(assignments||[]).filter(a=>refs.includes(String(a.project_id)));const ids=[...new Set(group.map(a=>String(a.member_id||'')).filter(Boolean))];const delivered=group.filter(a=>['Delivered','Approved'].includes(a.delivery_status)).length;const names=ids.map(id=>memberName(id));const pct=ids.length?Math.round(delivered/ids.length*100):0;const revisionRows=group.filter(a=>String(a.delivery_stage||'').toLowerCase()==='revision'&&!['Approved','Rejected'].includes(String(a.delivery_status||'')));const projectInRevision=revisionRows.length>0;const projectStatus=projectInRevision?'In Revision':(p.status||'—');return `<tr><td><div class="task-project-name-scroll"><strong>${esc(p.project_name||'—')}</strong></div></td><td>${esc(p.project_code||p.project_id||p.id||'—')}</td><td>${status(projectStatus)}</td><td><div class="task-project-member-names">${esc(profile.role==='admin'?names.join(', '):memberName(profile.member_id))}</div><small class="muted">${ids.length} assigned member${ids.length===1?'':'s'}</small></td><td><div class="task-project-progress"><div><strong>${delivered}/${ids.length}</strong><small>${pct}% delivered</small></div><div class="task-project-progress-track"><span style="width:${pct}%"></span></div></div></td><td><div class="task-project-actions"><button class="btn ghost" data-task-project-view="${esc(p.id||p.project_id||p.project_code)}">View</button>${profile.role==='admin'?`<button class="btn ghost" data-task-project-edit="${esc(p.id||p.project_id||p.project_code)}">Edit</button><button class="btn primary" data-task-project-manage="${esc(p.project_id||p.project_code||p.id)}">Manage Deliveries</button><button class="btn warning ${projectInRevision?'is-revision-active':''}" data-task-project-revision="${esc(p.project_id||p.project_code||p.id)}" ${projectInRevision?'disabled aria-disabled="true" title="This project is already in revision."':''}>In Revision</button><button class="btn danger" data-task-project-delete="${esc(p.id||p.project_id||p.project_code)}">Delete</button>`:''}</div></td></tr>`;}).join('')}</tbody></table></div>`:'<div class="empty">No projects with assignments or deliveries were found.</div>'}</div>`:''}${lowerRecordsCard}`;
 if(page==='payments'&&!document.getElementById('payment-history-premium-style')){
  const style=document.createElement('style');style.id='payment-history-premium-style';
  style.textContent=`
   .payment-history-card{padding:22px;border:1px solid #e3eaf3;border-radius:18px;box-shadow:0 14px 38px rgba(22,43,77,.07);background:linear-gradient(180deg,#fff 0%,#fbfdff 100%)}
   .payment-history-toolbar{display:grid;grid-template-columns:minmax(220px,1.15fr) minmax(240px,1.4fr) auto auto auto;gap:14px;align-items:end;padding:2px 0 20px;border-bottom:1px solid #edf1f6}
   .payment-history-filter,.payment-history-search{display:flex;flex-direction:column;gap:7px;min-width:0}
   .payment-history-filter label,.payment-history-search label{font-size:10px;font-weight:800;letter-spacing:.09em;color:#718096}
   .payment-history-filter select,.payment-history-search input{height:42px;width:100%;min-width:0;border:1px solid #dce4ee;border-radius:11px;background:#fff;padding:0 13px;color:#1e293b;box-shadow:0 2px 5px rgba(15,23,42,.025)}
   .payment-history-rows{display:flex;flex-direction:column;gap:7px;font-size:11px;color:#718096;font-weight:700;white-space:nowrap}
   .payment-history-rows select{height:42px;min-width:76px;border:1px solid #dce4ee;border-radius:11px;background:#fff;padding:0 10px;color:#1e293b}
   .payment-history-export{display:flex;gap:7px;align-items:center}
   .payment-history-export .btn{height:42px;white-space:nowrap;border-radius:11px}
   .payment-history-record-count{font-size:11px;color:#64748b;white-space:nowrap;padding-bottom:13px}
   .payment-history-section-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:21px 0 15px}
   .payment-history-eyebrow{font-size:9px;letter-spacing:.13em;font-weight:800;color:#3975d7}
   .payment-history-section-head h3{font-size:19px;letter-spacing:-.025em;margin:5px 0;color:#172b4d}
   .payment-history-section-head p{font-size:12px;color:#7b8798;margin:0}
   .payment-history-live{display:inline-flex;align-items:center;gap:7px;border:1px solid #dcefe7;background:#f2fbf7;color:#16845c;border-radius:30px;padding:8px 12px;font-size:10px;font-weight:700;white-space:nowrap}
   .payment-history-live i{width:7px;height:7px;border-radius:50%;background:#18a36f;box-shadow:0 0 0 3px #d9f4e8}
   .payment-history-table-wrap{overflow-x:auto;border:1px solid #e8edf4;border-radius:13px;background:#fff}
   .payment-history-table{width:100%;min-width:1120px;border-collapse:separate;border-spacing:0}
   .payment-history-table th{background:#f6f8fc;color:#718096;font-size:9px;letter-spacing:.07em;text-transform:uppercase;font-weight:800;padding:14px 13px;white-space:nowrap;border-bottom:1px solid #e7edf4}
   .payment-history-table td{padding:14px 13px;border-bottom:1px solid #eef2f6;color:#34445b;font-size:12px;vertical-align:middle;white-space:nowrap}
   .payment-history-table tbody tr:last-child td{border-bottom:0}
   .payment-history-table tbody tr:hover{background:#f8fbff}
   .payment-history-member{display:flex;align-items:center;gap:9px;min-width:150px}
   .payment-history-avatar{width:31px;height:31px;display:grid;place-items:center;border-radius:10px;background:linear-gradient(135deg,#e9f1ff,#dce8ff);color:#326bd0;font-weight:800;font-size:12px;flex:0 0 auto}
   .payment-history-member strong,.payment-history-table td>strong{display:block;color:#24364f;font-size:11px}
   .payment-history-member small,.payment-history-time{display:block;color:#8a97a8;font-size:10px;margin-top:3px}
   .payment-history-amount{color:#137c5a!important;font-size:13px!important}
   .payment-history-table .btn{border-radius:9px;padding:7px 12px}
   .payment-history-pagination{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:16px}
   .payment-history-pagination>div{display:flex;gap:8px}
   .payment-history-empty{min-height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;color:#7b8798}
   .payment-history-empty strong{color:#34445b;font-size:14px}
   .payment-history-empty span{font-size:12px}
   @media(max-width:1050px){.payment-history-toolbar{grid-template-columns:1fr 1fr}.payment-history-export{grid-column:1/-1}.payment-history-record-count{padding:0}}
   @media(max-width:600px){.payment-history-card{padding:14px}.payment-history-toolbar{grid-template-columns:1fr}.payment-history-export{grid-column:auto}.payment-history-section-head{align-items:flex-start;flex-direction:column}}
  `;
  document.head.appendChild(style);
 }


 if(page==='work_logs'){
  const search=$('#worklog-project-search'),sizeSelect=$('#worklog-project-size'),list=$('#worklog-member-project-list');
  let pageNo=1,pageSize=10,filtered=workLogProjectBoard.members.slice();
  const sectionMarkup=(title,key,badgeColor,rows)=>{
   if(!rows.length)return '';
   const rowsHtml=rows.map(r=>`<tr>
    <td><strong>${esc(r.project_name)}</strong></td><td>${esc(r.project_code)}</td>
    <td>${status(r.project_status)}</td><td>${status(r.delivery_status)}</td>
    <td>${esc(r.assigned_date?formatDateDisplay(r.assigned_date):'—')}</td>
    <td>${esc(r.deadline?formatDateTimeDisplay(r.deadline):'—')}</td>
    <td>${esc(r.submitted_at?formatDateTimeDisplay(r.submitted_at):'—')}</td>
    <td><a class="btn ghost" href="deliveries.html?project=${encodeURIComponent(r.project_id)}">View Delivery</a></td>
   </tr>`).join('');
   return `<div class="worklog-project-section"><div class="worklog-project-section-head"><strong>${title}</strong><span class="pill ${badgeColor}">${rows.length}</span></div><div class="table-wrap"><table><thead><tr><th>Project</th><th>Project Code</th><th>Project Status</th><th>Delivery Status</th><th>Payment Status</th><th>Assigned Date</th><th>Deadline</th><th>Latest Submission</th><th>Action</th></tr></thead><tbody>${rowsHtml}</tbody></table></div></div>`;
  };
  const drawWorkLogMembers=()=>{
   const pages=Math.max(1,Math.ceil(filtered.length/pageSize));pageNo=Math.min(Math.max(1,pageNo),pages);
   const from=(pageNo-1)*pageSize,to=from+pageSize;
   const visible=filtered.slice(from,to);
   list.innerHTML=visible.length?visible.map(g=>{
    const total=g.delivery.length+g.ongoing.length+g.cancelled.length;
    return `<section class="worklog-member-card">
     <div class="worklog-member-head"><div><strong>${esc(g.member.full_name||g.member.member_id)}</strong><small>${esc(g.member.member_id)}${g.member.role?' · '+esc(g.member.role):''}</small></div><span class="pill blue">${total} projects</span></div>
     ${sectionMarkup('1. Delivery','delivery','green',g.delivery)}
     ${sectionMarkup('2. Ongoing','ongoing','blue',g.ongoing)}
     ${sectionMarkup('3. Cancelled','cancelled','red',g.cancelled)}
    </section>`;
   }).join(''):'<div class="empty">No assigned, delivered or cancelled project records found.</div>';
   $('#worklog-project-page-info').textContent=`Showing ${filtered.length?from+1:0}–${Math.min(to,filtered.length)} of ${filtered.length} members · Page ${pageNo} of ${pages}`;
   $('#worklog-project-prev').disabled=pageNo<=1;$('#worklog-project-next').disabled=pageNo>=pages;
  };
  const searchMembers=()=>{
   const q=search.value.trim().toLowerCase();
   filtered=workLogProjectBoard.members.filter(g=>{
    const memberText=`${g.member.full_name||''} ${g.member.member_id||''} ${g.member.role||''}`.toLowerCase();
    const projectsText=[...g.delivery,...g.ongoing,...g.cancelled].map(r=>`${r.project_name} ${r.project_code} ${r.project_status} ${r.delivery_status}`).join(' ').toLowerCase();
    return !q||memberText.includes(q)||projectsText.includes(q);
   });
   pageNo=1;drawWorkLogMembers();
  };
  search.oninput=searchMembers;
  sizeSelect.onchange=()=>{pageSize=Number(sizeSelect.value)||10;pageNo=1;drawWorkLogMembers();};
  $('#worklog-project-prev').onclick=()=>{pageNo--;drawWorkLogMembers();};
  $('#worklog-project-next').onclick=()=>{pageNo++;drawWorkLogMembers();};
  const exportWorkLogRows=()=>filtered.flatMap(g=>[
   ...g.delivery.map(r=>({...r,category:'Delivery'})),
   ...g.ongoing.map(r=>({...r,category:'Ongoing'})),
   ...g.cancelled.map(r=>({...r,category:'Cancelled'}))
  ]);
  $('#worklog-project-excel').onclick=()=>{
   const data=exportWorkLogRows();if(!data.length){alert('There are no project records to export.');return;}
   const headers=['Member Name','Member ID','Category','Project Name','Project Code','Project Status','Delivery Status','Assigned Date','Deadline','Latest Submission'];
   const values=data.map(r=>[r.member_name,r.member_id,r.category,r.project_name,r.project_code,r.project_status,r.delivery_status,r.assigned_date,r.deadline,r.submitted_at]);
   const csv=[headers,...values].map(row=>row.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');
   const blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=url;a.download='work-log-member-projects.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  $('#worklog-project-pdf').onclick=()=>{
   const data=exportWorkLogRows();if(!data.length){alert('There are no project records to export.');return;}
   const groups=[...new Set(data.map(r=>r.member_id))].map(id=>({member:data.find(r=>r.member_id===id)?.member_name,rows:data.filter(r=>r.member_id===id)}));
   const w=window.open('','_blank');if(!w){alert('Please allow pop-ups to export PDF.');return;}
   const body=groups.map(g=>`<section><h2>${esc(g.member)}</h2><table><thead><tr><th>Category</th><th>Project</th><th>Code</th><th>Project Status</th><th>Delivery Status</th><th>Assigned</th><th>Deadline</th><th>Latest Submission</th></tr></thead><tbody>${g.rows.map(r=>`<tr><td>${esc(r.category)}</td><td>${esc(r.project_name)}</td><td>${esc(r.project_code)}</td><td>${esc(r.project_status)}</td><td>${esc(r.delivery_status)}</td><td>${esc(r.assigned_date?formatDateDisplay(r.assigned_date):'—')}</td><td>${esc(r.deadline?formatDateTimeDisplay(r.deadline):'—')}</td><td>${esc(r.submitted_at?formatDateTimeDisplay(r.submitted_at):'—')}</td></tr>`).join('')}</tbody></table></section>`).join('');
   w.document.write(`<!doctype html><html><head><title>Work Log — Member Projects</title><style>body{font:11px Arial,sans-serif;padding:22px;color:#243247}h1{font-size:20px}h2{font-size:15px;margin:18px 0 8px}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px solid #d8e0e8;padding:6px;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{background:#edf2f7}section{margin-bottom:20px;break-inside:avoid}@page{size:landscape;margin:12mm}@media print{body{padding:0}}</style></head><body><h1>Work Log — Member-wise Project Activity</h1><p>Exported ${new Date().toLocaleString()} · ${data.length} project records</p>${body}</body></html>`);
   w.document.close();w.focus();w.print();
  };
  if(!document.getElementById('worklog-member-project-style')){
   const style=document.createElement('style');style.id='worklog-member-project-style';
   style.textContent='.worklog-member-card{border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:12px 0;background:#fff}.worklog-member-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:10px;border-bottom:1px solid #edf1f5}.worklog-member-head strong{display:block;font-size:14px}.worklog-member-head small{display:block;color:#64748b;margin-top:4px}.worklog-project-section{margin-top:12px}.worklog-project-section-head{display:flex;align-items:center;gap:8px;margin:8px 0}.worklog-project-section-head strong{font-size:13px}.worklog-project-section .table-wrap{overflow-x:auto}.worklog-project-section table{min-width:1050px}.worklog-project-section td,.worklog-project-section th{white-space:nowrap}';
   document.head.appendChild(style);
  }
  drawWorkLogMembers();
 }

 if(page==='tasks'){
  const taskTable=document.querySelector('.task-project-register');
  if(taskTable){
   const card=taskTable.closest('.card');
   const bar=document.createElement('div');
   bar.className='toolbar';
   bar.style.cssText='display:flex;flex-flow:row nowrap;gap:10px;align-items:center;margin:12px 0;width:100%;box-sizing:border-box;';
   bar.innerHTML='<input class="search" id="task-list-search" placeholder="Search projects…" style="min-width:0;flex:1 1 auto;height:38px;box-sizing:border-box"><label class="muted" style="font-size:12px;display:flex;flex-direction:row;align-items:center;gap:8px;white-space:nowrap;flex:0 0 auto">Rows <select id="task-list-size" style="height:38px;padding:8px;border:1px solid #d7dee8;border-radius:8px;box-sizing:border-box"><option>10</option><option>50</option><option>100</option></select></label><button class="btn ghost" id="task-export-pdf" type="button" style="height:38px;white-space:nowrap;flex:0 0 auto">Export PDF</button><button class="btn ghost" id="task-export-excel" type="button" style="height:38px;white-space:nowrap;flex:0 0 auto">Export Excel</button>';
   taskTable.parentElement.parentElement.insertBefore(bar,taskTable.parentElement);
   const allRows=[...taskTable.querySelectorAll('tbody tr')];
   let filteredRows=allRows.slice(),size=10,pageNo=1;
   const footer=document.createElement('div');
   footer.className='toolbar';
   footer.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px';
   footer.innerHTML='<span id="task-list-info" class="muted" style="font-size:12px"></span><div style="display:flex;gap:8px"><button class="btn ghost" id="task-list-prev" type="button">Previous</button><button class="btn ghost" id="task-list-next" type="button">Next</button></div>';
   taskTable.parentElement.parentElement.appendChild(footer);
   const draw=()=>{
    const pages=Math.max(1,Math.ceil(filteredRows.length/size));pageNo=Math.min(Math.max(1,pageNo),pages);
    const from=(pageNo-1)*size,to=from+size;
    allRows.forEach(r=>r.style.display='none');
    filteredRows.slice(from,to).forEach(r=>r.style.display='');
    footer.querySelector('#task-list-info').textContent=`Showing ${filteredRows.length?from+1:0}–${Math.min(to,filteredRows.length)} of ${filteredRows.length} projects · Page ${pageNo} of ${pages}`;
    footer.querySelector('#task-list-prev').disabled=pageNo===1;
    footer.querySelector('#task-list-next').disabled=pageNo===pages;
   };
   bar.querySelector('#task-list-search').oninput=e=>{const q=e.target.value.toLowerCase().trim();filteredRows=allRows.filter(r=>r.innerText.toLowerCase().includes(q));pageNo=1;draw();};
   bar.querySelector('#task-list-size').onchange=e=>{size=Number(e.target.value)||10;pageNo=1;draw();};
   footer.querySelector('#task-list-prev').onclick=()=>{pageNo--;draw();};
   footer.querySelector('#task-list-next').onclick=()=>{pageNo++;draw();};
   const tableData=()=>filteredRows.map(r=>[...r.querySelectorAll('th,td')].map(c=>c.innerText.trim()));
   bar.querySelector('#task-export-excel').onclick=()=>{
    const data=tableData();if(!data.length){alert('There are no projects to export.');return;}
    const csv=data.map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\r\n');
    const blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='task-board-export.csv';a.click();URL.revokeObjectURL(url);
   };
   bar.querySelector('#task-export-pdf').onclick=()=>{
    const w=window.open('','_blank');if(!w){alert('Please allow pop-ups to export PDF.');return;}
    const data=tableData(),head=data[0]||[],body=data.slice(1);
    w.document.write(`<!doctype html><html><head><title>Task Board Export</title><style>body{font:12px Arial;padding:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccd;padding:7px;text-align:left}th{background:#eef2f7}</style></head><body><h2>Task Board</h2><table><thead><tr>${head.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${body.map(row=>`<tr>${row.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\\/script></body></html>`);
    w.document.close();
   };
   draw();
  }
 }
 const bindProjectDeliveryButtons=()=>document.querySelectorAll('[data-manage-delivery]').forEach(b=>b.onclick=()=>{location.href=`deliveries.html?project=${encodeURIComponent(b.dataset.manageDelivery)}`;});
 const bindDeleteButtons=()=>document.querySelectorAll('[data-delete-record]').forEach(b=>b.onclick=()=>deleteRecord(b.dataset.deleteRecord,b.dataset.deleteKey,b.dataset.deleteId));
  const bindAssignmentDeadlineButtons=()=>document.querySelectorAll('[data-project-deadline]').forEach(b=>b.onclick=()=>{
   const projectId=String(b.dataset.projectDeadline),groupRows=rows.filter(x=>String(x.project_id)===projectId);
   if(groupRows.length)promptAssignmentDeadline(projectId,groupRows,groupRows.some(a=>a.delivery_stage==='revision')?'revision':'delivery');
  });
  const bindAssignmentRevisionButtons=()=>document.querySelectorAll('[data-project-revision]').forEach(b=>b.onclick=()=>{
   const projectId=String(b.dataset.projectRevision);
   const groupRows=rows.filter(x=>String(x.project_id)===projectId);
   if(groupRows.length)openTaskBoardRevisionModal(projectId,projectName(projectId),groupRows);
  });
  const bindProjectAssignmentViewEdit=()=>{
   document.querySelectorAll('[data-view-assignment-project]').forEach(b=>b.onclick=()=>openProjectAssignmentView(String(b.dataset.viewAssignmentProject)));
   document.querySelectorAll('[data-edit-assignment-project]').forEach(b=>b.onclick=()=>openProjectAssignmentEdit(String(b.dataset.editAssignmentProject)));
   document.querySelectorAll('[data-view-unlinked-assignment]').forEach(b=>b.onclick=()=>openUnlinkedAssignmentView(String(b.dataset.viewUnlinkedAssignment)));
   document.querySelectorAll('[data-edit-unlinked-assignment]').forEach(b=>b.onclick=()=>{const row=rows.find(x=>String(x.assignment_id)===String(b.dataset.editUnlinkedAssignment));if(row)openForm(configs.assignments,row);});
  };
  const bindUnlinkedAssignmentDelete=()=>document.querySelectorAll('[data-delete-unlinked-assignment]').forEach(b=>b.onclick=()=>confirmDeleteUnlinkedAssignment(String(b.dataset.deleteUnlinkedAssignment)));
  const bindProjectAssignmentDelete=()=>document.querySelectorAll('[data-delete-project-assignment]').forEach(b=>b.onclick=()=>confirmDeleteProjectAssignment(String(b.dataset.deleteProjectAssignment)));
  const bindMemberDeliveryButtons=()=>document.querySelectorAll('[data-manage-member-delivery]').forEach(b=>b.onclick=()=>{
   const projectId=String(b.dataset.manageMemberDelivery);
   const groupRows=rows.filter(x=>String(x.project_id)===projectId);
   if(groupRows.length)openProjectMemberDeliveryManager(projectId,projectName(projectId),groupRows,memberName,id=>members.find(m=>String(m.member_id)===String(id))||null);
  });
 const bindViewButtons=()=>document.querySelectorAll('[data-view-record]').forEach(b=>b.onclick=()=>{const table=b.dataset.viewRecord,key=b.dataset.viewKey,row=rows.find(r=>String(r[key])===String(b.dataset.viewId));if(row)openRecordView(`${configs[table]?.title||table.replaceAll('_',' ')} Details`,row);});
 const bindTaskProjectViews=()=>document.querySelectorAll('[data-task-project-view]').forEach(b=>b.onclick=()=>{const p=memberAssignedProjects.find(x=>String(x.id||x.project_id||x.project_code)===String(b.dataset.taskProjectView));if(p)openRecordView('Assigned Project Details',p);});

 const bindTaskProjectActions=()=>{
  if(profile?.role!=='admin')return;
  document.querySelectorAll('[data-task-project-edit]').forEach(b=>b.onclick=()=>{
   const p=memberAssignedProjects.find(x=>String(x.id||x.project_id||x.project_code)===String(b.dataset.taskProjectEdit));
   const projectKey=p?.id||p?.project_id||p?.project_code||b.dataset.taskProjectEdit;
   if(projectKey)location.href=`projects.html?edit=${encodeURIComponent(projectKey)}`;
  });
  document.querySelectorAll('[data-task-project-manage]').forEach(b=>b.onclick=()=>{
   const key=String(b.dataset.taskProjectManage);
   const p=memberAssignedProjects.find(x=>[x.project_id,x.project_code,x.id].some(v=>String(v||'')===key));
   if(!p)return;
   const refs=new Set([p.project_id,p.project_code,p.id].filter(Boolean).map(String));
   const groupRows=(assignments||[]).filter(a=>refs.has(String(a.project_id||''))&&a.member_id);
   if(!groupRows.length){alert('No assigned member records were found for this project.');return;}
   openProjectMemberDeliveryManager(p.project_id||key,p.project_name||projectName(key),groupRows,memberName,id=>members.find(m=>String(m.member_id)===String(id))||null);
  });
  document.querySelectorAll('[data-task-project-revision]').forEach(b=>b.onclick=()=>{
   if(b.disabled||b.getAttribute('aria-disabled')==='true')return;
   const key=String(b.dataset.taskProjectRevision);
   const p=memberAssignedProjects.find(x=>[x.project_id,x.project_code,x.id].some(v=>String(v||'')===key));
   if(!p)return;
   const refs=new Set([p.project_id,p.project_code,p.id].filter(Boolean).map(String));
   const groupRows=(assignments||[]).filter(a=>refs.has(String(a.project_id||''))&&a.member_id);
   const canonicalProjectId=groupRows[0]?.project_id||p.project_id||key;
   openTaskBoardRevisionModal(canonicalProjectId,p.project_name||projectName(key),groupRows,p);
  });
  document.querySelectorAll('[data-task-project-delete]').forEach(b=>b.onclick=()=>{
   const p=memberAssignedProjects.find(x=>String(x.id||x.project_id||x.project_code)===String(b.dataset.taskProjectDelete));
   const key=p?.id||b.dataset.taskProjectDelete;
   if(!p||!key){alert('Project details could not be found. Refresh the Task Board and try again.');return;}
   deleteRecord('projects','id',key,p,()=>records());
  });
 };

 const bindEditButtons=()=>document.querySelectorAll('[data-edit-record]').forEach(b=>b.onclick=()=>{const table=b.dataset.editRecord,key=recordKey(table),row=rows.find(r=>String(r[key])===String(b.dataset.editId));if(row)openForm(configs[table],row);});
 const bindMemberOverview=()=>document.querySelectorAll('[data-member-overview]').forEach(b=>b.onclick=()=>{location.href=`members.html?member=${encodeURIComponent(b.dataset.memberOverview)}`;});
 if(page==='projects')bindProjectDeliveryButtons();if(page!=='payments'){bindDeleteButtons();bindEditButtons();}bindViewButtons();bindTaskProjectViews();bindTaskProjectActions();if(page==='members')bindMemberOverview();if(page==='assignments'){bindAssignmentDeadlineButtons();bindAssignmentRevisionButtons();bindProjectAssignmentViewEdit();bindProjectAssignmentDelete();bindUnlinkedAssignmentDelete();bindMemberDeliveryButtons();startAssignmentCountdowns();}
 if(page!=='tasks'){
 const pageSearch=$('#search'),pageSizeSelect=$('#page-size'),tableArea=$('#table-area'),paymentMemberFilter=page==='payments'?$('#payment-member-filter'):null;
 let currentPage=1,currentPageSize=10,currentFilteredRows=rows.slice();
 const assignmentGroupsFor=list=>{const map=new Map();list.forEach(r=>{const k=String(r.project_id||'').trim()||`__unlinked_${r.assignment_id}`;if(!map.has(k))map.set(k,[]);map.get(k).push(r);});return [...map.entries()];};
 const refreshListing=()=>{
  const totalUnits=page==='assignments'?assignmentGroupsFor(currentFilteredRows).length:currentFilteredRows.length;
  const totalPages=Math.max(1,Math.ceil(totalUnits/currentPageSize));
  currentPage=Math.min(Math.max(1,currentPage),totalPages);
  let visibleRows;
  if(page==='assignments'){
   const groups=assignmentGroupsFor(currentFilteredRows);
   visibleRows=groups.slice((currentPage-1)*currentPageSize,currentPage*currentPageSize).flatMap(x=>x[1]);
  }else visibleRows=currentFilteredRows.slice((currentPage-1)*currentPageSize,currentPage*currentPageSize);
  tableArea.innerHTML=render(visibleRows);
  const start=totalUnits?((currentPage-1)*currentPageSize+1):0,end=Math.min(currentPage*currentPageSize,totalUnits);
  const countLabel=page==='assignments'?`${totalUnits} projects`:`${totalUnits} records`;
  $('#records-count').textContent=countLabel;
  $('#page-info').textContent=`Showing ${start}–${end} of ${totalUnits} · Page ${currentPage} of ${totalPages}`;
  $('#page-prev').disabled=currentPage<=1;$('#page-next').disabled=currentPage>=totalPages;
  if(page==='projects')bindProjectDeliveryButtons();if(page!=='payments'){bindDeleteButtons();bindEditButtons();}bindViewButtons();bindTaskProjectViews();bindTaskProjectActions();
  if(page==='members')bindMemberOverview();
  if(page==='assignments'){bindAssignmentDeadlineButtons();bindAssignmentRevisionButtons();bindProjectAssignmentViewEdit();bindProjectAssignmentDelete();bindUnlinkedAssignmentDelete();bindMemberDeliveryButtons();startAssignmentCountdowns();}
 };
 const searchableValue=r=>Object.entries(r).filter(([k])=>!k.startsWith('_')||page==='payments').map(([,v])=>String(v??'')).join(' ').toLowerCase();
 const exportRows=()=>{
  if(page==='assignments'){
   return assignmentGroupsFor(currentFilteredRows).map(([projectId,items])=>{
    const p=projects.find(x=>String(x.project_id)===String(projectId));
    return {'Project':p?.project_name||projectName(projectId),'Project Code':p?.project_code||'', 'Member Names':items.map(a=>memberName(a.member_id)).join(', '),'Member IDs':items.map(a=>a.member_id).join(', '),'Delivery Status':items.map(a=>`${memberName(a.member_id)}: ${a.delivery_status||'Pending'}`).join('; '),'Assigned Date':items.map(a=>a.assigned_date||'').filter(Boolean).join(', '),'Delivery Date':items.map(a=>a.delivered_at||'').filter(Boolean).join(', ')};
   });
  }
  if(page==='payments')return currentFilteredRows.map(r=>({
   'Payment Date':r.payment_date||r.created_at||'',
   'Member Name':r._member_name||r.member_id||'',
   'Member ID':r.member_id||'',
   'Project':r._project_name||r.project_id||'',
   'Project Code':r._project_code||'',
   'Payment Type':r.payment_type||'',
   'Amount':r.amount??'',
   'Currency':r.currency||'BDT',
   'Payment Method':r.method||'',
   'Transaction ID':r.transaction_reference||'',
   'Payment Status':r.status||'',
   'Notes':r.notes||''
  }));
  const keys=page==='projects'?['project_name','project_code','source_platform','status','price_usd','owner_member_id']:page==='members'?['member_id','full_name','role','phone','email','status']:columns[page]||Object.keys(currentFilteredRows[0]||{});
  return currentFilteredRows.map(r=>Object.fromEntries(keys.filter(k=>k in r).map(k=>[labels[k]||k,r[k]??''])));
 };
 const downloadBlob=(blob,name)=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const exportExcel=()=>{
  const data=exportRows();if(!data.length){alert('There are no records to export.');return;}
  const keys=[...new Set(data.flatMap(x=>Object.keys(x)))];
  const csv=[keys,...data.map(row=>keys.map(k=>row[k]??''))].map(line=>line.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\\r\\n');
  downloadBlob(new Blob(['\\ufeff',csv],{type:'text/csv;charset=utf-8;'}),`${page}-export.csv`);
 };
 const exportPdf=()=>{
  const data=exportRows();if(!data.length){alert('There are no records to export.');return;}
  const keys=[...new Set(data.flatMap(x=>Object.keys(x)))];
  const w=window.open('','_blank');if(!w){alert('Please allow pop-ups to export PDF.');return;}
  const title=esc(cfg.title||page);
  w.document.write(`<!doctype html><html><head><title>${title} Export</title><style>body{font:12px Arial,sans-serif;padding:24px;color:#172033}h2{margin:0 0 16px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #cbd5e1;padding:7px;text-align:left;vertical-align:top}th{background:#eef2f7}tr{break-inside:avoid}@media print{body{padding:0}button{display:none}}</style></head><body><h2>${title}</h2><p>Exported: ${new Date().toLocaleString()} · ${data.length} records</p><table><thead><tr>${keys.map(k=>`<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${data.map(row=>`<tr>${keys.map(k=>`<td>${esc(row[k]??'')}</td>`).join('')}</tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\\/script></body></html>`);
  w.document.close();
 };
 const applyListingFilters=()=>{
  const searchText=pageSearch?.value.trim().toLowerCase()||'';
  const selectedMember=paymentMemberFilter?.value||'';
  currentFilteredRows=rows.filter(r=>
   (page!=='payments'||!selectedMember||String(r.member_id)===String(selectedMember))&&
   (!searchText||searchableValue(r).includes(searchText))
  );
  currentPage=1;refreshListing();
 };
 if(pageSearch)pageSearch.oninput=applyListingFilters;
 if(paymentMemberFilter)paymentMemberFilter.onchange=applyListingFilters;
 if(pageSizeSelect)pageSizeSelect.onchange=e=>{currentPageSize=Number(e.target.value)||10;currentPage=1;refreshListing();};
 $('#page-prev').onclick=()=>{currentPage--;refreshListing();};
 $('#page-next').onclick=()=>{currentPage++;refreshListing();};
 $('#export-pdf').onclick=exportPdf;$('#export-excel').onclick=exportExcel;
 refreshListing();
 }

 const addRecordButton=$('#add-record');if(page!=='payments'&&profile.role==='admin'&&addRecordButton)addRecordButton.onclick=()=>openForm(cfg);
}
async function memberOverview(memberId){
 const [{data:member,error:memberError},{data:assignments,error:assignmentError},{data:projects,error:projectError},{data:payments,error:paymentError},{data:logs,error:logError},{data:tasks,error:taskError}] = await Promise.all([
   supabase.from('members').select('*').eq('member_id',memberId).single(),
   supabase.from('assignments').select('*').eq('member_id',memberId).order('created_at',{ascending:false}),
   supabase.from('projects').select('*'),
   supabase.from('payments').select('*').eq('member_id',memberId).order('payment_date',{ascending:false}),
   supabase.from('work_logs').select('*').eq('member_id',memberId).order('work_date',{ascending:false}),
   supabase.from('tasks').select('*').eq('owner_member_id',memberId).order('created_at',{ascending:false})
 ]);
 const err=memberError||assignmentError||projectError||paymentError||logError||taskError;if(err)throw err;
 const projectName=id=>projects.find(p=>String(p.project_id)===String(id)||String(p.project_code)===String(id))?.project_name||id||'—';
 const approved=assignments.filter(a=>a.delivery_status==='Approved').length;
 const delivered=assignments.filter(a=>['Delivered','Approved'].includes(a.delivery_status)).length;
 const pending=assignments.filter(a=>!['Delivered','Approved'].includes(a.delivery_status)).length;
 const agreed=assignments.reduce((n,a)=>n+Number(a.agreed_payment||0),0);
 const paid=payments.filter(p=>p.status==='Paid').reduce((n,p)=>n+Number(p.amount||0),0);
 const payable=payments.filter(p=>!['Paid','Cancelled'].includes(p.status)).reduce((n,p)=>n+Number(p.amount||0),0);
 const doneTasks=tasks.filter(t=>['Done','Completed'].includes(t.status)).length;
 const projectIds=[...new Set(assignments.map(a=>a.project_id))];
 const projectRows=projectIds.map(id=>{const p=projects.find(x=>String(x.project_id)===String(id)||String(x.project_code)===String(id));const rows=assignments.filter(a=>String(a.project_id)===String(id));return {id,name:projectName(id),status:p?.status||'—',count:rows.length,approved:rows.filter(a=>a.delivery_status==='Approved').length,delivered:rows.filter(a=>['Delivered','Approved'].includes(a.delivery_status)).length};});
 $('#page-content').innerHTML=`<div class="toolbar" style="margin-bottom:14px"><div><h2 style="margin:0">${esc(member.full_name)}</h2><small class="muted">${esc(member.member_id)} · ${esc(member.role||'Team Member')} · ${esc(member.status||'')}</small></div><a class="btn ghost" href="members.html">← All Members</a></div>
 <div class="grid kpis">
  <div class="card"><div class="kpi-label">ASSIGNED PROJECTS</div><div class="kpi-value">${projectIds.length}</div></div>
  <div class="card"><div class="kpi-label">TOTAL ASSIGNMENTS</div><div class="kpi-value">${assignments.length}</div></div>
  <div class="card"><div class="kpi-label">DELIVERED / APPROVED</div><div class="kpi-value">${delivered}</div><div class="kpi-foot">${approved} approved</div></div>
  <div class="card"><div class="kpi-label">PENDING DELIVERY</div><div class="kpi-value">${pending}</div></div>
  <div class="card"><div class="kpi-label">AGREED PAYMENT</div><div class="kpi-value">${money(agreed)}</div></div>
  <div class="card"><div class="kpi-label">PAID</div><div class="kpi-value">${money(paid)}</div></div>
  <div class="card"><div class="kpi-label">OUTSTANDING PAYMENTS</div><div class="kpi-value">${money(payable)}</div></div>
  <div class="card"><div class="kpi-label">WORK LOGS / TASKS DONE</div><div class="kpi-value">${logs.length} / ${doneTasks}</div><div class="kpi-foot">${tasks.length} total tasks</div></div>
 </div>
 <div class="card" style="margin-top:14px"><div class="card-head"><h3>Project-wise overview</h3><span>${projectRows.length} projects</span></div>${projectRows.length?`<div class="table-wrap"><table><thead><tr><th>Project</th><th>Project status</th><th>Assignments</th><th>Delivered</th><th>Approved</th><th>Action</th></tr></thead><tbody>${projectRows.map((p,i)=>`<tr><td>${esc(p.name)}</td><td>${status(p.status)}</td><td>${p.count}</td><td>${p.delivered}</td><td>${p.approved}</td><td><button class="btn ghost" data-overview-view="project" data-overview-index="${i}">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No projects assigned to this member.</div>'}</div>
 <div class="card" style="margin-top:14px"><div class="card-head"><h3>Assignment & delivery history</h3><span>${assignments.length} records</span></div>${assignments.length?`<div class="table-wrap"><table><thead><tr><th>Project</th><th>Assigned</th><th>Due</th><th>Delivery</th><th>Agreed payment</th><th>Action</th></tr></thead><tbody>${assignments.map((a,i)=>`<tr><td>${esc(projectName(a.project_id))}</td><td>${esc(formatDateDisplay(a.assigned_date))}</td><td>${esc(formatDateDisplay(a.due_date))}</td><td>${status(a.delivery_status)}</td><td>${money(a.agreed_payment)}</td><td><button class="btn ghost" data-overview-view="assignment" data-overview-index="${i}">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No assignments yet.</div>'}</div>
 <div class="card" style="margin-top:14px"><div class="card-head"><h3>Payment history</h3><span>${payments.length} records</span></div>${payments.length?`<div class="table-wrap"><table><thead><tr><th>Date</th><th>Project ID</th><th>Type</th><th>Amount</th><th>Method</th><th>Status</th><th>Action</th></tr></thead><tbody>${payments.map((p,i)=>`<tr><td>${esc(formatDateDisplay(p.payment_date))}</td><td>${esc(p.project_id||'—')}</td><td>${esc(p.payment_type||'—')}</td><td>${money(p.amount)}</td><td>${esc(p.method||'—')}</td><td>${status(p.status)}</td><td><button class="btn ghost" data-overview-view="payment" data-overview-index="${i}">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No payment records.</div>'}</div>
 <div class="card" style="margin-top:14px"><div class="card-head"><h3>Recent work logs</h3><span>${logs.length} records</span></div>${logs.length?`<div class="table-wrap"><table><thead><tr><th>Date</th><th>Project</th><th>Description</th><th>Hours / Qty</th><th>Approval</th><th>Calculated pay</th><th>Action</th></tr></thead><tbody>${logs.slice(0,30).map((l,i)=>`<tr><td>${esc(formatDateDisplay(l.work_date))}</td><td>${esc(projectName(l.project_id))}</td><td>${esc(l.description||'—')}</td><td>${esc(l.quantity??'—')} ${esc(l.unit||'')}</td><td>${status(l.approval_status)}</td><td>${money(l.calculated_pay)}</td><td><button class="btn ghost" data-overview-view="worklog" data-overview-index="${i}">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No work logs.</div>'}</div>`;
  const overviewRows={project:projectRows,assignment:assignments,payment:payments,worklog:logs.slice(0,30)};
  document.querySelectorAll('[data-overview-view]').forEach(b=>{b.onclick=()=>{const kind=b.dataset.overviewView,index=Number(b.dataset.overviewIndex),row=overviewRows[kind]?.[index];if(row)openRecordView(`${kind.charAt(0).toUpperCase()+kind.slice(1)} Details`,row);};});
}
async function normalizeMemberPhoto(file){
 let source,width,height,cleanup=null;
 if(typeof createImageBitmap==='function'){
  source=await createImageBitmap(file);width=source.width;height=source.height;cleanup=()=>source.close?.();
 }else{
  const objectUrl=URL.createObjectURL(file);
  source=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Could not read the selected image.'));img.src=objectUrl;});
  width=source.naturalWidth;height=source.naturalHeight;cleanup=()=>URL.revokeObjectURL(objectUrl);
 }
 if(!width||!height){cleanup?.();throw new Error('The selected image has invalid dimensions.');}
 const size=512,scale=Math.min(size/width,size/height),drawW=Math.max(1,Math.round(width*scale)),drawH=Math.max(1,Math.round(height*scale));
 const canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#f4f7fb';ctx.fillRect(0,0,size,size);
 ctx.drawImage(source,Math.round((size-drawW)/2),Math.round((size-drawH)/2),drawW,drawH);
 cleanup?.();
 const blob=await new Promise((resolve,reject)=>canvas.toBlob(result=>result?resolve(result):reject(new Error('Could not convert this image.')),'image/jpeg',0.84));
 const base=String(file.name||'member-photo').replace(/\.[^.]+$/,'').replace(/[^a-zA-Z0-9_-]/g,'_')||'member-photo';
 return new File([blob],`${base}-profile.jpg`,{type:'image/jpeg',lastModified:Date.now()});
}

async function openForm(cfg,editRow=null){
 $('#modal-title').textContent=(editRow?'Edit ':'Add ')+cfg.title;
 const recordModal=$('#modal').querySelector('.modal');if(recordModal)recordModal.style.width=page==='members'?'min(900px,100%)':'';
 let projectOpts=[],memberOpts=[];
 const projectAssignedMemberIds=new Set();
 if(page==='projects'||page==='assignments'){
   const mr=await supabase.from('members').select('member_id,full_name,status').order('full_name');
   if(mr.error){$('#form-message').textContent=mr.error.message;return;}
   memberOpts=(mr.data||[]).map(m=>({value:m.member_id,label:`${m.full_name} (${m.member_id})${m.status==='Inactive'?' — Inactive':''}`}));
 }
 if(page==='assignments'){
   const [pr,assignedGroups]=await Promise.all([
    supabase.from('projects').select('project_id,project_name,project_code').order('created_at',{ascending:false}),
    supabase.from('assignments').select('project_id').eq('is_project_assignment_owner',true)
   ]);
   if(pr.error){$('#form-message').textContent=pr.error.message;return;}
   if(assignedGroups.error){$('#form-message').textContent=assignedGroups.error.message;return;}
   const assignedProjectIds=new Set((assignedGroups.data||[]).map(x=>String(x.project_id||'')));
   projectOpts=(pr.data||[]).filter(p=>(editRow&&String(p.project_id)===String(editRow.project_id))||!assignedProjectIds.has(String(p.project_id))).map(p=>({value:p.project_id,label:`${p.project_name} (${p.project_id} · ${p.project_code||'No Code'})`}));
  }
 const memberPhotoMarkup=page==='members'?`<div class="member-photo-field wide"><div><strong>Image</strong><small class="muted" style="display:block">Upload member profile photo. JPG, PNG, WEBP or GIF; max 10 MB. Auto-resized to 512 × 512.</small></div><div class="member-photo-field-control"><img id="member-photo-preview" alt="Member photo preview" style="display:none"><div><input id="member-photo-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif"><input type="hidden" name="photo_link" value="${esc(editRow?.photo_link||'')}"><small class="muted" id="member-photo-status">${editRow?.photo_link?'Current image saved. Choose a new image to replace it.':'No image selected.'}</small></div></div></div>`:'';
 $('#form-fields').innerHTML=memberPhotoMarkup+cfg.fields.map(([key,label,type='text',required=false,opts])=>{
   if(page==='projects'&&key==='owner_member_id')return `<label>${label}<select name="owner_member_id"><option value="">No project owner</option>${memberOpts.map(o=>`<option value="${esc(o.value)}" ${editRow&&String(editRow.owner_member_id)===String(o.value)?'selected':''}>${esc(o.label)}</option>`).join('')}</select></label>`;
   if(page==='assignments'&&key==='project_id')return `<label>${label}<select name="project_id" required><option value="">Select project…</option>${projectOpts.map(o=>`<option value="${esc(o.value)}" ${editRow&&String(editRow.project_id)===String(o.value)?'selected':''}>${esc(o.label)}</option>`).join('')}</select></label>`;
   if(page==='assignments'&&key==='member_id'&&editRow)return `<label class="wide">${label}<select name="member_id" required>${memberOpts.map(o=>`<option value="${esc(o.value)}" ${String(editRow.member_id)===String(o.value)?'selected':''}>${esc(o.label)}</option>`).join('')}</select></label>`;
   if(page==='assignments'&&key==='member_id')return `<label class="wide">${label}<details class="member-multi" style="position:relative"><summary class="member-multi-summary" style="list-style:none;cursor:pointer;border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:white;color:var(--text);display:flex;justify-content:space-between;align-items:center"><span data-member-summary>Select team members…</span><span aria-hidden="true">▾</span></summary><div class="member-multi-options" style="position:absolute;z-index:30;top:calc(100% + 5px);left:0;right:0;max-height:220px;overflow:auto;background:white;border:1px solid var(--line);border-radius:10px;padding:8px;box-shadow:0 10px 28px rgba(15,23,42,.14)">${memberOpts.map(o=>`<label style="display:flex;gap:9px;align-items:center;padding:8px 6px;cursor:pointer;font-weight:400"><input type="checkbox" name="member_id" value="${esc(o.value)}" style="width:auto;margin:0"><span>${esc(o.label)}</span></label>`).join('')}</div></details><small class="muted" data-project-member-note>Members already assigned in Projects are selected automatically. Manage those project members from Projects; you can add extra members here.</small></label>`;
   const rawVal=editRow?.[key]??'';const val=type==='datetime-local'&&rawVal?(()=>{const d=new Date(rawVal);return Number.isNaN(d.getTime())?'':new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);})():rawVal;
   return `<label class="${type==='textarea'?'wide':''}">${label}${type==='select'?`<select name="${key}" ${required?'required':''}><option value="">Select…</option>${opts.map(o=>`<option value="${esc(o)}" ${String(val)===String(o)?'selected':''}>${esc(o)}</option>`).join('')}</select>`:type==='textarea'?`<textarea name="${key}" rows="3">${esc(val)}</textarea>`:`<input name="${key}" type="${type}" value="${esc(val)}" ${required?'required':''} ${type==='number'?'step="any"':''}>`}</label>`;
 }).join('');
 if(page==='assignments'){
  $('#form-fields').insertAdjacentHTML('beforeend',relatedLinksEditorMarkup(editRow?.related_links));
  mountRelatedLinksEditor($('#form-fields [data-related-links-editor]'),editRow?.related_links);
 }
 enhanceDateInputs($('#record-form'));
 let preparedMemberPhoto=null;
 if(page==='members'){
  const preview=$('#member-photo-preview'),statusEl=$('#member-photo-status'),fileInput=$('#member-photo-file');
  const existingPhoto=String(editRow?.photo_link||'');
  if(existingPhoto){
   let previewUrl=/^https?:\/\//i.test(existingPhoto)?existingPhoto:null;
   if(!previewUrl){
    const {data,error}=await supabase.storage.from('member-photos').createSignedUrl(existingPhoto,3600);
    if(!error)previewUrl=data?.signedUrl||null;
   }
   if(previewUrl){preview.src=previewUrl;preview.style.display='block';}
  }
  fileInput.addEventListener('change',async()=>{
   const file=fileInput.files?.[0];preparedMemberPhoto=null;
   if(!file){statusEl.textContent=existingPhoto?'Current image saved.':'No image selected.';return;}
   if(!file.type.startsWith('image/')){fileInput.value='';statusEl.textContent='Please choose an image file.';return;}
   if(file.size>10*1024*1024){fileInput.value='';statusEl.textContent='Original image must be 10 MB or smaller.';return;}
   statusEl.textContent='Resizing image…';
   try{
    preparedMemberPhoto=await normalizeMemberPhoto(file);
    preview.src=URL.createObjectURL(preparedMemberPhoto);preview.style.display='block';
    statusEl.textContent=`Ready: 512 × 512 px · ${(preparedMemberPhoto.size/1024).toFixed(0)} KB`;
   }catch(error){fileInput.value='';preparedMemberPhoto=null;statusEl.textContent=error.message||'Image conversion failed.';}
  });
 }
 const memberPicker=document.querySelector('.member-multi');
 if(memberPicker){
   const summary=memberPicker.querySelector('[data-member-summary]');
   const note=memberPicker.querySelector('[data-project-member-note]');
   const updateMemberSummary=()=>{const chosen=[...memberPicker.querySelectorAll('input[name="member_id"]:checked')];summary.textContent=chosen.length?chosen.map(x=>x.parentElement.querySelector('span').textContent).join(', '):'Select team members…';};
   memberPicker.querySelectorAll('input[name="member_id"]').forEach(cb=>cb.addEventListener('change',()=>{
     if(projectAssignedMemberIds.has(String(cb.value))&&!cb.checked){
       cb.checked=true;
       if(note)note.textContent='This member is already assigned in Projects. Remove or change the member from the Projects page.';
     }
     updateMemberSummary();
   }));
   if(page==='assignments'&&!editRow){
     const projectSelect=$('#record-form').elements.project_id;
     let projectLoadToken=0;
     const loadProjectMembers=async()=>{
       const token=++projectLoadToken;
       const projectId=String(projectSelect?.value||'').trim();
       projectAssignedMemberIds.clear();
       memberPicker.querySelectorAll('input[name="member_id"]').forEach(cb=>{cb.checked=false;delete cb.dataset.projectAssigned;});
       if(note)note.textContent='Select a project to load its assigned members automatically.';
       updateMemberSummary();
       if(!projectId)return;
       if(note)note.textContent='Loading members assigned in Projects…';
       if(projectSelect)projectSelect.disabled=true;
       try{
         const [paymentResult,assignmentResult]=await Promise.all([
           supabase.from('project_worker_payments').select('member_id').eq('project_id',projectId),
           supabase.from('assignments').select('member_id').eq('project_id',projectId)
         ]);
         if(token!==projectLoadToken)return;
         if(paymentResult.error)throw paymentResult.error;
         if(assignmentResult.error)throw assignmentResult.error;
         const ids=[...new Set([
           ...(paymentResult.data||[]).map(row=>String(row.member_id||'').trim()),
           ...(assignmentResult.data||[]).map(row=>String(row.member_id||'').trim())
         ].filter(Boolean))];
         ids.forEach(id=>projectAssignedMemberIds.add(id));
         memberPicker.querySelectorAll('input[name="member_id"]').forEach(cb=>{
           if(projectAssignedMemberIds.has(String(cb.value))){
             cb.checked=true;
             cb.dataset.projectAssigned='true';
           }
         });
         updateMemberSummary();
         if(note)note.textContent=ids.length
           ? `${ids.length} member${ids.length===1?'':'s'} loaded automatically from Projects with names and Member IDs. They are already selected; you do not need to select them again. New members added to an assigned Project in Projects will also sync automatically to Assignments, Task Board and Deliveries.`
           : 'No members are assigned to this Project in Projects yet. Add members in Projects first, then select the Project here.';
       }catch(error){
         if(token===projectLoadToken&&note)note.textContent=`Could not load Project members: ${error.message||error}`;
       }finally{
         if(token===projectLoadToken&&projectSelect)projectSelect.disabled=false;
       }
     };
     projectSelect?.addEventListener('change',loadProjectMembers);
     if(projectSelect?.value)await loadProjectMembers();
   }
 }
 $('#form-message').textContent='';$('#modal').classList.add('open');
 $('#record-form').onsubmit=async e=>{e.preventDefault();const formData=new FormData(e.currentTarget);const data=Object.fromEntries(formData.entries());if(page==='assignments')data.related_links=parseRelatedLinks(data.related_links);if(data.delivery_deadline_at)data.delivery_deadline_at=new Date(data.delivery_deadline_at).toISOString();for(const [k,v] of Object.entries(data))if(v==='')data[k]=null;
  let uploadedMemberPhotoPath=null;
  if(page==='members'){
   const file=preparedMemberPhoto||$('#member-photo-file')?.files?.[0];
   if(file){
    if(!file.type.startsWith('image/')){$('#form-message').textContent='Please select a valid image file.';return;}
    if(file.size>2*1024*1024){$('#form-message').textContent='Converted member image must be 2 MB or smaller.';return;}
    const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_').replace(/\.[^.]+$/,'')+'.jpg';
    const photoMemberId=String(data.member_id||editRow?.member_id||'member').replace(/[^a-zA-Z0-9_-]/g,'_');
    const photoPath=`${photoMemberId}/${Date.now()}-${safeName}`;
    const {data:uploadData,error:uploadError}=await supabase.storage.from('member-photos').upload(photoPath,file,{upsert:false,contentType:'image/jpeg'});
    if(uploadError){$('#form-message').textContent=uploadError.message;return;}
    uploadedMemberPhotoPath=uploadData?.path||photoPath;
    data.photo_link=uploadedMemberPhotoPath;
   }
  }
   if(editRow){
     if(page==='assignments'&&!editRow.project_id){
      if(!data.project_id){$('#form-message').textContent='Select a project before saving this assignment.';return;}
      const {data:existingProjectAssignments,error:existingProjectAssignmentsError}=await supabase.from('assignments').select('assignment_id').eq('project_id',data.project_id).limit(1);
      if(existingProjectAssignmentsError){$('#form-message').textContent=existingProjectAssignmentsError.message;return;}
      if((existingProjectAssignments||[]).length){$('#form-message').textContent='This project already has an assignment group. Choose another project or edit that project group.';return;}
      data.is_project_assignment_owner=true;
      data.delivery_stage=data.delivery_stage||'delivery';
     }
     const key=recordKey(cfg.table);
     const {error}=await supabase.from(cfg.table).update(data).eq(key,editRow[key]);
     if(error){
      if(uploadedMemberPhotoPath)await supabase.storage.from('member-photos').remove([uploadedMemberPhotoPath]);
      $('#form-message').textContent=error.message;return;
     }
     if(page==='members'&&uploadedMemberPhotoPath&&editRow.photo_link&&!/^https?:\/\//i.test(String(editRow.photo_link))&&editRow.photo_link!==uploadedMemberPhotoPath){
      await supabase.storage.from('member-photos').remove([String(editRow.photo_link)]);
     }
   }else if(page==='assignments'){
     const selectedMemberIds=[...new Set(formData.getAll('member_id').filter(Boolean).map(String))];
     if(!data.project_id){$('#form-message').textContent='Select a project.';return;}
     if(!selectedMemberIds.length){$('#form-message').textContent='No Project members were selected. Choose a Project whose team members have been saved in Projects.';return;}
     const {data:projectAssignmentRows,error:projectAssignmentRowsError}=await supabase.from('assignments').select('*').eq('project_id',data.project_id).order('created_at',{ascending:true});
     if(projectAssignmentRowsError){$('#form-message').textContent=projectAssignmentRowsError.message;return;}
     const existingRows=projectAssignmentRows||[];
     const existingByMember=new Map(existingRows.filter(row=>row.member_id).map(row=>[String(row.member_id),row]));
     const missingMemberIds=selectedMemberIds.filter(id=>!existingByMember.has(String(id)));
     if(!missingMemberIds.length){
      $('#form-message').textContent='All members currently assigned to this Project already have Assignment records. Add any new members in Projects and save; they will sync automatically.';
      return;
     }
     const [allocationResult]=await Promise.all([
      supabase.from('project_worker_payments').select('member_id,assigned_amount').eq('project_id',data.project_id)
     ]);
     if(allocationResult.error){$('#form-message').textContent=`Could not load Project payment allocations: ${allocationResult.error.message}`;return;}
     const allocationByMember=new Map((allocationResult.data||[]).map(row=>[String(row.member_id),row]));
     const revisionTemplate=existingRows.find(row=>String(row.delivery_stage||'').toLowerCase()==='revision'&&!['Approved','Rejected'].includes(String(row.delivery_status||'')));
     const template=revisionTemplate||existingRows.find(row=>row.is_project_assignment_owner)||existingRows[0]||null;
     const today=new Date().toISOString().slice(0,10);
     const rowsToInsert=missingMemberIds.map((member_id,index)=>{
      const allocation=allocationByMember.get(String(member_id));
      const rowPatch={
       ...data,
       project_id:data.project_id,
       member_id,
       assigned_date:data.assigned_date||today,
       due_date:template?.due_date||data.due_date||null,
       delivery_deadline_at:template?.delivery_deadline_at||data.delivery_deadline_at||null,
       revision_deadline_at:revisionTemplate?.revision_deadline_at||null,
       delivery_stage:revisionTemplate?'revision':'delivery',
       delivery_status:'Pending',
       delivered_at:null,
       status:revisionTemplate?'In Progress':(template?'In Progress':(data.status||'Assigned')),
       agreed_payment:Number(allocation?.assigned_amount??data.agreed_payment??0),
       approved_payment:0,
       notes:data.notes||template?.notes||null,
       related_links:(template?.related_links?.length?template.related_links:(data.related_links||[])),
       is_project_assignment_owner:existingRows.length===0&&index===0
      };
      delete rowPatch.assignment_id;
      delete rowPatch.created_at;
      return rowPatch;
     });
     const {error:insertError}=await supabase.from(cfg.table).insert(rowsToInsert);
     if(insertError){$('#form-message').textContent=`Could not add the new Project members to Assignments: ${insertError.message}`;return;}
     if(!existingRows.some(row=>row.is_project_assignment_owner)&&existingRows.length){
      const {error:ownerError}=await supabase.from('assignments').update({is_project_assignment_owner:true}).eq('assignment_id',existingRows[0].assignment_id);
      if(ownerError){$('#form-message').textContent=`Members were added, but the Project assignment group owner could not be marked: ${ownerError.message}`;return;}
     }
   }else{
     const {error}=await supabase.from(cfg.table).insert(data);if(error){
      if(uploadedMemberPhotoPath)await supabase.storage.from('member-photos').remove([uploadedMemberPhotoPath]);
      $('#form-message').textContent=error.message;return;
     }
   }
   $('#modal').classList.remove('open');await records();
 };
}
function openDeliveryReviewFeedbackModal(choice,memberLabel){
 return new Promise(resolve=>{
  const isRevision=choice==='Revision Requested';
  const title=isRevision?'Request Revision':'Reject Delivery';
  const action=isRevision?'Request Revision':'Reject Delivery';
  const overlay=document.createElement('div');
  overlay.className='modal-backdrop open delivery-review-feedback-backdrop';
  overlay.style.zIndex='12300';
  overlay.innerHTML=`<section class="modal delivery-review-feedback-modal" role="dialog" aria-modal="true" aria-labelledby="delivery-review-title">
   <div class="delivery-review-feedback-head">
    <div class="delivery-review-feedback-icon ${isRevision?'revision':'reject'}">${isRevision?'↻':'!'}</div>
    <div class="delivery-review-feedback-heading"><span>${isRevision?'DELIVERY REVISION':'DELIVERY REVIEW'}</span><h2 id="delivery-review-title">${title}</h2><p>${esc(memberLabel||'Team member')}</p></div>
    <button type="button" class="btn ghost" data-feedback-close aria-label="Close">✕</button>
   </div>
   <div class="delivery-review-feedback-callout ${isRevision?'revision':'reject'}"><strong>${isRevision?'The member will be asked to submit a revised version.':'This delivery will be marked as rejected.'}</strong><p>Feedback is optional. You may leave this field blank and continue.</p></div>
   <label class="delivery-review-feedback-label" for="delivery-review-feedback-text">Feedback <span>Optional</span></label>
   <textarea id="delivery-review-feedback-text" rows="4" maxlength="2000" placeholder="Write helpful feedback for the member (optional)…"></textarea>
   <div class="delivery-review-feedback-footer"><button type="button" class="btn ghost" data-feedback-cancel>Cancel</button><button type="button" class="btn ${isRevision?'primary':'danger'}" data-feedback-confirm>${action}</button></div>
  </section>`;
  document.body.appendChild(overlay);
  const finish=value=>{overlay.remove();resolve(value);};
  overlay.querySelectorAll('[data-feedback-close],[data-feedback-cancel]').forEach(b=>b.addEventListener('click',()=>finish(null)));
  overlay.addEventListener('click',e=>{if(e.target===overlay)finish(null);});
  overlay.querySelector('[data-feedback-confirm]').addEventListener('click',()=>finish(overlay.querySelector('#delivery-review-feedback-text').value.trim()));
  overlay.querySelector('#delivery-review-feedback-text').focus();
 });
}

async function openDeliveryProjectGroup(projectId,projectCode,projectTitle,projectSubs,assignmentRows,members){
 const memberName=id=>members?.find(m=>String(m.member_id)===String(id))?.full_name||id||'Member';
 const escValue=v=>esc(v??'—');
 const overlay=document.createElement('div');
 overlay.className='modal-backdrop open';
 overlay.style.zIndex='12200';
 const renderRows=()=>projectSubs.map(sub=>{
  const assignment=assignmentRows.find(a=>String(a.assignment_id)===String(sub.assignment_id));
  const canReview=sub.status==='Pending Review'||sub.status==='Delivered';
  return `<tr>
   <td><strong>${escValue(memberName(sub.member_id))}</strong><small class="muted" style="display:block">${escValue(sub.member_id)}</small></td>
   <td>${escValue(formatDateTimeDisplay(sub.submitted_at))}</td>
   <td>${sub.file_path?`<button class="btn ghost" data-group-file="${escValue(sub.submission_id)}">Download</button>`:''} ${sub.external_url?`<a href="${escValue(sub.external_url)}" target="_blank" rel="noopener">Open link ↗</a>`:'—'}</td>
   <td>${status(sub.status==='Approved'?'Completed':sub.status)}</td>
   <td>${canReview?`<div class="delivery-group-review-actions"><button class="btn primary" data-group-review="${escValue(sub.submission_id)}" data-choice="Approved">Approve</button><button class="btn ghost" data-group-review="${escValue(sub.submission_id)}" data-choice="Revision Requested">Revision</button><button class="btn danger" data-group-review="${escValue(sub.submission_id)}" data-choice="Rejected">Reject</button></div>`:escValue(sub.review_notes||'Reviewed')}</td>
   <td><button class="btn ghost" data-group-view="${escValue(sub.submission_id)}">View</button> <button class="btn danger" data-group-delete="${escValue(sub.submission_id)}">Delete</button></td>
  </tr>`;
 }).join('')||'<tr><td colspan="6"><div class="delivery-group-empty">No delivery submissions remain for this project.</div></td></tr>';
 overlay.innerHTML=`<section class="modal delivery-project-group-modal" role="dialog" aria-modal="true">
  <div class="modal-head"><div><h2>Project Delivery Details</h2><p class="muted">${esc(projectTitle)}</p></div><button type="button" class="btn ghost" data-group-close>✕</button></div>
  <div class="delivery-project-group-summary"><div><span>Project Code</span><strong>${esc(projectCode||'—')}</strong></div><div data-group-summary-submissions><span>Submissions</span><strong>${projectSubs.length}</strong></div><div data-group-summary-members><span>Members</span><strong>${new Set(assignmentRows.map(x=>String(x.member_id))).size}</strong></div></div>
  <div class="card-head"><h3>Member Deliveries</h3><span data-group-submission-label>${projectSubs.length} submissions</span></div>
  <div class="table-wrap"><table><thead><tr><th>Member</th><th>Submitted</th><th>Files / Link</th><th>Status</th><th>Review</th><th>Action</th></tr></thead><tbody>${renderRows()}</tbody></table></div>
  <div class="modal-actions"><button type="button" class="btn ghost" data-group-close>Close</button></div>
 </section>`;
 document.body.appendChild(overlay);
 const close=()=>overlay.remove();
 overlay.querySelectorAll('[data-group-close]').forEach(b=>b.addEventListener('click',close));
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 overlay.addEventListener('click',async e=>{
  const reviewBtn=e.target.closest('[data-group-review]');
  if(reviewBtn){
   const submissionId=reviewBtn.dataset.groupReview,choice=reviewBtn.dataset.choice;
   const sub=projectSubs.find(x=>String(x.submission_id)===String(submissionId));
   const memberLabel=sub?`${memberName(sub.member_id)} · ${sub.member_id||''}`:'Team member';
   let note='';
   if(choice!=='Approved'){
    const feedback=await openDeliveryReviewFeedbackModal(choice,memberLabel);
    if(feedback===null)return;
    note=feedback;
   }
   reviewBtn.disabled=true;reviewBtn.textContent='Saving…';
   const {error}=await supabase.from('delivery_submissions').update({status:choice,review_notes:note||null,reviewed_at:new Date().toISOString(),reviewed_by:session.user.id}).eq('submission_id',submissionId);
   if(error){alert(error.message);reviewBtn.disabled=false;reviewBtn.textContent=choice==='Approved'?'Approve':choice==='Rejected'?'Reject':'Revision';return;}
   if(sub?.assignment_id){
    let assignmentPatch;
    if(choice==='Approved')assignmentPatch={delivery_status:'Approved',status:'Approved'};
    else if(choice==='Revision Requested')assignmentPatch={delivery_status:'Pending',delivery_stage:'revision',status:'In Progress',delivered_at:null};
    else assignmentPatch={delivery_status:'Rejected',status:'Rejected'};
    const {error:assignmentUpdateError}=await supabase.from('assignments').update(assignmentPatch).eq('assignment_id',sub.assignment_id);
    if(assignmentUpdateError){alert(`Review saved, but the assignment status could not be updated: ${assignmentUpdateError.message}`);}
    else{
     const localAssignment=assignmentRows.find(a=>String(a.assignment_id)===String(sub.assignment_id));
     if(localAssignment)Object.assign(localAssignment,assignmentPatch);
    }
   }
   // A reviewed submission leaves the active Deliveries queue immediately.
   // The underlying delivery_submissions row is retained as permanent history.
   const reviewedIndex=projectSubs.findIndex(x=>String(x.submission_id)===String(submissionId));
   if(reviewedIndex>=0)projectSubs.splice(reviewedIndex,1);
   const tbody=overlay.querySelector('tbody');
   if(tbody)tbody.innerHTML=renderRows();
   const submissionSummary=overlay.querySelector('[data-group-summary-submissions] strong');
   if(submissionSummary)submissionSummary.textContent=String(projectSubs.length);
   const submissionLabel=overlay.querySelector('[data-group-submission-label]');
   if(submissionLabel)submissionLabel.textContent=`${projectSubs.length} ${projectSubs.length===1?'submission':'submissions'}`;
   try{await deliveries();}catch(refreshError){console.warn('Delivery list refresh failed:',refreshError);}
   return;
  }
  const deleteBtn=e.target.closest('[data-group-delete]');
  if(deleteBtn){
   const sub=projectSubs.find(x=>String(x.submission_id)===String(deleteBtn.dataset.groupDelete));
   if(!sub)return;
   const memberLabel=memberName(sub.member_id);
   const confirmLayer=document.createElement('div');
   confirmLayer.className='modal-backdrop open delivery-group-delete-backdrop';
   confirmLayer.style.zIndex='12300';
   confirmLayer.innerHTML=`<section class="modal delivery-group-delete-modal" role="dialog" aria-modal="true" aria-labelledby="delivery-group-delete-title">
    <div class="delivery-group-delete-icon">!</div>
    <div class="delivery-group-delete-copy">
     <span>CONFIRM DELETION</span>
     <h2 id="delivery-group-delete-title">Delete this submission?</h2>
     <p>This will permanently remove the delivery submitted by <strong>${esc(memberLabel)}</strong> for <strong>${esc(projectTitle)}</strong>.</p>
     <small>The Project Delivery Details window will remain open.</small>
    </div>
    <div class="modal-actions"><button type="button" class="btn ghost" data-delete-sub-cancel>Cancel</button><button type="button" class="btn danger" data-delete-sub-confirm>Yes, Delete Submission</button></div>
   </section>`;
   document.body.appendChild(confirmLayer);
   const closeConfirm=()=>confirmLayer.remove();
   confirmLayer.querySelectorAll('[data-delete-sub-cancel]').forEach(b=>b.addEventListener('click',closeConfirm));
   confirmLayer.addEventListener('click',ev=>{if(ev.target===confirmLayer)closeConfirm();});
   confirmLayer.querySelector('[data-delete-sub-confirm]').addEventListener('click',async ev=>{
    const confirmButton=ev.currentTarget;
    confirmButton.disabled=true;confirmButton.textContent='Deleting…';
    try{
     const {error:deleteError}=await supabase.from('delivery_submissions').delete().eq('submission_id',sub.submission_id);
     if(deleteError)throw deleteError;
     let assignmentWarning='';
     if(sub.assignment_id){
      const {error:updateError}=await supabase.from('assignments').update({delivery_status:'Pending',delivered_at:null}).eq('assignment_id',sub.assignment_id);
      if(updateError)assignmentWarning='The submission was deleted, but the assignment status could not be reset: '+updateError.message;
     }
     const index=projectSubs.findIndex(x=>String(x.submission_id)===String(sub.submission_id));
     if(index>=0)projectSubs.splice(index,1);
     const tbody=overlay.querySelector('tbody');
     if(tbody)tbody.innerHTML=renderRows();
     const submissionSummary=overlay.querySelector('[data-group-summary-submissions] strong');
     if(submissionSummary)submissionSummary.textContent=String(projectSubs.length);
     const memberSummary=overlay.querySelector('[data-group-summary-members] strong');
     if(memberSummary)memberSummary.textContent=String(new Set(assignmentRows.map(x=>String(x.member_id))).size);
     const submissionLabel=overlay.querySelector('[data-group-submission-label]');
     if(submissionLabel)submissionLabel.textContent=`${projectSubs.length} ${projectSubs.length===1?'submission':'submissions'}`;
     closeConfirm();
     try{await deliveries();}catch(refreshError){console.warn('Delivery list refresh failed:',refreshError);}
     if(assignmentWarning)alert(assignmentWarning);
    }catch(error){
     const copy=confirmLayer.querySelector('.delivery-group-delete-copy');
     if(copy){
      const message=document.createElement('p');
      message.className='delivery-group-delete-error';
      message.textContent=error.message||String(error);
      copy.appendChild(message);
     }
     confirmButton.disabled=false;confirmButton.textContent='Yes, Delete Submission';
    }
   });
   return;
  }
  const viewBtn=e.target.closest('[data-group-view]');
  if(viewBtn){
   const sub=projectSubs.find(x=>String(x.submission_id)===String(viewBtn.dataset.groupView));
   if(sub){const assignment=assignmentRows.find(a=>String(a.assignment_id)===String(sub.assignment_id));openRecordView('Delivery Submission Details',sub,{project_name:projectTitle,member_name:memberName(sub.member_id),assignment_id:assignment?.assignment_id});}
   return;
  }
  const fileBtn=e.target.closest('[data-group-file]');
  if(fileBtn){
   const sub=projectSubs.find(x=>String(x.submission_id)===String(fileBtn.dataset.groupFile));
   if(!sub?.file_path)return;
   const {data,error}=await supabase.storage.from('team-deliveries').createSignedUrl(sub.file_path,300);
   if(error){alert(error.message);return;}
   window.open(data.signedUrl,'_blank','noopener');
  }
 });
}

async function deliveries(){
  document.body.classList.add('teamflow-deliveries-premium');
  const isAdmin=profile.role==='admin';
  const {data:assignmentData,error:ae}=await supabase.from('assignments').select('*').order('created_at',{ascending:false}).limit(5000);
  if(ae)throw ae;
  let assignments=assignmentData||[];
  const [{data:projects,error:pe},{data:members,error:me},{data:subs,error:se}]=await Promise.all([
    supabase.from('projects').select('project_id,project_name,project_code,status'),
    supabase.from('members').select('member_id,full_name'),
    supabase.from('delivery_submissions').select('*').order('submitted_at',{ascending:false}).limit(1000)
  ]);
  if(pe||me||se)throw (pe||me||se);
  assignments=await hideUnconfirmedLegacyAutoAssignments(assignments);
  // Deliveries is an active-work view: show only Ongoing (or explicitly
  // In Revision) Projects. Planned, On Hold, Completed and Cancelled Projects
  // are excluded from the active Deliveries lists and KPI counts; history is kept.
  const projectByCanonicalId=new Map((projects||[])
    .filter(p=>p.project_id!==null&&p.project_id!==undefined&&String(p.project_id).trim()!=='')
    .map(p=>[String(p.project_id).trim(),p]));
  const projectForAssignment=a=>{
    const ref=String(a.project_id||'').trim();
    if(!ref)return null;
    const canonical=projectByCanonicalId.get(ref);
    if(canonical)return canonical;
    // Legacy rows may refer to Project Code/row ID only when the Project has
    // no canonical project_id. Avoid matching another Project's code by accident.
    return (projects||[]).find(p=>
      (p.project_id===null||p.project_id===undefined||String(p.project_id).trim()==='') &&
      [p.id,p.project_code].some(v=>String(v||'').trim()===ref)
    )||null;
  };
  const isActiveDeliveryProject=p=>{
    const state=String(p?.status||'').trim().toLowerCase().replace(/[\s_-]+/g,' ');
    return ['ongoing','on going','in progress','in revision'].includes(state);
  };
  const activeAssignments=(assignments||[]).filter(a=>isActiveDeliveryProject(projectForAssignment(a)));
  const mine=isAdmin?activeAssignments:activeAssignments.filter(a=>String(a.member_id)===String(profile.member_id));window.__deliveryAssignments=mine;
  const projectName=id=>projects?.find(x=>String(x.project_id)===String(id))?.project_name||id||'Project';
  const memberName=id=>members?.find(x=>String(x.member_id)===String(id))?.full_name||id||'Member';
  const latestByAssignment=new Map();
  for(const sub of (subs||[])){if(!latestByAssignment.has(sub.assignment_id))latestByAssignment.set(sub.assignment_id,sub);}
  if(!isAdmin){
    $('#page-content').innerHTML=`<div class="notice">Submit a file, a Google Drive/Dropbox link, or both. Your submission is visible to you and the administrator. When the deadline expires, the countdown stays at 00:00:00, the status changes to Late, and the delivery button remains visible but disabled. Only Ongoing projects and projects currently In Revision appear in Deliveries. After the Admin reviews a submission, that submission is removed from the active review list; your assignment remains available for a new submission when revision or resubmission is required. Your submission history remains saved.</div><div class="grid" style="gap:14px">${mine.length?mine.map(a=>{const sub=latestByAssignment.get(a.assignment_id);const late=assignmentIsLate(a,sub);const displayStatus=late?'Late':sub?.status||a.delivery_status||'Pending';return `<article class="card"><div class="card-head"><div><h3>${esc(projectName(a.project_id))}</h3><small class="muted">Assignment: ${esc(a.assignment_id)}</small></div><span data-member-delivery-status="${esc(a.assignment_id)}">${status(displayStatus)}</span></div><p class="muted" style="font-size:12px">Due: ${esc(a.delivery_stage==='revision'&&a.revision_deadline_at?formatDateTimeDisplay(a.revision_deadline_at):a.delivery_deadline_at?formatDateTimeDisplay(a.delivery_deadline_at):a.due_date?formatDateDisplay(a.due_date):'Not set')}</p><p style="font-size:12px">${assignmentClockMarkup(a,sub)}</p>${sub?`<p style="font-size:12px">Latest submission: ${formatDateTimeDisplay(sub.submitted_at)} · ${status(sub.status)}</p>${sub.review_notes?`<div class="notice">Admin feedback: ${esc(sub.review_notes)}</div>`:''}`:'<p class="muted" style="font-size:12px">No delivery submitted yet.</p>'}<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" data-assignment-view="${esc(a.assignment_id)}">View</button><button class="btn primary ${late?'is-deadline-locked':''}" data-submit="${esc(a.assignment_id)}" ${late?'disabled aria-disabled="true" title="Deadline passed. Contact the owner/admin to extend the deadline."':''}>${sub?'Submit another version':'Submit delivery'}</button></div><p class="deadline-lock-note" data-deadline-lock-note="${esc(a.assignment_id)}" ${late?'':'hidden'}>Deadline passed. Delivery is locked. Contact the owner/admin if an extension is needed.</p></article>`}).join(''):'<div class="card empty">No Ongoing projects are currently assigned to your account. Planned, On Hold, Completed and Cancelled projects are hidden from Deliveries; their history remains saved.</div>'}</div>`;
    document.querySelectorAll('[data-submit]').forEach(b=>b.onclick=()=>{if(!b.disabled)memberSubmit(b.dataset.submit,projectName(mine.find(a=>a.assignment_id===b.dataset.submit)?.project_id));});
    startAssignmentCountdowns();
    return;
  }
  const selectedProject=isAdmin?new URLSearchParams(location.search).get('project'):null;
  const selectedProjectInfo=selectedProject?projects.find(p=>String(p.project_id)===String(selectedProject)):null;
  const ownAssignments=isAdmin?mine.filter(a=>String(a.member_id)===String(profile.member_id)):mine;
  const visibleAssignments=selectedProject?mine.filter(a=>String(a.project_id)===String(selectedProject)):mine;
  const visibleAssignmentIds=new Set(visibleAssignments.map(a=>a.assignment_id));
  // Deliveries is a live review queue: reviewed submissions remain in the database/history but leave this active list.
  const visibleSubs=(subs||[]).filter(x=>visibleAssignmentIds.has(x.assignment_id)&&['Pending Review','Delivered'].includes(String(x.status||'')));
  const counts={total:visibleAssignments.length,submitted:visibleAssignments.filter(a=>['Delivered','Approved'].includes(a.delivery_status)).length,approved:visibleAssignments.filter(a=>a.delivery_status==='Approved').length};
  $('#page-content').innerHTML=`<div class="notice">Deliveries shows only active Ongoing projects (including projects currently In Revision) and submissions awaiting review. After Approve, Revision or Reject, that submission leaves the active Deliveries list; its history remains saved. A new member submission appears here again for review. Planned, On Hold, Completed and Cancelled projects are hidden.</div>${selectedProject?`<div class="toolbar" style="margin-bottom:14px"><div><h2 style="margin:0">${esc(selectedProjectInfo?.project_name||selectedProject)}</h2><small class="muted">Project-specific delivery management</small></div><a class="btn ghost" href="deliveries.html">← All project deliveries</a></div>`:''}<div class="grid kpis"><div class="card"><div class="kpi-label">ASSIGNMENTS</div><div class="kpi-value">${counts.total}</div></div><div class="card"><div class="kpi-label">SUBMITTED</div><div class="kpi-value">${counts.submitted}</div></div><div class="card"><div class="kpi-label">APPROVED</div><div class="kpi-value">${counts.approved}</div></div><div class="card"><div class="kpi-label">AWAITING REVIEW</div><div class="kpi-value">${visibleSubs.filter(x=>x.status==='Pending Review').length}</div></div></div><div class="card"><div class="card-head"><h3>${selectedProject?'This project — member delivery submissions':'Member delivery submissions'}</h3><span>${visibleSubs.length} submissions</span></div>${visibleSubs.length?(()=>{const grouped=new Map();visibleSubs.forEach(sub=>{const a=visibleAssignments.find(row=>String(row.assignment_id)===String(sub.assignment_id));const pid=String(a?.project_id||`unlinked-${sub.assignment_id}`);if(!grouped.has(pid))grouped.set(pid,[]);grouped.get(pid).push(sub);});const groups=[...grouped.entries()].map(([pid,items])=>({pid,items:items.sort((a,b)=>new Date(b.submitted_at||0)-new Date(a.submitted_at||0))}));return `<div class="table-wrap"><table class="delivery-project-summary-table"><thead><tr><th>Project</th><th>Members</th><th>Submissions</th><th>Latest Submission</th><th>Delivery Summary</th><th>Action</th></tr></thead><tbody>${groups.map(g=>{const names=[...new Set(g.items.map(x=>memberName(x.member_id)))];const latest=g.items[0]?.submitted_at;const approved=g.items.filter(x=>x.status==='Approved').length;const pending=g.items.filter(x=>['Pending Review','Delivered'].includes(x.status)).length;const revision=g.items.filter(x=>x.status==='Revision Requested').length;const rejected=g.items.filter(x=>x.status==='Rejected').length;const title=projectName(visibleAssignments.find(a=>String(a.project_id||`unlinked-${a.assignment_id}`)===g.pid)?.project_id);return `<tr><td class="delivery-project-name-cell"><div class="delivery-cell-scroll" title="${esc(title)}"><strong class="delivery-project-name">${esc(title)}</strong></div></td><td class="delivery-project-members" title="${esc(names.join(', '))}">${names.map(name=>`<div class="delivery-member-scroll" title="${esc(name)}"><div class="delivery-member-name">${esc(name)}</div></div>`).join('')}</td><td><span class="delivery-submission-count">${g.items.length}</span> ${g.items.length===1?'submission':'submissions'}</td><td>${esc(latest?formatDateTimeDisplay(latest):'—')}</td><td><div class="delivery-summary-chips">${approved?`<span class="pill green">${approved} Approved</span>`:''}${pending?`<span class="pill amber">${pending} Pending</span>`:''}${revision?`<span class="pill amber">${revision} Revision</span>`:''}${rejected?`<span class="pill red">${rejected} Rejected</span>`:''}</div></td><td><button class="btn primary" data-manage-delivery-project="${esc(g.pid)}">Manage Deliveries</button></td></tr>`;}).join('')}</tbody></table></div>`;})():'<div class="empty">No submissions for active Ongoing projects. Non-active Project statuses are hidden from Deliveries; saved submission history remains in the database.</div>'}</div>`;

  const deliveryTable=document.querySelector('.delivery-project-summary-table');
  if(deliveryTable){
   const host=deliveryTable.closest('.card');
   const bar=document.createElement('div');bar.className='toolbar';
   bar.style.cssText='display:flex;flex-flow:row nowrap;gap:10px;align-items:center;margin:12px 0;width:100%;box-sizing:border-box;';
   bar.innerHTML='<input class="search" id="delivery-list-search" placeholder="Search deliveries…" style="min-width:0;flex:1 1 auto;height:38px;box-sizing:border-box"><label class="muted" style="font-size:12px;display:flex;flex-direction:row;align-items:center;gap:8px;white-space:nowrap;flex:0 0 auto">Rows <select id="delivery-list-size" style="height:38px;padding:8px;border:1px solid #d7dee8;border-radius:8px;box-sizing:border-box"><option>10</option><option>50</option><option>100</option></select></label><button class="btn ghost" id="delivery-export-pdf" type="button" style="height:38px;white-space:nowrap;flex:0 0 auto">Export PDF</button><button class="btn ghost" id="delivery-export-excel" type="button" style="height:38px;white-space:nowrap;flex:0 0 auto">Export Excel</button>';
   deliveryTable.parentElement.parentElement.insertBefore(bar,deliveryTable.parentElement);
   const rows=[...deliveryTable.querySelectorAll('tbody tr')];let filtered=rows.slice(),size=10,pageNo=1;
   const footer=document.createElement('div');footer.className='toolbar';footer.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px';
   footer.innerHTML='<span id="delivery-list-info" class="muted" style="font-size:12px"></span><div style="display:flex;gap:8px"><button class="btn ghost" id="delivery-list-prev" type="button">Previous</button><button class="btn ghost" id="delivery-list-next" type="button">Next</button></div>';
   host.appendChild(footer);
   const draw=()=>{const pages=Math.max(1,Math.ceil(filtered.length/size));pageNo=Math.min(Math.max(1,pageNo),pages);rows.forEach(r=>r.style.display='none');const from=(pageNo-1)*size,to=from+size;filtered.slice(from,to).forEach(r=>r.style.display='');footer.querySelector('#delivery-list-info').textContent=`Showing ${filtered.length?from+1:0}–${Math.min(to,filtered.length)} of ${filtered.length} projects · Page ${pageNo} of ${pages}`;footer.querySelector('#delivery-list-prev').disabled=pageNo===1;footer.querySelector('#delivery-list-next').disabled=pageNo===pages;};
   bar.querySelector('#delivery-list-search').oninput=e=>{const q=e.target.value.toLowerCase().trim();filtered=rows.filter(r=>r.innerText.toLowerCase().includes(q));pageNo=1;draw();};
   bar.querySelector('#delivery-list-size').onchange=e=>{size=Number(e.target.value)||10;pageNo=1;draw();};
   footer.querySelector('#delivery-list-prev').onclick=()=>{pageNo--;draw();};footer.querySelector('#delivery-list-next').onclick=()=>{pageNo++;draw();};
   const values=()=>filtered.map(r=>[...r.querySelectorAll('td')].map(c=>c.innerText.trim()));
   bar.querySelector('#delivery-export-excel').onclick=()=>{const data=[['Project','Members','Submissions','Latest Submission','Delivery Summary','Action'],...values()];const csv=data.map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\r\n');const blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='deliveries-export.csv';a.click();URL.revokeObjectURL(url);};
   bar.querySelector('#delivery-export-pdf').onclick=()=>{const w=window.open('','_blank');if(!w){alert('Please allow pop-ups to export PDF.');return;}const data=[['Project','Members','Submissions','Latest Submission','Delivery Summary'],...values().map(r=>r.slice(0,5))];w.document.write(`<!doctype html><html><head><title>Deliveries Export</title><style>body{font:12px Arial;padding:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccd;padding:7px;text-align:left}th{background:#eef2f7}</style></head><body><h2>Deliveries</h2><table><thead><tr>${data[0].map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${data.slice(1).map(r=>`<tr>${r.slice(0,5).map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\\/script></body></html>`);w.document.close();};
   draw();
  }
   startAssignmentCountdowns();
  document.querySelectorAll('[data-assignment-view]').forEach(b=>{b.onclick=()=>{const row=mine.find(a=>String(a.assignment_id)===String(b.dataset.assignmentView));if(row)openRecordView('My Project Assignment',row,{project_name:projectName(row.project_id)});};});document.querySelectorAll('[data-admin-assignment-view]').forEach(b=>{b.onclick=()=>{const row=ownAssignments.find(a=>String(a.assignment_id)===String(b.dataset.adminAssignmentView));if(row)openRecordView('Assignment Details',row,{project_name:projectName(row.project_id)});};});document.querySelectorAll('[data-manage-delivery-project]').forEach(b=>b.onclick=()=>{const pid=String(b.dataset.manageDeliveryProject);const groupSubs=visibleSubs.filter(sub=>{const a=visibleAssignments.find(row=>String(row.assignment_id)===String(sub.assignment_id));return String(a?.project_id||`unlinked-${sub.assignment_id}`)===pid;});const title=projectName(visibleAssignments.find(a=>String(a.project_id||`unlinked-${a.assignment_id}`)===pid)?.project_id)||'Unlinked project';const projectCode=projects.find(p=>String(p.project_id)===pid)?.project_code||'—';openDeliveryProjectGroup(pid.startsWith('unlinked-')?'—':pid,projectCode,title,groupSubs,visibleAssignments,members);});
}

async function memberSubmit(assignmentId,projectTitle,targetAssignment=null,targetMemberName=''){
  const cached=targetAssignment||window.__deliveryAssignments?.find(x=>String(x.assignment_id)===String(assignmentId));
  const {data:freshAssignment,error:freshAssignmentError}=await supabase.from('assignments')
   .select('assignment_id,project_id,delivery_stage,delivery_deadline_at,revision_deadline_at,due_date,delivery_status')
   .eq('assignment_id',assignmentId).maybeSingle();
  if(freshAssignmentError){alert(freshAssignmentError.message);return;}
  if(!freshAssignment){alert('This assignment could not be found. Refresh the page and try again.');return;}
  const target={...(cached||{}),...freshAssignment};
  const projectRef=target.project_id;
  if(profile?.role!=='admin'){
   const {data:latestSubmissionRows,error:latestSubmissionError}=await supabase.from('delivery_submissions')
    .select('status,submitted_at').eq('assignment_id',assignmentId).order('submitted_at',{ascending:false}).limit(1);
   if(latestSubmissionError){alert(latestSubmissionError.message);return;}
   const latestSubmission=(latestSubmissionRows||[])[0]||null;
   if(assignmentIsLate(target,latestSubmission)){
    alert('The delivery deadline has passed. New submissions are locked. Contact the owner/admin to extend the deadline.');
    return;
   }
  }
  if(projectRef){
   const {data:projectRefRow,error:projectRefError}=await supabase.from('projects').select('status').eq('project_id',projectRef).maybeSingle();
   if(projectRefError){alert(projectRefError.message);return;}
   if(isClearedProjectStatus(projectRefRow?.status)){
    alert('This project is Completed or Cancelled. New delivery submissions are disabled.');
    return;
   }
  }
  const backdrop=document.createElement('div');backdrop.className='modal-backdrop open';backdrop.innerHTML=`<div class="modal"><div class="modal-head"><h2>${profile.role==='admin'&&targetMemberName?`Submit delivery for ${esc(targetMemberName)}`:'Submit delivery'}</h2><button class="btn ghost" id="delivery-close">✕</button></div><form id="delivery-form"><p class="muted" style="font-size:12px">${esc(projectTitle)} · ${targetMemberName?`For: ${esc(targetMemberName)} · `:''}${esc(assignmentId)}</p><label>Upload file (optional)<input type="file" id="delivery-file" accept="*/*"></label><p class="tiny muted">Maximum file size: 50 MB. Uploads are stored privately.</p><label style="margin-top:14px">Google Drive / Dropbox / OneDrive link (optional)<input id="delivery-link" type="url" placeholder="https://drive.google.com/... or https://dropbox.com/..."></label><label style="margin-top:14px">Notes<textarea id="delivery-notes" rows="3" placeholder="Describe the work you completed..."></textarea></label><p class="form-message" id="delivery-error"></p><div class="modal-actions"><button type="button" class="btn ghost" id="delivery-cancel">Cancel</button><button class="btn primary" type="submit">Submit work</button></div></form></div>`;
  document.body.appendChild(backdrop);
  const close=()=>backdrop.remove();backdrop.querySelector('#delivery-close').onclick=backdrop.querySelector('#delivery-cancel').onclick=close;
  backdrop.querySelector('#delivery-form').onsubmit=async e=>{e.preventDefault();const btn=e.submitter;const msg=backdrop.querySelector('#delivery-error');const file=backdrop.querySelector('#delivery-file').files[0];const url=backdrop.querySelector('#delivery-link').value.trim();const notes=backdrop.querySelector('#delivery-notes').value.trim();if(!file&&!url){msg.textContent='Upload a file or provide a share link (or both).';return;}if(file&&file.size>50*1024*1024){msg.textContent='File exceeds the 50 MB limit.';return;}if(url&&!/^https:\/\//i.test(url)){msg.textContent='Please enter a valid HTTPS share link.';return;}btn.disabled=true;btn.textContent='Submitting…';try{let filePath=null,fileName=null;if(file){const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');filePath=`${session.user.id}/${assignmentId}/${Date.now()}-${safeName}`;fileName=file.name;const {error:upErr}=await supabase.storage.from('team-deliveries').upload(filePath,file,{upsert:false,contentType:file.type||'application/octet-stream'});if(upErr)throw upErr;}const submitMemberId=profile.role==='admin'?(target?.member_id||profile.member_id):profile.member_id;if(!submitMemberId)throw new Error('Your login is not linked to a Team Member profile. Ask the administrator to link your account before submitting.');const {error}=await supabase.from('delivery_submissions').insert({assignment_id:assignmentId,member_id:submitMemberId,file_path:filePath,file_name:fileName,external_url:url||null,notes,status:'Pending Review'});if(error)throw error;close();if(page==='assignments')await records();else await deliveries();}catch(err){msg.textContent=err.message||String(err);btn.disabled=false;btn.textContent='Submit work';}};
}
async function reports(){const [allProjects,t,allPay,wp]=await Promise.all([query('projects'),query('tasks'),query('payments'),supabase.from('project_worker_payments').select('*')]);if(wp.error)throw wp.error;const p=allProjects.filter(x=>!['cancelled','canceled'].includes(String(x.status||'').trim().toLowerCase())),cancelledRefs=new Set(allProjects.filter(x=>['cancelled','canceled'].includes(String(x.status||'').trim().toLowerCase())).flatMap(x=>[x.project_id,x.project_code,x.id]).filter(Boolean).map(String)),pay=allPay.filter(x=>!x.project_id||!cancelledRefs.has(String(x.project_id))),activeRefs=new Set(p.flatMap(x=>[x.project_id,x.project_code,x.id]).filter(Boolean).map(String)),workerPays=(wp.data||[]).filter(w=>activeRefs.has(String(w.project_id))),paid=pay.filter(x=>x.status==='Paid').reduce((a,x)=>a+Number(x.amount||0),0),pending=pay.filter(x=>x.status!=='Paid').reduce((a,x)=>a+Number(x.amount||0),0),projectGet=p.reduce((a,x)=>a+Number(x.total_get_project_bdt||0),0),workerCost=p.reduce((a,x)=>a+Number(x.total_payment_bdt||0),0),income=p.reduce((a,x)=>a+Number(x.my_income_bdt||0),0);$('#page-content').innerHTML=`<div class="grid kpis"><div class="card"><div class="kpi-label">PROJECTS</div><div class="kpi-value">${p.length}</div></div><div class="card"><div class="kpi-label">TOTAL GET IN PROJECT</div><div class="kpi-value">${money(projectGet)}</div></div><div class="card"><div class="kpi-label">WORKER PAYMENT POOL</div><div class="kpi-value">${money(workerCost)}</div></div><div class="card"><div class="kpi-label">MY INCOME</div><div class="kpi-value">${money(income)}</div></div><div class="card"><div class="kpi-label">TASKS COMPLETED</div><div class="kpi-value">${t.filter(x=>x.status==='Done').length}</div></div><div class="card"><div class="kpi-label">PAID OUT</div><div class="kpi-value">${money(paid)}</div></div><div class="card"><div class="kpi-label">PENDING PAYMENTS</div><div class="kpi-value">${money(pending)}</div></div></div><div class="card"><div class="card-head"><h3>Project financial summary</h3><span>${p.length} projects</span></div>${p.length?`<div class="table-wrap"><table><thead><tr><th>Project</th><th>Code</th><th>Get in Project</th><th>Worker Cost</th><th>My Income</th><th>Provide %</th><th>Action</th></tr></thead><tbody>${p.map((x,i)=>`<tr><td>${esc(x.project_name)}</td><td>${esc(x.project_code||x.project_id||'—')}</td><td>${money(x.total_get_in_project_bdt)}</td><td>${money(x.total_payment_bdt)}</td><td>${money(x.my_income_bdt)}</td><td>${Number(x.provide_percent||0).toFixed(2)}%</td><td><button class="btn ghost" data-report-project-view="${i}">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No project financial data yet.</div>'}</div><div class="card" style="margin-top:14px"><div class="card-head"><h3>Worker payment allocations</h3><span>${workerPays.length} allocations</span></div>${workerPays.length?`<div class="table-wrap"><table><thead><tr><th>Project ID</th><th>Member ID</th><th>Assigned</th><th>Paid</th><th>Due</th><th>Action</th></tr></thead><tbody>${workerPays.map((w,i)=>`<tr><td>${esc(w.project_id)}</td><td>${esc(w.member_id)}</td><td>${money(w.assigned_amount)}</td><td>${money(w.paid_amount)}</td><td>${money(Number(w.assigned_amount||0)-Number(w.paid_amount||0))}</td><td><button class="btn ghost" data-report-worker-view="${i}">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No worker allocations yet.</div>'}</div><div class="card" style="margin-top:14px"><div class="card-head"><h3>Payment register</h3><span>Current visible records</span></div>${renderTable(pay,['payment_date','member_id','project_id','payment_type','amount','method','status'])}</div>`;document.querySelectorAll('[data-report-project-view]').forEach(b=>{b.onclick=()=>{const row=p[Number(b.dataset.reportProjectView)];if(row)openRecordView('Project Financial Summary',row);};});document.querySelectorAll('[data-report-worker-view]').forEach(b=>{b.onclick=()=>{const row=workerPays[Number(b.dataset.reportWorkerView)];if(row)openRecordView('Worker Payment Allocation',row);};});document.querySelectorAll('[data-view-record]').forEach(b=>{b.onclick=()=>{const row=pay.find(r=>String(r.payment_id)===String(b.dataset.viewId));if(row)openRecordView('Payment Details',row);};});}
async function settings(){ $('#page-content').innerHTML=`<div class="notice">Supabase credentials are configured in <b>js/config.js</b>. Keep your service-role key private; only the public anon key belongs in the website.</div><div class="card"><h3>Workspace settings</h3><p class="muted" style="font-size:13px">Signed in as ${esc(session.user.email)}. Role: ${status(profile.role)}.</p><p class="muted" style="font-size:12px">To add users, create them in Supabase Authentication, then add a profile row and link their member record. See README.md.</p></div>`;}

async function importPage(){if(profile.role!=='admin'){location.href='dashboard.html';return;}$('#page-content').innerHTML=`<div class="notice">Import the projects, members and assignments preserved from your 2027 workbook. This import does not import historical work logs or payments because the source workbook did not contain complete transaction rows.</div><div class="card"><div class="card-head"><h3>Legacy workbook import</h3><span>One-time migration</span></div><p class="muted" style="font-size:12px;line-height:1.7">The included migration file contains 500 projects, 51 members and 165 assignments. Re-running the import updates matching IDs instead of creating duplicates.</p><button class="btn primary" id="run-import">Import legacy workbook data</button><p id="import-status" class="form-message"></p></div>`;$('#run-import').onclick=async()=>{const b=$('#run-import'),m=$('#import-status');b.disabled=true;b.textContent='Importing…';m.textContent='';try{const data=await (await fetch('migration/legacy-data.json')).json();for(const [table,rows,key] of [['projects',data.projects,'project_id'],['members',data.members,'member_id'],['assignments',data.assignments,'assignment_id']]){for(let i=0;i<rows.length;i+=100){const {error}=await supabase.from(table).upsert(rows.slice(i,i+100),{onConflict:key});if(error)throw new Error(table+': '+error.message);}}m.className='form-message success';m.textContent=`Import complete: ${data.projects.length} projects, ${data.members.length} members and ${data.assignments.length} assignments.`;b.textContent='Import complete';}catch(e){m.textContent=e.message;b.disabled=false;b.textContent='Retry import';}};}

async function paymentCredits(){
 if(profile?.role!=='admin'){location.href='dashboard.html';return;}
 const [creditsResult,transactionsResult,projectsResult,membersResult,allocationsResult]=await Promise.all([
  supabase.from('project_payment_credits').select('*').order('created_at',{ascending:false}).limit(10000),
  supabase.from('project_payment_credit_transactions').select('*').order('created_at',{ascending:false}).limit(20000),
  supabase.from('projects').select('*').order('created_at',{ascending:false}).limit(10000),
  supabase.from('members').select('member_id,full_name').order('full_name').limit(10000),
  supabase.from('project_worker_payments').select('*').limit(30000)
 ]);
 const failed=creditsResult.error||transactionsResult.error||projectsResult.error||membersResult.error||allocationsResult.error;
 if(failed)throw new Error(failed.message+' — Run sql/project-payment-credit-ledger-upgrade.sql in Supabase SQL Editor.');
 const credits=creditsResult.data||[],transactions=transactionsResult.data||[],projects=projectsResult.data||[],members=membersResult.data||[],allocations=allocationsResult.data||[];
 const projectById=new Map(projects.map(p=>[String(p.project_id),p]));
 const memberById=new Map(members.map(m=>[String(m.member_id),m]));
 const allocationById=new Map(allocations.map(a=>[String(a.id),a]));
 const memberName=id=>memberById.get(String(id))?.full_name||id||'Unknown member';
 const projectName=id=>projectById.get(String(id))?.project_name||id||'Unknown project';
 const fmt=n=>money(n);
 let selectedMember='all';
 const styleId='teamflow-payment-credits-premium-style';
 if(!document.getElementById(styleId)){const style=document.createElement('style');style.id=styleId;style.textContent=`
  .pc-page{display:grid;gap:16px}.pc-hero{position:relative;overflow:hidden;border-radius:20px;padding:24px 26px;color:#fff;background:linear-gradient(115deg,#101d3a 0%,#173b70 58%,#2563a9 100%);box-shadow:0 14px 34px rgba(18,42,80,.18)}.pc-hero:after{content:"";position:absolute;width:260px;height:260px;border:1px solid rgba(255,255,255,.13);border-radius:50%;right:5%;top:-150px;box-shadow:0 0 0 34px rgba(255,255,255,.035),0 0 0 72px rgba(255,255,255,.025)}.pc-eyebrow{font-size:10px;letter-spacing:1.5px;font-weight:800;color:#c8ddff;text-transform:uppercase}.pc-hero h2{margin:8px 0 5px;font-size:23px;color:#fff}.pc-hero p{margin:0;color:#d8e6fa;font-size:12px;max-width:650px}.pc-hero-count{position:absolute;right:24px;top:22px;z-index:1;padding:10px 14px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);border-radius:13px;font-size:12px;color:#e7f0ff}.pc-filter-card{display:flex;align-items:end;gap:16px;justify-content:space-between;padding:17px 19px;border:1px solid #e3e9f2;border-radius:16px;background:linear-gradient(135deg,#fff,#f7faff);box-shadow:0 7px 22px rgba(25,48,83,.055)}.pc-filter-main{flex:1;min-width:220px}.pc-filter-label{display:block;margin:0 0 7px;color:#68768c;font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase}.pc-filter-select{width:100%;min-height:42px;border:1px solid #dce4ef;border-radius:11px;background:#fff;color:#1e293b;padding:0 13px;font:inherit;font-size:13px;outline:none}.pc-filter-select:focus{border-color:#5685e8;box-shadow:0 0 0 3px rgba(59,130,246,.12)}.pc-filter-hint{font-size:11px;color:#7b8799;white-space:nowrap;padding-bottom:12px}.pc-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}.pc-kpi{position:relative;overflow:hidden;padding:17px 18px;border:1px solid #e4eaf2;border-radius:15px;background:linear-gradient(145deg,#fff,#f8faff);box-shadow:0 7px 20px rgba(20,40,75,.055)}.pc-kpi:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--pc-accent,#3976e8)}.pc-kpi-label{font-size:10px;font-weight:800;letter-spacing:.8px;color:#78869a;text-transform:uppercase}.pc-kpi-value{font-size:23px;font-weight:800;color:#15243b;margin-top:8px;letter-spacing:-.5px}.pc-kpi-foot{font-size:10px;color:#8a96a8;margin-top:4px}.pc-panel{border:1px solid #e4eaf2;border-radius:17px;background:#fff;padding:18px 19px;box-shadow:0 8px 24px rgba(20,40,75,.05)}.pc-panel-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}.pc-panel-head h3{font-size:15px;margin:0;color:#1d2b43}.pc-pill{display:inline-flex;align-items:center;border-radius:999px;padding:5px 10px;background:#eef4ff;color:#3567c5;font-size:10px;font-weight:800}.pc-desc{font-size:11px;line-height:1.6;color:#78869a;margin:0 0 13px}.pc-table-wrap{border:1px solid #e8edf4;border-radius:12px;overflow:auto}.pc-table-wrap table{min-width:820px;margin:0}.pc-table-wrap thead th{background:#f5f8fc;color:#718096;font-size:9px;letter-spacing:.7px;text-transform:uppercase;white-space:nowrap}.pc-table-wrap tbody td{font-size:11px;vertical-align:middle}.pc-amount{font-weight:800;color:#172b49}.pc-available{color:#07875d;font-weight:800}.pc-empty{padding:28px 12px;text-align:center;color:#8491a3;font-size:12px}.pc-member-name{font-weight:750;color:#24344d}.pc-member-id{display:block;color:#8b97a8;font-size:10px;margin-top:3px}.pc-action{white-space:nowrap}.pc-action .btn{border-radius:9px;box-shadow:0 4px 10px rgba(37,99,235,.12)}@media(max-width:900px){.pc-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.pc-hero-count{position:static;display:inline-block;margin-top:14px}.pc-hero{padding:20px}.pc-filter-card{align-items:stretch;flex-direction:column;gap:8px}.pc-filter-hint{padding:0;white-space:normal}}@media(max-width:520px){.pc-kpis{grid-template-columns:1fr 1fr;gap:9px}.pc-kpi{padding:14px 12px}.pc-kpi-value{font-size:18px}.pc-hero h2{font-size:20px}.pc-panel{padding:14px 12px}}
 `;document.head.appendChild(style);}
 const root=$('#page-content');
 function render(){
  const visibleCredits=selectedMember==='all'?credits:credits.filter(c=>String(c.member_id)===selectedMember);
  const visibleTransactions=selectedMember==='all'?transactions:transactions.filter(t=>String(t.member_id)===selectedMember);
  const available=visibleCredits.reduce((s,c)=>s+Number(c.available_amount||0),0);
  const applied=visibleCredits.reduce((s,c)=>s+Number(c.applied_amount||0),0);
  const total=visibleCredits.reduce((s,c)=>s+Number(c.original_amount||0),0);
  const openCount=visibleCredits.filter(c=>Number(c.available_amount||0)>0.005).length;
  const selectedLabel=selectedMember==='all'?'All Members':memberName(selectedMember);
  root.innerHTML=`<div class="pc-page">
   <section class="pc-hero"><div class="pc-eyebrow">✦ Finance workspace · Member-wise tracking</div><h2>Payment Credit Ledger</h2><p>Track paid amounts retained from cancelled projects and safely transfer available credit to another project for the same member.</p><div class="pc-hero-count"><strong>${visibleCredits.length}</strong> credit records · <strong>${visibleTransactions.length}</strong> transfers</div></section>
   <section class="pc-filter-card"><div class="pc-filter-main"><label class="pc-filter-label" for="pc-member-filter">Filter by team member</label><select id="pc-member-filter" class="pc-filter-select"><option value="all" ${selectedMember==='all'?'selected':''}>All Members — show everyone</option>${members.map(m=>`<option value="${esc(m.member_id)}" ${selectedMember===String(m.member_id)?'selected':''}>${esc(m.full_name||m.member_id)} — ${esc(m.member_id)}</option>`).join('')}</select></div><div class="pc-filter-hint">Currently showing: <strong>${esc(selectedLabel)}</strong></div></section>
   <section class="pc-kpis">
    <div class="pc-kpi" style="--pc-accent:#3976e8"><div class="pc-kpi-label">Total Credit Created</div><div class="pc-kpi-value">${fmt(total)}</div><div class="pc-kpi-foot">Cancelled-project paid amount</div></div>
    <div class="pc-kpi" style="--pc-accent:#07966b"><div class="pc-kpi-label">Available Credit</div><div class="pc-kpi-value">${fmt(available)}</div><div class="pc-kpi-foot">Ready to apply to a new project</div></div>
    <div class="pc-kpi" style="--pc-accent:#d99118"><div class="pc-kpi-label">Transferred to Projects</div><div class="pc-kpi-value">${fmt(applied)}</div><div class="pc-kpi-foot">Already used credit</div></div>
    <div class="pc-kpi" style="--pc-accent:#7658d6"><div class="pc-kpi-label">Open Credit Records</div><div class="pc-kpi-value">${openCount}</div><div class="pc-kpi-foot">${visibleCredits.length} total records for this filter</div></div>
   </section>
   <section class="pc-panel"><div class="pc-panel-head"><h3>Available Payment Credits</h3><span class="pc-pill">${openCount} open credits</span></div><p class="pc-desc">Money already paid to a member for a cancelled project. Applying credit reduces the selected member’s outstanding amount without creating a second cash payment.</p>
    <div class="pc-table-wrap"><table><thead><tr><th>Member</th><th>Source Project</th><th>Paid Before Cancellation</th><th>Credit Created</th><th>Already Applied</th><th>Available</th><th>Action</th></tr></thead><tbody>
    ${visibleCredits.map(c=>`<tr><td><span class="pc-member-name">${esc(memberName(c.member_id))}</span><small class="pc-member-id">${esc(c.member_id)}</small></td><td>${esc(projectName(c.source_project_id))}<small class="pc-member-id">${esc(c.source_project_id)}</small></td><td>${fmt(c.paid_before_cancellation)}</td><td>${fmt(c.original_amount)}</td><td>${fmt(c.applied_amount)}</td><td><strong class="pc-available">${fmt(c.available_amount)}</strong></td><td class="pc-action">${Number(c.available_amount||0)>0.005?`<button class="btn primary" type="button" data-credit-apply="${esc(c.credit_id)}">Apply Credit</button>`:'<span class="pc-pill">Fully used</span>'}</td></tr>`).join('')||'<tr><td colspan="7"><div class="pc-empty">No payment credits found for this member.</div></td></tr>'}
    </tbody></table></div>
   </section>
   <section class="pc-panel"><div class="pc-panel-head"><h3>Credit Transfer History</h3><span class="pc-pill">${visibleTransactions.length} entries</span></div><p class="pc-desc">A permanent audit trail of credit moved from a cancelled project to another project.</p>
    <div class="pc-table-wrap"><table><thead><tr><th>Date</th><th>Member</th><th>From Cancelled Project</th><th>Applied To Project</th><th>Amount</th><th>Notes</th></tr></thead><tbody>
    ${visibleTransactions.map(t=>`<tr><td>${esc(t.created_at?formatDateTimeDisplay(t.created_at):'—')}</td><td><span class="pc-member-name">${esc(memberName(t.member_id))}</span><small class="pc-member-id">${esc(t.member_id)}</small></td><td>${esc(projectName(t.source_project_id))}</td><td>${esc(projectName(t.target_project_id))}</td><td><strong class="pc-amount">${fmt(t.amount)}</strong></td><td>${esc(t.notes||'—')}</td></tr>`).join('')||'<tr><td colspan="6"><div class="pc-empty">No credit transfers for this member yet.</div></td></tr>'}
    </tbody></table></div>
   </section>
  </div>`;
  const filter=root.querySelector('#pc-member-filter');
  filter.onchange=()=>{selectedMember=filter.value;render();};
  root.querySelectorAll('[data-credit-apply]').forEach(button=>button.onclick=()=>{
   const credit=visibleCredits.find(c=>String(c.credit_id)===String(button.dataset.creditApply));if(!credit)return;
   const memberAllocations=allocations.filter(a=>String(a.member_id)===String(credit.member_id)&&Number(a.assigned_amount||0)-Number(a.paid_amount||0)>0.005&&!['cancelled','canceled'].includes(String(projectById.get(String(a.project_id))?.status||'').toLowerCase()));
   const modal=document.createElement('div');modal.className='modal-backdrop open';modal.style.zIndex='14000';
   modal.innerHTML=`<div class="modal" role="dialog" aria-modal="true" style="width:min(560px,94vw);max-height:90vh;overflow:auto"><div class="modal-head"><div><h2>Apply Existing Credit</h2><small class="muted">${esc(memberName(credit.member_id))} · Available ${fmt(credit.available_amount)}</small></div><button class="btn ghost" type="button" data-credit-close>✕</button></div>
    <form id="credit-apply-form"><label>Target Project & Member Allocation<select name="target_worker_payment_id" class="input" required><option value="">Select an active project allocation…</option>${memberAllocations.map(a=>{const p=projectById.get(String(a.project_id));return `<option value="${esc(a.id)}" data-due="${Math.max(0,Number(a.assigned_amount||0)-Number(a.paid_amount||0))}">${esc(p?.project_name||a.project_id)} · ${esc(p?.project_code||a.project_id)} · Due ${fmt(Math.max(0,Number(a.assigned_amount||0)-Number(a.paid_amount||0)))}</option>`}).join('')}</select></label>
    <label style="margin-top:12px">Credit Amount to Apply (BDT)<input name="amount" type="number" min="0.01" max="${Number(credit.available_amount||0).toFixed(2)}" step="0.01" required></label>
    <label style="margin-top:12px">Note (Optional)<textarea name="notes" rows="2" placeholder="e.g. Transfer from cancelled project"></textarea></label>
    <div class="notice" style="margin-top:12px">This is an internal credit transfer, not a new cash payment. The target project's outstanding amount will decrease.</div><p class="form-message" data-credit-error></p>
    <div class="modal-actions"><button type="button" class="btn ghost" data-credit-close>Cancel</button><button type="submit" class="btn primary">Confirm Credit Transfer</button></div></form></div>`;
   document.body.appendChild(modal);const close=()=>modal.remove();modal.querySelectorAll('[data-credit-close]').forEach(b=>b.onclick=close);modal.addEventListener('click',e=>{if(e.target===modal)close();});
   const form=modal.querySelector('#credit-apply-form');const select=form.elements.target_worker_payment_id;const amountInput=form.elements.amount;const error=modal.querySelector('[data-credit-error]');
   select.onchange=()=>{const due=Number(select.selectedOptions[0]?.dataset.due||0);amountInput.max=Math.min(due,Number(credit.available_amount||0)).toFixed(2);amountInput.placeholder=`Maximum ${fmt(amountInput.max)}`;};
   form.onsubmit=async e=>{e.preventDefault();error.textContent='';const allocationId=select.value,amount=Number(amountInput.value);const allocation=allocationById.get(String(allocationId));const due=allocation?Number(allocation.assigned_amount||0)-Number(allocation.paid_amount||0):0;
    if(!allocation){error.textContent='Select a valid target allocation.';return;}if(!Number.isFinite(amount)||amount<=0||amount>Number(credit.available_amount||0)+0.005||amount>due+0.005){error.textContent='Amount must not exceed the available credit or the target project due amount.';return;}
    const save=form.querySelector('[type="submit"]');save.disabled=true;save.textContent='Applying…';
    const {error:rpcError}=await supabase.rpc('apply_project_payment_credit',{p_credit_id:credit.credit_id,p_target_worker_payment_id:allocation.id,p_amount:amount,p_notes:form.elements.notes.value.trim()||null});
    if(rpcError){error.textContent=rpcError.message;save.disabled=false;save.textContent='Confirm Credit Transfer';return;}close();await paymentCredits();
   };
  });
 }
 render();
}
async function projectMemberPayments(){
 if(profile.role!=='admin'){location.href='dashboard.html';return;}
 const [{data:projects,error:pe},{data:members,error:me},{data:assignments,error:ae},{data:records,error:re}] = await Promise.all([
  supabase.from('projects').select('id,project_id,project_code,project_name').order('created_at',{ascending:false}).limit(1000),
  supabase.from('members').select('member_id,full_name,status').order('full_name'),
  supabase.from('assignments').select('assignment_id,project_id,member_id').limit(5000),
  supabase.from('project_member_payment_details').select('*').order('created_at',{ascending:false}).limit(5000)
 ]);
 const err=pe||me||ae||re;if(err)throw err;
 const projectRows=projects||[],memberRows=members||[],assignmentRows=assignments||[],paymentRows=records||[];
 const projectKey=p=>String(p.project_id||p.project_code||p.id);
 const projectByKey=k=>projectRows.find(p=>projectKey(p)===String(k));
 const memberById=id=>memberRows.find(m=>m.member_id===id);
 const projectLabel=p=>`${p.project_name||'Untitled project'} (${p.project_code||p.project_id||p.id})`;
 const fmt=n=>new Intl.NumberFormat('en-BD',{maximumFractionDigits:2}).format(Number(n||0));
 const types=['i','ii','iii','iv','v'];
 const typeLabel={i:'Type I',ii:'Type II',iii:'Type III',iv:'Type IV',v:'Type V'};
 const amountFor=(row,t)=>Number(row[`type_${t}_count`]||0)*Number(row[`type_${t}_rate`]||0);
 const totalFor=row=>types.reduce((sum,t)=>sum+amountFor(row,t),0)+Number(row.fixed_payment||0)+Number(row.bonus_payment||0);
 const assignedMembers=key=>[...new Set(assignmentRows.filter(a=>String(a.project_id)===String(key)).map(a=>a.member_id))].map(memberById).filter(Boolean);
 const rowsHtml=list=>list.length?`<div class="table-wrap"><table><thead><tr><th>Project</th><th>Project Code</th><th>Member</th><th>Total Payment</th><th>Paid</th><th>Due</th><th>Payment Date</th><th>Payment Weather</th><th>Action</th></tr></thead><tbody>${list.map(r=>{const p=projectByKey(r.project_id),m=memberById(r.member_id),total=Number(r.total_payment||totalFor(r)),paid=Number(r.paid_amount||0);return `<tr><td>${esc(p?.project_name||r.project_id)}</td><td>${esc(p?.project_code||p?.project_id||'—')}</td><td>${esc(m?.full_name||r.member_id)}</td><td>${fmt(total)}</td><td>${fmt(paid)}</td><td>${fmt(total-paid)}</td><td>${esc(formatDateDisplay(r.payment_date))}</td><td>${status(r.payment_weather||'—')}</td><td><button class="btn ghost" data-pmp-view="${esc(r.id)}">View</button> <button class="btn ghost" data-pmp-edit="${esc(r.id)}">Edit</button> <button class="btn danger" data-pmp-delete="${esc(r.id)}">Delete</button></td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">No project member payment records yet. Select Add new to create one.</div>';
 $('#page-content').innerHTML=`<div class="grid kpis"><div class="card"><div class="kpi-label">PAYMENT RECORDS</div><div class="kpi-value">${paymentRows.length}</div></div><div class="card"><div class="kpi-label">TOTAL PAYMENT</div><div class="kpi-value">${fmt(paymentRows.reduce((s,r)=>s+Number(r.total_payment||totalFor(r)),0))} BDT</div></div><div class="card"><div class="kpi-label">PAID AMOUNT</div><div class="kpi-value">${fmt(paymentRows.reduce((s,r)=>s+Number(r.paid_amount||0),0))} BDT</div></div><div class="card"><div class="kpi-label">DUE AMOUNT</div><div class="kpi-value">${fmt(paymentRows.reduce((s,r)=>s+Number(r.total_payment||totalFor(r))-Number(r.paid_amount||0),0))} BDT</div></div></div><div class="card"><div class="card-head"><h3>Project-wise Member Payment Register</h3><span>${paymentRows.length} records</span></div><div class="toolbar"><input class="search" id="pmp-search" placeholder="Search project, code or member…"></div><div id="pmp-table">${rowsHtml(paymentRows)}</div></div><div id="pmp-form-host"></div>`;
  document.querySelectorAll('[data-pmp-view]').forEach(b=>{b.onclick=()=>{const row=paymentRows.find(r=>String(r.id)===String(b.dataset.pmpView));if(!row)return;const p=projectByKey(row.project_id),m=memberById(row.member_id);openRecordView('Project Member Payment Details',row,{project_name:p?.project_name||'—',project_code:p?.project_code||p?.project_id||'—',member_name:m?.full_name||row.member_id,due_amount:Number(row.total_payment||totalFor(row))-Number(row.paid_amount||0)});};});
 const bindRows=()=>{document.querySelectorAll('[data-pmp-edit]').forEach(b=>b.onclick=()=>showForm(paymentRows.find(r=>r.id===b.dataset.pmpEdit)));document.querySelectorAll('[data-pmp-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Are you sure you want to delete this payment record?'))return;const {error}=await supabase.from('project_member_payment_details').delete().eq('id',b.dataset.pmpDelete);if(error){alert(error.message);return;}await projectMemberPayments();});};
 bindRows();
 $('#pmp-search').oninput=e=>{const q=e.target.value.toLowerCase();$('#pmp-table').innerHTML=rowsHtml(paymentRows.filter(r=>{const p=projectByKey(r.project_id),m=memberById(r.member_id);return [p?.project_name,p?.project_code,m?.full_name,r.project_id].some(v=>String(v||'').toLowerCase().includes(q));}));bindRows();};
 const add=$('#add-record');if(add)add.onclick=()=>showForm(null);
 function showForm(edit){
  const projectOptions=projectRows.map(p=>`<option value="${esc(projectKey(p))}" ${String(edit?.project_id||'')===projectKey(p)?'selected':''}>${esc(projectLabel(p))}</option>`).join('');
  const typeFields=types.map(t=>`<div class="form-grid"><label>${typeLabel[t]} Number of objects<input type="number" min="0" step="any" name="type_${t}_count" value="${esc(edit?.[`type_${t}_count`]??0)}"></label><label>Payment For Per ${typeLabel[t]} Object (BDT)<input type="number" min="0" step="any" name="type_${t}_rate" value="${esc(edit?.[`type_${t}_rate`]??0)}"></label><label>Total Payment for ${typeLabel[t]} (BDT)<input type="number" name="type_${t}_total" readonly value="${esc(edit?.[`type_${t}_total`]??0)}"></label></div>`).join('');
  $('#pmp-form-host').innerHTML=`<form id="pmp-form" class="card" style="margin-top:14px"><div class="card-head"><h3>${edit?'Edit':'Add'} Project Member Payment</h3><button type="button" class="btn ghost" id="pmp-close">Close</button></div><div class="form-grid"><label>Project<select name="project_id" id="pmp-project" required><option value="">Select project…</option>${projectOptions}</select></label><label>Assigned Member<select name="member_id" id="pmp-member" required><option value="">Select project first…</option></select></label><label>Project Name<input id="pmp-project-name" readonly value="${esc(projectByKey(edit?.project_id)?.project_name||'')}"></label><label>Project Code<input id="pmp-project-code" readonly value="${esc(projectByKey(edit?.project_id)?.project_code||projectByKey(edit?.project_id)?.project_id||'')}"></label></div><h3 style="margin:18px 0 10px">Object-wise Payment</h3>${typeFields}<div class="form-grid"><label>Fixed Payment For Fixed Price Project (BDT)<input type="number" min="0" step="any" name="fixed_payment" value="${esc(edit?.fixed_payment??0)}"></label><label>Bonus Payment (BDT)<input type="number" min="0" step="any" name="bonus_payment" value="${esc(edit?.bonus_payment??0)}"></label><label>Total Payment (BDT)<input type="number" name="total_payment" id="pmp-total" readonly value="${esc(edit?.total_payment??0)}"></label><label>Paid Amount (BDT)<input type="number" min="0" step="any" name="paid_amount" value="${esc(edit?.paid_amount??0)}"></label><label>Fund Clearance Date<input type="date" name="fund_clearance_date" value="${esc(edit?.fund_clearance_date||'')}"></label><label>Withdrawing Date<input type="date" name="withdrawing_date" value="${esc(edit?.withdrawing_date||'')}"></label><label>Withdrawal Weather<select name="withdrawal_weather"><option value="">Select…</option>${['Pending','Cleared','Delayed','Failed','On Hold'].map(x=>`<option ${edit?.withdrawal_weather===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Payment Date<input type="date" name="payment_date" value="${esc(edit?.payment_date||'')}"></label><label>Payment Weather<select name="payment_weather"><option value="">Select…</option>${['Pending','Paid','Partially Paid','Overdue','Failed','On Hold'].map(x=>`<option ${edit?.payment_weather===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Notes<textarea name="notes">${esc(edit?.notes||'')}</textarea></label></div><p class="muted">Total Payment is calculated from Type I–V totals + Fixed Payment + Bonus Payment. Due Amount = Total Payment − Paid Amount.</p><div class="modal-actions"><button class="btn primary" type="submit">Save payment record</button><span id="pmp-message" class="form-message"></span></div></form>`;
  const form=$('#pmp-form');enhanceDateInputs(form);const projectSel=$('#pmp-project'),memberSel=$('#pmp-member');
  function fillMembers(){const key=projectSel.value,allowed=assignedMembers(key);memberSel.innerHTML='<option value="">Select assigned member…</option>'+allowed.map(m=>`<option value="${esc(m.member_id)}">${esc(m.full_name)} (${esc(m.member_id)})</option>`).join('');if(edit?.member_id&&allowed.some(m=>m.member_id===edit.member_id))memberSel.value=edit.member_id;const p=projectByKey(key);$('#pmp-project-name').value=p?.project_name||'';$('#pmp-project-code').value=p?.project_code||p?.project_id||'';if(key&&!allowed.length)$('#pmp-message').textContent='No members are assigned to this project yet.';}
  projectSel.onchange=fillMembers;fillMembers();
  function recalc(){let total=0;types.forEach(t=>{const count=Number(form.elements[`type_${t}_count`].value||0),rate=Number(form.elements[`type_${t}_rate`].value||0),v=count*rate;form.elements[`type_${t}_total`].value=v.toFixed(2);total+=v;});total+=Number(form.elements.fixed_payment.value||0)+Number(form.elements.bonus_payment.value||0);form.elements.total_payment.value=total.toFixed(2);}
  form.querySelectorAll('input[type="number"]').forEach(el=>{if(!el.readOnly)el.addEventListener('input',recalc);});recalc();
  $('#pmp-close').onclick=()=>$('#pmp-form-host').innerHTML='';
  form.onsubmit=async e=>{e.preventDefault();const msg=$('#pmp-message');const key=projectSel.value,member=memberSel.value;if(!key||!member){msg.textContent='Select a project and one of its assigned members.';return;}const fd=new FormData(form),payload={project_id:key,member_id:member,fixed_payment:Number(fd.get('fixed_payment')||0),bonus_payment:Number(fd.get('bonus_payment')||0),total_payment:Number(fd.get('total_payment')||0),paid_amount:Number(fd.get('paid_amount')||0),fund_clearance_date:fd.get('fund_clearance_date')||null,withdrawing_date:fd.get('withdrawing_date')||null,withdrawal_weather:fd.get('withdrawal_weather')||null,payment_date:fd.get('payment_date')||null,payment_weather:fd.get('payment_weather')||null,notes:fd.get('notes')||null};
   types.forEach(t=>{payload[`type_${t}_count`]=Number(fd.get(`type_${t}_count`)||0);payload[`type_${t}_rate`]=Number(fd.get(`type_${t}_rate`)||0);payload[`type_${t}_total`]=Number(fd.get(`type_${t}_total`)||0);});
   if(payload.paid_amount>payload.total_payment){msg.textContent='Paid Amount cannot exceed Total Payment.';return;}
   msg.textContent='Saving…';let result;if(edit)result=await supabase.from('project_member_payment_details').update(payload).eq('id',edit.id);else result=await supabase.from('project_member_payment_details').insert(payload);if(result.error){msg.textContent=result.error.message;return;}$('#pmp-form-host').innerHTML='';await projectMemberPayments();
  };
 }
}


async function memberProjects(){
 if(profile?.role!=='admin'){location.href='dashboard.html';return;}
 const [projectResult,memberResult,assignmentResult,submissionResult,paymentResult,transactionResult,creditTransactionResult]=await Promise.all([
  supabase.from('projects').select('*').order('created_at',{ascending:false}).limit(20000),
  supabase.from('members').select('*').order('full_name').limit(10000),
  supabase.from('assignments').select('*').order('created_at',{ascending:false}).limit(30000),
  supabase.from('delivery_submissions').select('*').order('submitted_at',{ascending:false}).limit(30000),
  supabase.from('project_worker_payments').select('*').limit(30000),
  supabase.from('project_worker_payment_transactions').select('*').order('payment_date',{ascending:false}).order('created_at',{ascending:false}).limit(50000),
  supabase.from('project_payment_credit_transactions').select('*').order('created_at',{ascending:false}).limit(50000)
 ]);
 const loadError=projectResult.error||memberResult.error||assignmentResult.error||submissionResult.error||paymentResult.error||transactionResult.error||creditTransactionResult.error;
 if(loadError)throw loadError;
 const projects=projectResult.data||[],members=memberResult.data||[];
 const assignments=await hideUnconfirmedLegacyAutoAssignments(assignmentResult.data||[]);
 const submissions=submissionResult.data||[];
 const workerPayments=paymentResult.data||[];
 const workerTransactions=transactionResult.data||[];
 const creditTransactions=creditTransactionResult.data||[];
 const creditTransactionsByAllocation=new Map();
 creditTransactions.forEach(tx=>{const key=String(tx.target_worker_payment_id||'');if(!key)return;if(!creditTransactionsByAllocation.has(key))creditTransactionsByAllocation.set(key,[]);creditTransactionsByAllocation.get(key).push(tx);});
 const transactionsByAllocation=new Map();
 workerTransactions.forEach(tx=>{const key=String(tx.worker_payment_id||'');if(!key)return;if(!transactionsByAllocation.has(key))transactionsByAllocation.set(key,[]);transactionsByAllocation.get(key).push(tx);});
 const projectByRef=new Map();
 projects.forEach(p=>[p.project_id,p.id,p.project_code].filter(v=>v!==null&&v!==undefined&&String(v).trim()).forEach(v=>projectByRef.set(String(v),p)));
 const memberById=new Map(members.map(m=>[String(m.member_id),m]));
 const latestByAssignment=new Map();
 submissions.forEach(sub=>{
  const key=String(sub.assignment_id||'');
  if(key&&!latestByAssignment.has(key))latestByAssignment.set(key,sub);
 });
 const rows=[];
 assignments.forEach(a=>{
  const project=projectByRef.get(String(a.project_id||''));
  const member=memberById.get(String(a.member_id||''));
  if(!project||!member)return;
  const sub=latestByAssignment.get(String(a.assignment_id||''))||null;
  const pStatus=String(project.status||'').trim().toLowerCase();
  const aStatus=String(a.status||'').trim().toLowerCase();
  const dStatus=String(sub?.status||a.delivery_status||'').trim().toLowerCase();
  let category='';
  if(['cancelled','canceled'].includes(pStatus)||['cancelled','canceled'].includes(aStatus))category='cancelled';
  else if(['completed','complete','done'].includes(pStatus)||['completed','complete','done'].includes(aStatus))category='completed';
  else if(sub||['delivered','submitted','pending review','approved','accepted','revision requested','rejected'].includes(dStatus))category='delivery';
  else if(['ongoing','in revision','in progress','active'].includes(pStatus)||['assigned','in progress','ongoing'].includes(aStatus))category='ongoing';
  if(!category)return;
  const deliveryLabel=sub?.status||(
   ['approved','accepted'].includes(dStatus)?'Accepted':
   ['delivered','submitted'].includes(dStatus)?'Submitted':
   dStatus==='pending review'?'Pending Review':
   dStatus==='revision requested'?'Revision Requested':
   dStatus==='rejected'?'Rejected':
   (category==='delivery'?'Submitted':'Not Submitted')
  );
  rows.push({
   member_id:String(member.member_id),member_name:member.full_name||member.member_id,
   project_owner_id:project.owner_member_id||'',project_owner_name:memberById.get(String(project.owner_member_id||''))?.full_name||'Owner',
   project_id:project.project_id||a.project_id,project_name:project.project_name||'Untitled Project',
   project_code:project.project_code||'—',project_status:project.status||'—',
   category,delivery_status:deliveryLabel,assignment_status:a.status||'—',
   assigned_date:a.assigned_date||'',deadline:a.due_date||a.delivery_deadline_at||'',
   latest_submission:sub?.submitted_at||a.delivered_at||'',submission_link:sub?.external_url||sub?.submission_url||sub?.file_url||a.submission_link||'',submission_file_path:sub?.file_path||'',submission_file_name:sub?.file_name||'',
   assigned_payment:Number(a.agreed_payment||0),approved_payment:Number(a.approved_payment||0),
   created_at:project.created_at||a.created_at||''
  });
 });
 // Projects assigned to an owner but not yet assigned to a worker remain visible in the Owner view.
 const assignedProjectIds=new Set(rows.map(r=>String(r.project_id)));
 projects.forEach(p=>{
  const ownerId=String(p.owner_member_id||'');
  if(!ownerId||!memberById.has(ownerId)||assignedProjectIds.has(String(p.project_id||'')))return;
  const st=String(p.status||'').toLowerCase();
  const category=['cancelled','canceled'].includes(st)?'cancelled':['completed','complete','done'].includes(st)?'completed':['ongoing','in revision','in progress','active'].includes(st)?'ongoing':'';
  if(!category)return;
  const m=memberById.get(ownerId);
  rows.push({member_id:ownerId,member_name:m.full_name||ownerId,project_owner_id:ownerId,project_owner_name:m.full_name||'Owner',
   project_id:p.project_id||p.id,project_name:p.project_name||'Untitled Project',project_code:p.project_code||'—',
   project_status:p.status||'—',category,delivery_status:'—',assignment_status:'Not Assigned',
   assigned_date:'',deadline:p.end_date||'',latest_submission:'',submission_link:'',
   assigned_payment:0,approved_payment:0,created_at:p.created_at||''});
 });
 const ownerMember=members.find(m=>/owner/i.test(String(m.role||'')))||members.find(m=>String(m.member_id)===String(profile.member_id||''))||null;
 const ownerId=String(profile.member_id||ownerMember?.member_id||'');
 const ownerRows=rows.filter(r=>ownerId?String(r.project_owner_id)===ownerId:!r.project_owner_id);
 const memberOptions=members.map(m=>({id:String(m.member_id),name:m.full_name||m.member_id}));
 $('#page-content').innerHTML=`
 <div class="member-project-controls card">
  <div class="member-project-filter">
   <label for="member-project-filter">Member Filter</label>
   <select id="member-project-filter" class="input">
    <option value="__all__" selected>All Members</option>
    ${memberOptions.map(m=>`<option value="${esc(m.id)}">${esc(m.name)} — ${esc(m.id)}</option>`).join('')}
   </select>
  </div>
  <div class="member-project-tabs" role="tablist" aria-label="Member project views">
   <button class="btn primary active" type="button" data-member-project-tab="details">All Project Details</button>
   <button class="btn ghost" type="button" data-member-project-tab="analytics">Analytics & Charts</button>
  </div>
 </div>
 <section id="member-project-details-panel">
  <div class="member-analytics-overview card member-details-combined-overview">
   <div class="member-analytics-overview-section">
    <div class="member-analytics-overview-heading"><span class="member-analytics-heading-mark project-mark"></span><div><h3>Project Overview</h3><p>Project status at a glance</p></div></div>
    <div class="member-project-summary-grid" id="member-project-summary"></div>
   </div>
   <div class="member-analytics-overview-divider"></div>
   <div class="member-analytics-overview-section">
    <div class="member-analytics-overview-heading"><span class="member-analytics-heading-mark finance-mark"></span><div><h3>Financial Overview</h3><p>Assigned, paid and outstanding amounts</p></div></div>
    <div class="member-payment-summary-grid" id="member-payment-summary-details"></div>
   </div>
  </div>
  <div class="card">
   <div class="member-project-toolbar">
    <input class="search" id="member-project-search" placeholder="Search member, project, code or status…">
    <label class="member-project-rows">Rows <select id="member-project-size" class="input"><option>10</option><option>50</option><option>100</option></select></label>
    <button class="btn ghost" id="member-project-export-pdf" type="button">Export PDF</button>
    <button class="btn ghost" id="member-project-export-excel" type="button">Export Excel</button>
   </div>
   <div id="member-project-category-tables"></div>
   <div class="member-project-pagination"><span id="member-project-page-info" class="muted"></span><div><button class="btn ghost" id="member-project-prev">Previous</button> <button class="btn ghost" id="member-project-next">Next</button></div></div>
  </div>
 </section>
 <section id="member-project-analytics-panel" hidden>
  <div class="member-analytics-overview card">
   <div class="member-analytics-overview-section">
    <div class="member-analytics-overview-heading"><span class="member-analytics-heading-mark project-mark"></span><div><h3>Project Overview</h3><p>Project status at a glance</p></div></div>
    <div class="member-project-summary-grid" id="member-project-analytics-summary"></div>
   </div>
   <div class="member-analytics-overview-divider"></div>
   <div class="member-analytics-overview-section">
    <div class="member-analytics-overview-heading"><span class="member-analytics-heading-mark finance-mark"></span><div><h3>Financial Overview</h3><p>Assigned, paid and outstanding amounts</p></div></div>
    <div class="member-payment-summary-grid" id="member-payment-summary"></div>
   </div>
  </div>
  <div class="member-project-analytics-grid">
   <div class="card"><div class="card-head"><h3>Project Status Distribution</h3></div><div id="member-project-donut"></div></div>
   <div class="card"><div class="card-head"><h3>Monthly Project Activity</h3></div><div id="member-project-monthly"></div></div>
  </div>
  <div class="card"><div class="card-head"><h3>Member Performance</h3></div><div id="member-project-performance"></div></div>
  <div class="member-project-analytics-grid">
   <div class="card"><div class="card-head"><h3>Project-wise Payment Details</h3><span id="member-payment-record-count" class="muted"></span></div>
    <div class="member-payment-toolbar"><input class="search" id="member-payment-search" placeholder="Search project, member, code or payment status…"><button class="btn ghost" type="button" id="member-payment-export-excel">Export Excel</button><button class="btn ghost" type="button" id="member-payment-export-pdf">Export PDF</button></div>
    <div id="member-payment-register"></div>
   </div>
   <div class="card"><div class="card-head"><h3>Monthly Payment Activity</h3></div><div id="member-payment-monthly"></div></div>
  </div>
  <div class="card"><div class="card-head"><h3>Detailed Payment History</h3><span id="member-payment-history-count" class="muted"></span></div><div id="member-payment-history"></div></div>
 </section>`;
 const styles=document.createElement('style');styles.id='member-projects-style';
 styles.textContent=`
 .member-project-controls{display:flex;align-items:end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:14px}
 .member-project-filter{display:flex;flex-direction:column;gap:6px;min-width:240px;flex:1}.member-project-filter label,.member-project-rows{font-size:12px;color:var(--muted)}
 .member-project-tabs{display:flex;gap:8px;flex-wrap:wrap}.member-project-tabs button.active{box-shadow:0 0 0 2px rgba(59,130,246,.15)}
 .member-project-summary-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0 0 14px}
 .member-project-stat{background:var(--card,#fff);border:1px solid var(--line);border-radius:12px;padding:15px;min-width:0}.member-project-stat small{display:block;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.04em}.member-project-stat strong{display:block;font-size:25px;margin-top:8px}
 .member-project-toolbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}.member-project-toolbar .search{min-width:220px;flex:1}.member-project-rows{display:flex;align-items:center;gap:7px;white-space:nowrap}.member-project-rows select{width:78px}
 .member-project-category{margin:12px 0 18px}.member-project-category h3{font-size:14px;margin:0 0 9px;display:flex;align-items:center;gap:8px}.member-project-category .table-wrap{overflow-x:auto}.member-project-category table{min-width:1050px}
 .member-project-pagination{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:12px;flex-wrap:wrap}
 .member-project-analytics-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:14px}
 .member-project-donut-wrap{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding:12px 0}.member-project-donut{width:170px;height:170px;border-radius:50%;background:conic-gradient(#3b82f6 0 25%,#16a34a 25% 50%,#d97706 50% 75%,#dc2626 75% 100%);position:relative;flex:none}.member-project-donut:after{content:'';position:absolute;inset:28px;border-radius:50%;background:var(--card,#fff)}.member-project-donut-center{position:absolute;inset:0;z-index:1;display:flex;align-items:center;justify-content:center;flex-direction:column;font-weight:700}.member-project-legend{display:grid;gap:9px}.member-project-legend span{display:flex;align-items:center;gap:8px;font-size:12px}.member-project-legend i{width:9px;height:9px;border-radius:50%;display:inline-block}
 .member-project-bars{display:grid;gap:12px;padding:10px 0}.member-project-bar-row{display:grid;grid-template-columns:48px 1fr 32px;align-items:center;gap:9px;font-size:12px}.member-project-bar-track{height:12px;background:#edf1f5;border-radius:9px;overflow:hidden}.member-project-bar-fill{height:100%;background:#3b82f6;border-radius:9px}
 .member-project-performance{width:100%;border-collapse:collapse}.member-project-performance th,.member-project-performance td{padding:10px;border-bottom:1px solid var(--line);text-align:left;font-size:12px}
 .member-payment-summary-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:14px 0}
 .member-details-financial-overview{margin:0 0 14px;padding:18px 18px 17px;border:1px solid #e5ebf3;border-radius:16px;background:linear-gradient(145deg,#fff 0%,#f9fbff 100%);box-shadow:0 7px 20px rgba(24,39,75,.045)}
 .member-details-financial-overview .member-analytics-overview-heading{display:flex;align-items:center;gap:10px;margin-bottom:13px}
 .member-details-financial-overview .member-analytics-overview-heading h3{margin:0;color:#1d2b42;font-size:14px;font-weight:850}
 .member-details-financial-overview .member-analytics-overview-heading p{margin:3px 0 0;color:#78869a;font-size:11px}
 .member-details-financial-overview .member-payment-summary-grid{margin:0;gap:12px}
 .member-details-financial-overview .member-payment-stat{position:relative;overflow:hidden;min-height:88px;padding:16px;border:1px solid #e3eaf3;border-radius:13px;background:linear-gradient(145deg,#fff,#f8faff);box-shadow:0 5px 15px rgba(24,39,75,.04)}
 .member-details-financial-overview .member-payment-stat:nth-child(1){border-left:3px solid #3978e8}
 .member-details-financial-overview .member-payment-stat:nth-child(2){border-left:3px solid #16a37a}
 .member-details-financial-overview .member-payment-stat:nth-child(3){border-left:3px solid #e59a24}
 .member-details-financial-overview .member-payment-stat:nth-child(4){border-left:3px solid #8064d8}
 .member-details-financial-overview .member-payment-stat small{font-size:9px;font-weight:850;letter-spacing:.075em;color:#78869a}
 .member-details-financial-overview .member-payment-stat strong{font-size:23px;line-height:1.2;letter-spacing:-.035em;color:#17243a;margin-top:9px}
 @media(max-width:850px){.member-details-financial-overview .member-payment-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:600px){.member-details-financial-overview{padding:14px 11px;border-radius:14px}.member-details-financial-overview .member-payment-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.member-details-financial-overview .member-payment-stat{min-height:85px;padding:13px 9px;text-align:center}.member-details-financial-overview .member-payment-stat strong{font-size:18px}}

 .member-payment-stat{background:var(--card,#fff);border:1px solid var(--line);border-radius:12px;padding:15px;min-width:0}
 .member-payment-stat small{display:block;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.04em}
 .member-payment-stat strong{display:block;font-size:23px;margin-top:8px}
 .member-payment-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 12px}
 .member-payment-toolbar .search{flex:1;min-width:220px}
 .member-payment-register-table,.member-payment-history-table{width:100%;border-collapse:collapse;min-width:900px}
 .member-payment-register-table th,.member-payment-register-table td,.member-payment-history-table th,.member-payment-history-table td{padding:10px;border-bottom:1px solid var(--line);text-align:left;font-size:12px;vertical-align:top}
 .member-payment-amount{font-weight:700;white-space:nowrap}
 .member-payment-breakdown{white-space:normal;min-width:160px;line-height:1.55;color:var(--muted)}
 .member-payment-status{white-space:nowrap}
 .member-payment-monthly{display:grid;gap:12px;padding:10px 0}
 .member-payment-month-row{display:grid;grid-template-columns:48px 1fr 110px;align-items:center;gap:9px;font-size:12px}
 .member-payment-month-track{height:12px;background:#edf1f5;border-radius:9px;overflow:hidden}
 .member-payment-month-fill{height:100%;background:#16a34a;border-radius:9px}
 @media(max-width:850px){.member-payment-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:520px){.member-payment-summary-grid{grid-template-columns:1fr 1fr}.member-payment-stat strong{font-size:19px}}
 @media(max-width:850px){.member-project-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.member-project-analytics-grid{grid-template-columns:1fr}}
 @media(max-width:520px){.member-project-summary-grid{grid-template-columns:1fr 1fr}.member-project-stat strong{font-size:21px}.member-project-toolbar .search{min-width:100%}}
 .member-project-name-cell{max-width:260px;min-width:180px;overflow:hidden!important;white-space:nowrap!important}
 .member-project-name-scroll{display:block;box-sizing:border-box;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;white-space:nowrap;padding:0 0 5px;scrollbar-width:thin;scrollbar-color:#9aa8b8 #edf1f5}
 .member-project-name-scroll strong{display:inline-block;width:max-content;max-width:none;white-space:nowrap;vertical-align:top}
 .member-project-name-scroll::-webkit-scrollbar{display:block;height:7px}
 .member-project-name-scroll::-webkit-scrollbar-track{background:#edf1f5;border-radius:8px}
 .member-project-name-scroll::-webkit-scrollbar-thumb{background:#9aa8b8;border-radius:8px}
 .member-project-view-btn{min-width:64px}
 .member-project-detail-backdrop{position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,.58);display:flex;align-items:center;justify-content:center;padding:20px}
 .member-project-detail-dialog{background:var(--card,#fff);color:var(--text,#172033);width:min(1050px,96vw);max-height:90vh;overflow:auto;border-radius:16px;box-shadow:0 24px 70px rgba(0,0,0,.25);padding:22px}
 .member-project-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:16px}
 .member-project-detail-head h2{font-size:20px;margin:0 0 5px}.member-project-detail-head p{margin:0;color:var(--muted);font-size:12px}
 .member-project-detail-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
 .member-project-detail-stat{border:1px solid var(--line);border-radius:10px;padding:12px;min-width:0}.member-project-detail-stat small{display:block;color:var(--muted);font-size:11px}.member-project-detail-stat strong{display:block;margin-top:5px;font-size:16px;overflow-wrap:anywhere}
.member-project-detail-section{margin-top:16px;padding:16px;border:1px solid var(--line);border-radius:14px;background:var(--surface,#fbfcfe)}
 .member-project-detail-section h3{font-size:14px;margin:0 0 12px;font-weight:750}
 .member-project-detail-section .member-project-detail-grid{margin:0}
 .member-project-detail-stat{border:1px solid var(--line);border-radius:12px;padding:13px;min-width:0;background:var(--card,#fff);box-shadow:0 1px 2px rgba(16,24,40,.03)}
 .member-project-detail-stat small{display:block;color:var(--muted);font-size:11px;letter-spacing:.02em}
 .member-project-detail-stat strong{display:block;margin-top:6px;font-size:16px;line-height:1.35;overflow-wrap:anywhere}
 .member-project-payment-summary{background:linear-gradient(135deg,#f8fbff 0%,#f4f7fc 100%);border-color:#d9e4f2}
 .member-project-payment-summary h3{font-size:15px;letter-spacing:-.01em}
 .member-project-payment-summary-grid{gap:12px}
 .member-project-payment-summary-grid .member-project-detail-stat{position:relative;overflow:hidden;min-height:82px;padding:14px 15px 13px 18px;border-radius:13px;background:#fff;border-color:#e2e8f0;box-shadow:0 5px 14px rgba(15,23,42,.055)}
 .member-project-payment-summary-grid .member-project-detail-stat:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#64748b}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(1){background:linear-gradient(135deg,#eff6ff 0%,#fff 100%);border-color:#bfdbfe}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(1):before{background:#3b82f6}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(2){background:linear-gradient(135deg,#ecfdf5 0%,#fff 100%);border-color:#a7f3d0}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(2):before{background:#10b981}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(3){background:linear-gradient(135deg,#fff7ed 0%,#fff 100%);border-color:#fed7aa}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(3):before{background:#f97316}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(4){background:linear-gradient(135deg,#f5f3ff 0%,#fff 100%);border-color:#ddd6fe}
 .member-project-payment-summary-grid .member-project-detail-stat:nth-child(4):before{background:#8b5cf6}
 .member-project-payment-summary-grid .member-project-detail-stat small{font-size:11px;font-weight:650;color:#64748b;letter-spacing:.035em}
 .member-project-payment-summary-grid .member-project-detail-stat strong{font-size:18px;font-weight:800;letter-spacing:-.025em;color:#172033}
 @media(max-width:700px){.member-project-payment-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:420px){.member-project-payment-summary-grid{grid-template-columns:1fr}}

 .member-project-allocation-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.member-project-history-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .member-project-allocation-card,.member-project-history-card{border:1px solid var(--line);border-radius:12px;padding:16px;background:var(--card,#fff);min-width:0}.member-project-allocation-card{width:100%;box-sizing:border-box}
 .member-project-card-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;font-size:12px;font-weight:750}
 .member-project-allocation-breakdown{font-size:12px;line-height:1.7;color:var(--muted);padding:9px 10px;background:var(--surface,#f8fafc);border-radius:9px;margin-bottom:10px;overflow-wrap:anywhere}
 .member-project-card-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
 .member-project-card-metrics>div{padding:8px;border-radius:9px;background:var(--surface,#f8fafc);min-width:0}
 .member-project-card-metrics small,.member-project-history-card small,.member-project-delivery-item small{display:block;color:var(--muted);font-size:10px;margin-bottom:5px}
 .member-project-card-metrics strong{font-size:12px;overflow-wrap:anywhere}
 .member-project-total-highlights{gap:12px;margin-top:14px}
 .member-project-total-highlights>div{position:relative;overflow:hidden;min-height:88px;padding:13px 15px 12px 17px;border:1px solid var(--line);border-radius:12px;background:var(--surface,#f8fafc);box-shadow:0 2px 7px rgba(15,23,42,.045)}
 .member-project-total-highlights>div:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#64748b}
 .member-project-total-highlights .total-assigned{background:linear-gradient(135deg,#eff6ff 0%,#f8fbff 100%);border-color:#bfdbfe}
 .member-project-total-highlights .total-assigned:before{background:#3b82f6}
 .member-project-total-highlights .total-paid{background:linear-gradient(135deg,#ecfdf5 0%,#f7fefb 100%);border-color:#a7f3d0}
 .member-project-total-highlights .total-paid:before{background:#10b981}
 .member-project-total-highlights .total-due{background:linear-gradient(135deg,#fff7ed 0%,#fffaf5 100%);border-color:#fed7aa}
 .member-project-total-highlights .total-due:before{background:#f97316}
 .member-project-total-highlights small{display:block;font-size:11px;font-weight:700;letter-spacing:.025em;color:#475569;margin-bottom:8px}
 .member-project-total-highlights strong{display:block;font-size:18px;line-height:1.25;font-weight:800;letter-spacing:-.02em;color:#172033;overflow-wrap:anywhere}
 .member-project-total-highlights span{display:block;font-size:10px;color:#64748b;margin-top:6px}
 @media(max-width:620px){.member-project-total-highlights{grid-template-columns:1fr}.member-project-total-highlights>div{min-height:75px}}

 .member-project-component-section{margin:10px 0}.member-project-component-section h4{font-size:12px;margin:0 0 8px;color:var(--text,#172033)}
 .member-project-component-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;width:100%}
 .member-project-component-card{min-width:0;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--surface,#f8fafc)}
 .member-project-component-card small{display:block;color:var(--muted);font-size:10px;margin-bottom:5px}
 .member-project-component-card strong{display:block;font-size:13px;overflow-wrap:anywhere}
 .member-project-component-card span{display:block;color:var(--muted);font-size:10px;margin-top:4px;overflow-wrap:anywhere}
 @media(max-width:850px){.member-project-component-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.member-project-history-grid{grid-template-columns:1fr}}
 .member-project-history-card{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 .member-project-history-card>div{min-width:0;font-size:12px;overflow-wrap:anywhere}
 .member-project-history-card .member-project-history-amount{font-size:17px;font-weight:800}
 .member-project-delivery-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .member-project-delivery-item{border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--card,#fff);min-width:0}
 .member-project-delivery-item strong{font-size:13px;display:block;overflow-wrap:anywhere}
 .member-project-submission-link{display:flex;align-items:center;justify-content:space-between;gap:10px;text-decoration:none;color:var(--primary,#2563eb);font-weight:750;border:1px solid rgba(59,130,246,.24);background:rgba(59,130,246,.06);border-radius:10px;padding:11px 12px}
 .member-project-submission-link:hover{background:rgba(59,130,246,.11)}
 .member-project-submission-empty{color:var(--muted);font-weight:500}
 .member-project-detail-empty{padding:16px;border:1px dashed var(--line);border-radius:11px;background:var(--card,#fff);color:var(--muted);font-size:12px}
 @media(max-width:700px){.member-project-allocation-grid,.member-project-history-grid,.member-project-delivery-grid{grid-template-columns:1fr}}
 @media(max-width:420px){.member-project-card-metrics{grid-template-columns:1fr}.member-project-history-card{grid-template-columns:1fr 1fr}}
 .member-project-detail-table{width:100%;border-collapse:collapse;font-size:12px}.member-project-detail-table th,.member-project-detail-table td{padding:9px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.member-project-detail-table th{color:var(--muted);background:var(--surface,#f8fafc);white-space:nowrap}
 @media(max-width:700px){.member-project-detail-backdrop{padding:8px}.member-project-detail-dialog{padding:14px;width:100%;max-height:94vh}.member-project-detail-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;
 document.head.appendChild(styles);

 const analyticsOverviewStyle=document.createElement('style');
 analyticsOverviewStyle.id='member-analytics-overview-premium-style';
 analyticsOverviewStyle.textContent=`
  .member-analytics-overview{padding:18px 20px 20px;margin:0 0 16px;border:1px solid #e3eaf3;border-radius:18px;background:linear-gradient(145deg,#fff 0%,#fbfdff 100%);box-shadow:0 10px 28px rgba(25,45,80,.055)}
  #member-project-details-panel .member-details-combined-overview{margin-bottom:16px}
  .member-analytics-overview-section{min-width:0}
  .member-analytics-overview-heading{display:flex;align-items:center;gap:11px;margin:0 0 13px}
  .member-analytics-overview-heading h3{margin:0;font-size:14px;font-weight:750;letter-spacing:-.01em;color:var(--text,#17243a)}
  .member-analytics-overview-heading p{margin:3px 0 0;font-size:11px;color:var(--muted,#748197)}
  .member-analytics-heading-mark{width:4px;height:30px;border-radius:8px;display:block;flex:none}
  .member-analytics-heading-mark.project-mark{background:linear-gradient(180deg,#3978f6,#7358df)}
  .member-analytics-heading-mark.finance-mark{background:linear-gradient(180deg,#0d9b78,#32b78b)}
  .member-analytics-overview-divider{height:1px;background:linear-gradient(90deg,transparent,#e3eaf3 8%,#e3eaf3 92%,transparent);margin:15px 0}
  /* Premium financial treatment */
  .member-analytics-overview-section:nth-of-type(2){position:relative;padding:15px 15px 14px;border:1px solid #dceee9;border-radius:15px;background:linear-gradient(125deg,#f2fbf8 0%,#f5f8ff 52%,#fbf7ff 100%)}
  .member-analytics-overview-section:nth-of-type(2) .member-analytics-overview-heading{margin-bottom:12px}
  .member-analytics-overview-section:nth-of-type(2) .member-analytics-overview-heading h3{background:linear-gradient(90deg,#087e68 0%,#2869b8 55%,#7252b9 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
  .member-analytics-overview-section:nth-of-type(2) .member-analytics-overview-heading p{color:#718496}
  .member-analytics-overview-section:nth-of-type(2) .finance-mark{height:34px;width:5px;background:linear-gradient(180deg,#08a783 0%,#2685d8 55%,#8760d5 100%);box-shadow:0 2px 9px rgba(24,143,150,.22)}
  .member-analytics-overview-section:nth-of-type(2) .member-payment-stat{border-color:#e1eaf0;background:linear-gradient(145deg,#fff 0%,#f8fcff 100%);box-shadow:0 4px 13px rgba(30,75,105,.055)}
  .member-analytics-overview-section:nth-of-type(2) .member-payment-stat:nth-child(1){background:linear-gradient(145deg,#fff 0%,#eff6ff 100%)}
  .member-analytics-overview-section:nth-of-type(2) .member-payment-stat:nth-child(2){background:linear-gradient(145deg,#fff 0%,#effaf5 100%)}
  .member-analytics-overview-section:nth-of-type(2) .member-payment-stat:nth-child(3){background:linear-gradient(145deg,#fff 0%,#fff8ed 100%)}
  .member-analytics-overview-section:nth-of-type(2) .member-payment-stat:nth-child(4){background:linear-gradient(145deg,#fff 0%,#f6f2ff 100%)}
  .member-analytics-overview-section:nth-of-type(2) .member-payment-stat strong{color:#172c43}
  .member-analytics-overview-section:nth-of-type(2) .member-payment-stat small{color:#6c8093}
  @media(max-width:600px){.member-analytics-overview-section:nth-of-type(2){padding:13px 9px;border-radius:13px}}
  .member-analytics-overview .member-project-summary-grid,.member-analytics-overview .member-payment-summary-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0}
  .member-analytics-overview .member-project-stat,.member-analytics-overview .member-payment-stat{position:relative;overflow:hidden;min-height:91px;padding:15px 16px 14px;border:1px solid #e7edf5;border-radius:13px;background:linear-gradient(150deg,#fff,#f8faff);box-shadow:0 3px 10px rgba(25,45,80,.035);transition:transform .18s ease,box-shadow .18s ease}
  .member-analytics-overview .member-project-stat:before,.member-analytics-overview .member-payment-stat:before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:#7b8ba5}
  .member-analytics-overview .member-project-stat:nth-child(1):before{background:#3978f6}
  .member-analytics-overview .member-project-stat:nth-child(2):before{background:#139b70}
  .member-analytics-overview .member-project-stat:nth-child(3):before{background:#e58a18}
  .member-analytics-overview .member-project-stat:nth-child(4):before{background:#d64555}
  .member-analytics-overview .member-payment-stat:nth-child(1):before{background:#3978f6}
  .member-analytics-overview .member-payment-stat:nth-child(2):before{background:#139b70}
  .member-analytics-overview .member-payment-stat:nth-child(3):before{background:#e58a18}
  .member-analytics-overview .member-payment-stat:nth-child(4):before{background:#7358df}
  .member-analytics-overview .member-project-stat:hover,.member-analytics-overview .member-payment-stat:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(25,45,80,.075)}
  .member-analytics-overview .member-project-stat small,.member-analytics-overview .member-payment-stat small{font-size:10px;font-weight:700;letter-spacing:.065em;color:#78869a}
  .member-analytics-overview .member-project-stat strong,.member-analytics-overview .member-payment-stat strong{font-size:23px;line-height:1.2;letter-spacing:-.035em;color:#17243a;margin-top:9px}
  @media(max-width:900px){.member-analytics-overview .member-project-summary-grid,.member-analytics-overview .member-payment-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:600px){
   .member-analytics-overview{padding:15px 12px;border-radius:15px}
   .member-analytics-overview-heading{margin-bottom:11px}
   .member-analytics-overview .member-project-summary-grid,.member-analytics-overview .member-payment-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
   .member-analytics-overview .member-project-stat,.member-analytics-overview .member-payment-stat{min-height:88px;padding:13px 10px;text-align:center}
   .member-analytics-overview .member-project-stat small,.member-analytics-overview .member-payment-stat small{font-size:9px;line-height:1.35}
   .member-analytics-overview .member-project-stat strong,.member-analytics-overview .member-payment-stat strong{font-size:19px;overflow-wrap:anywhere}
  }
 `;
 document.head.appendChild(analyticsOverviewStyle);

 const premiumStyle=document.createElement('style');premiumStyle.id='member-projects-premium-style';premiumStyle.textContent=`
/* TeamFlow Member Projects & Analytics — premium visual system */
#page-content:has(#member-project-details-panel) .member-project-controls{
 display:grid;grid-template-columns:minmax(260px,1fr) auto;align-items:end;gap:16px;
 padding:17px 18px;margin:0 0 16px;border:1px solid #e3eaf3;border-radius:16px;
 background:linear-gradient(120deg,#fff 0%,#f8faff 100%);
 box-shadow:0 8px 24px rgba(24,39,75,.055)
}
#page-content:has(#member-project-details-panel) .member-project-filter label{
 color:#68778d;font-size:10px;font-weight:800;letter-spacing:.075em;text-transform:uppercase
}
#page-content:has(#member-project-details-panel) #member-project-filter{
 min-height:42px;padding:0 13px;border:1px solid #dce5f0!important;border-radius:10px!important;
 background:#fff!important;color:#26364d;font-size:12px;font-weight:600;
 box-shadow:0 1px 2px rgba(15,23,42,.025)
}
#page-content:has(#member-project-details-panel) #member-project-filter:focus{
 outline:none;border-color:#7da5f8!important;box-shadow:0 0 0 3px rgba(59,130,246,.12)!important
}
#page-content:has(#member-project-details-panel) .member-project-tabs{
 padding:4px;border:1px solid #e6ecf4;border-radius:11px;background:#f1f5fa;gap:4px
}
#page-content:has(#member-project-details-panel) .member-project-tabs .btn{
 min-height:36px;padding:0 14px;border:0;border-radius:8px;font-size:11px;font-weight:750;
 transition:all .18s ease
}
#page-content:has(#member-project-details-panel) .member-project-tabs .btn.active{
 color:#fff;background:linear-gradient(135deg,#477df1,#285ed5);
 box-shadow:0 4px 10px rgba(37,99,235,.2)
}
#page-content:has(#member-project-details-panel) .member-project-tabs .btn:not(.active){
 color:#64748b;background:transparent
}
#page-content:has(#member-project-details-panel) .member-project-tabs .btn:not(.active):hover{background:#fff;color:#334155}
#page-content:has(#member-project-details-panel) .member-project-summary-grid{
 gap:14px;margin-bottom:17px
}
#page-content:has(#member-project-details-panel) .member-project-stat{
 position:relative;isolation:isolate;overflow:hidden;min-height:100px;padding:18px 20px 16px;
 border:1px solid #e3eaf3;border-radius:15px;
 background:linear-gradient(145deg,#fff 0%,#f9fbff 100%);
 box-shadow:0 7px 20px rgba(24,39,75,.05);
 transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease
}
#page-content:has(#member-project-details-panel) .member-project-stat:before{
 content:"";position:absolute;z-index:-1;right:-25px;top:-40px;width:112px;height:112px;
 border-radius:50%;background:radial-gradient(circle,rgba(59,130,246,.11),transparent 70%)
}
#page-content:has(#member-project-details-panel) .member-project-stat:after{
 content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#64748b
}
#page-content:has(#member-project-details-panel) .member-project-stat:nth-child(1):after{background:linear-gradient(180deg,#3b82f6,#1d4ed8)}
#page-content:has(#member-project-details-panel) .member-project-stat:nth-child(2):after{background:linear-gradient(180deg,#10b981,#047857)}
#page-content:has(#member-project-details-panel) .member-project-stat:nth-child(3):after{background:linear-gradient(180deg,#f59e0b,#ea580c)}
#page-content:has(#member-project-details-panel) .member-project-stat:nth-child(4):after{background:linear-gradient(180deg,#ef4444,#b91c1c)}
#page-content:has(#member-project-details-panel) .member-project-stat:hover{
 transform:translateY(-2px);border-color:#cbd8ea;box-shadow:0 13px 27px rgba(24,39,75,.085)
}
#page-content:has(#member-project-details-panel) .member-project-stat small{
 color:#78869a;font-size:9px;font-weight:850;letter-spacing:.085em
}
#page-content:has(#member-project-details-panel) .member-project-stat strong{
 color:#17243b;font-size:27px;font-weight:850;letter-spacing:-.045em;margin-top:9px;line-height:1.1
}
#page-content:has(#member-project-details-panel) #member-project-details-panel>.card,
#page-content:has(#member-project-analytics-panel) #member-project-analytics-panel>.card{
 overflow:hidden;border:1px solid #e3eaf3;border-radius:17px;
 background:linear-gradient(180deg,#fff 0%,#fcfdff 100%);
 box-shadow:0 10px 28px rgba(24,39,75,.055);padding:17px
}
#page-content:has(#member-project-details-panel) .member-project-toolbar{
 padding:10px 11px;margin:0 0 14px;border:1px solid #e8edf5;border-radius:12px;background:#f8faff
}
#page-content:has(#member-project-details-panel) .member-project-toolbar .search,
#page-content:has(#member-project-details-panel) .member-project-toolbar .input,
#page-content:has(#member-project-details-panel) .member-project-rows select{
 min-height:38px;border:1px solid #dce4ef!important;border-radius:9px!important;background:#fff!important;
 box-shadow:0 1px 2px rgba(15,23,42,.025);font-size:11px
}
#page-content:has(#member-project-details-panel) .member-project-toolbar .search:focus{
 outline:none;border-color:#7da5f8!important;box-shadow:0 0 0 3px rgba(59,130,246,.12)!important
}
#page-content:has(#member-project-details-panel) .member-project-toolbar .btn{
 min-height:38px;padding:0 14px;border-radius:9px;font-size:10px;font-weight:750;
 transition:transform .15s ease,box-shadow .15s ease
}
#page-content:has(#member-project-details-panel) .member-project-toolbar .btn:hover{
 transform:translateY(-1px);box-shadow:0 5px 12px rgba(37,99,235,.1)
}
#page-content:has(#member-project-details-panel) .member-project-category{
 margin:15px 0 21px;padding:13px;border:1px solid #e9eef5;border-radius:13px;background:#fff
}
#page-content:has(#member-project-details-panel) .member-project-category h3{
 margin:0 0 12px;padding-bottom:11px;border-bottom:1px solid #edf1f6;
 color:#1d2b42;font-size:13px;font-weight:850;letter-spacing:-.015em
}
#page-content:has(#member-project-details-panel) .member-project-category h3 .pill{
 min-width:23px;height:23px;display:inline-grid;place-items:center;padding:0 7px;
 border:1px solid #e4eaf3;border-radius:999px;background:#f7f9fc;font-size:10px;font-weight:800
}
#page-content:has(#member-project-details-panel) .member-project-category .table-wrap{
 overflow-x:auto;border:1px solid #edf1f6;border-radius:10px
}
#page-content:has(#member-project-details-panel) .member-project-category table{
 width:100%;min-width:1080px;border-collapse:separate;border-spacing:0
}
#page-content:has(#member-project-details-panel) .member-project-category table thead th{
 position:sticky;top:0;z-index:1;padding:12px 11px;background:#f7f9fc;color:#7b8798;
 border-bottom:1px solid #e7edf5;font-size:9px;font-weight:850;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap
}
#page-content:has(#member-project-details-panel) .member-project-category table tbody td{
 padding:14px 11px;border-bottom:1px solid #edf1f6;background:#fff;color:#465368;font-size:11px;vertical-align:middle
}
#page-content:has(#member-project-details-panel) .member-project-category table tbody tr:last-child td{border-bottom:0}
#page-content:has(#member-project-details-panel) .member-project-category table tbody tr:hover td{background:#f8fbff}
#page-content:has(#member-project-details-panel) .member-project-name-scroll{
 padding:0 0 6px;scrollbar-color:#aab8ca #edf1f6;scrollbar-width:thin
}
#page-content:has(#member-project-details-panel) .member-project-name-scroll::-webkit-scrollbar{height:7px}
#page-content:has(#member-project-details-panel) .member-project-name-scroll::-webkit-scrollbar-track{background:#edf1f6;border-radius:8px}
#page-content:has(#member-project-details-panel) .member-project-name-scroll::-webkit-scrollbar-thumb{background:#aab8ca;border-radius:8px}
#page-content:has(#member-project-details-panel) .member-project-view-btn{
 min-width:66px;min-height:34px;border:1px solid #e1e8f2;border-radius:9px;background:#f4f7fb;
 color:#3b5f9b;font-size:10px;font-weight:800;transition:all .15s ease
}
#page-content:has(#member-project-details-panel) .member-project-view-btn:hover{
 border-color:#bcd0f5;background:#edf4ff;color:#2459bd;box-shadow:0 4px 10px rgba(37,99,235,.1)
}
#page-content:has(#member-project-details-panel) .member-project-pagination{
 margin-top:4px;padding-top:14px;border-top:1px solid #edf1f6
}
#page-content:has(#member-project-details-panel) .member-project-pagination .btn{
 min-width:75px;min-height:36px;border-radius:9px;font-size:10px;font-weight:750
}
#page-content:has(#member-project-analytics-panel) .member-project-analytics-grid{gap:15px}
#page-content:has(#member-project-analytics-panel) .member-project-analytics-grid>.card,
#page-content:has(#member-project-analytics-panel) #member-project-performance{
 border:1px solid #e3eaf3;border-radius:15px;background:linear-gradient(180deg,#fff,#fbfdff);
 box-shadow:0 8px 22px rgba(24,39,75,.05);padding:16px
}
#page-content:has(#member-project-analytics-panel) .card-head{
 padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid #edf1f6
}
#page-content:has(#member-project-analytics-panel) .card-head h3{
 color:#1d2b42;font-size:13px;font-weight:850
}
#page-content:has(#member-project-analytics-panel) .member-payment-summary-grid{gap:13px}
#page-content:has(#member-project-analytics-panel) .member-payment-stat{
 border:1px solid #e3eaf3;border-radius:14px;background:linear-gradient(145deg,#fff,#f8faff);
 box-shadow:0 7px 18px rgba(24,39,75,.045);padding:17px
}
#page-content:has(#member-project-analytics-panel) .member-payment-stat small{
 color:#78869a;font-size:9px;font-weight:850;letter-spacing:.075em
}
#page-content:has(#member-project-analytics-panel) .member-payment-stat strong{
 color:#17243b;font-size:23px;font-weight:850;letter-spacing:-.035em
}
#page-content:has(#member-project-analytics-panel) .member-payment-register-table,
#page-content:has(#member-project-analytics-panel) .member-payment-history-table{
 border-collapse:separate;border-spacing:0
}
#page-content:has(#member-project-analytics-panel) .member-payment-register-table th,
#page-content:has(#member-project-analytics-panel) .member-payment-history-table th{
 background:#f7f9fc;color:#7b8798;font-size:9px;font-weight:850;letter-spacing:.07em;text-transform:uppercase
}
#page-content:has(#member-project-analytics-panel) .member-payment-register-table td,
#page-content:has(#member-project-analytics-panel) .member-payment-history-table td{
 color:#465368;font-size:11px
}
@media(max-width:850px){
 #page-content:has(#member-project-details-panel) .member-project-controls{grid-template-columns:1fr}
 #page-content:has(#member-project-details-panel) .member-project-tabs{width:max-content;max-width:100%}
}
@media(max-width:560px){
 #page-content:has(#member-project-details-panel) .member-project-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 #page-content:has(#member-project-details-panel) .member-project-stat{min-height:86px;padding:14px}
 #page-content:has(#member-project-details-panel) .member-project-stat strong{font-size:23px}
 #page-content:has(#member-project-details-panel) .member-project-category{padding:9px}
}

/* Mobile: center dashboard summary-card content consistently across the workspace */
@media (max-width:700px){
  .content .grid.kpis > .card,
  .content .card:has(> .kpi-label),
  .content .member-project-stat,
  .content .member-payment-stat,
  .content .member-project-analytics-grid > .card,
  .content .member-project-summary-grid > .member-project-stat{
    text-align:center!important;
  }
  .content .grid.kpis > .card .kpi-label,
  .content .grid.kpis > .card .kpi-value,
  .content .grid.kpis > .card .kpi-foot,
  .content .card:has(> .kpi-label) .kpi-label,
  .content .card:has(> .kpi-label) .kpi-value,
  .content .card:has(> .kpi-label) .kpi-foot,
  .content .member-project-stat small,
  .content .member-project-stat strong,
  .content .member-payment-stat small,
  .content .member-payment-stat strong{
    display:block;
    width:100%;
    text-align:center!important;
  }
  .content .member-project-stat,
  .content .member-payment-stat,
  .content .grid.kpis > .card{
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
  }
  .content .member-project-analytics-grid > .card > .card-head,
  .content .member-project-analytics-grid > .card .card-head{
    justify-content:center;
    text-align:center;
  }
  .content .member-project-analytics-grid > .card .card-head h3{
    width:100%;
    text-align:center;
  }
}

`;
document.head.appendChild(premiumStyle);
 let selectedFilter='__all__',activeTab='details',searchTerm='',pageSize=10,currentPage=1;
 const categories=[['ongoing','Ongoing Projects','blue'],['completed','Completed Projects','green'],['delivery','Delivery Projects','amber'],['cancelled','Cancelled Projects','red']];
 const paymentStatusForMemberProject=r=>{
  if(['cancelled','canceled'].includes(String(r.project_status||'').trim().toLowerCase()))return 'Cancelled';
  const allocations=paymentRows.filter(p=>String(p.member_id)===String(r.member_id)&&(
   String(p.project_id)===String(r.project_id)||String(p.project_code)===String(r.project_code)
  ));
  if(!allocations.length)return 'Not Assigned';
  const assigned=allocations.reduce((sum,p)=>sum+Number(p.assigned||0),0);
  const paid=allocations.reduce((sum,p)=>sum+Number(p.paid||0),0);
  const due=Math.max(0,Number((assigned-paid).toFixed(2)));
  return assigned<=0.005?'Not Assigned':due<=0.005?'Paid':paid>0.005?'Partially Paid':'Unpaid';
 };
 const currentRows=()=>{
  let base=selectedFilter==='__all__'?rows.slice():selectedFilter==='__owner__'?ownerRows.slice():rows.filter(r=>r.member_id===selectedFilter);
  if(searchTerm){const q=searchTerm.toLowerCase();base=base.filter(r=>`${r.member_name} ${r.member_id} ${r.project_name} ${r.project_code} ${r.project_status} ${r.delivery_status} ${paymentStatusForMemberProject(r)} ${r.category}`.toLowerCase().includes(q));}
  return base;
 };
 const statCard=(label,value)=>`<div class="member-project-stat"><small>${label}</small><strong>${value}</strong></div>`;
 const categoryLabel=k=>categories.find(c=>c[0]===k)?.[1]||k;
 const renderSummary=()=>{
  const base=currentRows();
  $('#member-project-summary').innerHTML=categories.map(([key,label])=>statCard(label,base.filter(r=>r.category===key).length)).join('');
 };
 const renderTables=()=>{
  const base=currentRows(),pages=Math.max(1,Math.ceil(base.length/pageSize));currentPage=Math.min(Math.max(1,currentPage),pages);
  const visible=base.slice((currentPage-1)*pageSize,currentPage*pageSize);
  $('#member-project-category-tables').innerHTML=categories.map(([key,label,color])=>{
   const items=visible.filter(r=>r.category===key);
   if(!items.length)return '';
   return `<div class="member-project-category"><h3>${label} <span class="pill ${color}">${items.length}</span></h3><div class="table-wrap"><table><thead><tr><th>Member</th><th>Project</th><th>Project Code</th><th>Project Status</th><th>Delivery Status</th><th>Payment Status</th><th>Assigned Date</th><th>Deadline</th><th>Latest Submission</th><th>Action</th></tr></thead><tbody>${items.map(r=>`<tr><td>${esc(r.member_name)}<small class="muted" style="display:block">${esc(r.member_id)}</small></td><td class="member-project-name-cell"><div class="member-project-name-scroll" title="${esc(r.project_name)}"><strong>${esc(r.project_name)}</strong></div></td><td>${esc(r.project_code)}</td><td>${status(r.project_status)}</td><td>${status(r.delivery_status)}</td><td>${status(paymentStatusForMemberProject(r))}</td><td>${esc(r.assigned_date?formatDateDisplay(r.assigned_date):'—')}</td><td>${esc(r.deadline?formatDateDisplay(r.deadline):'—')}</td><td>${esc(r.latest_submission?formatDateTimeDisplay(r.latest_submission):'—')}</td><td><button class="btn ghost member-project-view-btn" type="button" data-member-project-view="${esc(r.member_id)}" data-project-id="${esc(r.project_id)}">View</button></td></tr>`).join('')}</tbody></table></div></div>`;
  }).join('')||'<div class="empty">No projects found for this filter.</div>';
  $('#member-project-page-info').textContent=`Showing ${base.length?(currentPage-1)*pageSize+1:0}–${Math.min(currentPage*pageSize,base.length)} of ${base.length} projects · Page ${currentPage} of ${pages}`;
  $('#member-project-prev').disabled=currentPage<=1;$('#member-project-next').disabled=currentPage>=pages;
 };
 const renderAnalytics=()=>{
  const base=currentRows(),counts=Object.fromEntries(categories.map(([key])=>[key,base.filter(r=>r.category===key).length]));
  $('#member-project-analytics-summary').innerHTML=categories.map(([key,label])=>statCard(label,counts[key])).join('');
  const total=base.length||0,colors={ongoing:'#3b82f6',completed:'#16a34a',delivery:'#d97706',cancelled:'#dc2626'};
  let cursor=0;const stops=categories.map(([key])=>{const start=cursor;cursor+=total?counts[key]/total*100:0;return `${colors[key]} ${start}% ${cursor}%`;}).join(',');
  $('#member-project-donut').innerHTML=total?`<div class="member-project-donut-wrap"><div class="member-project-donut" style="background:conic-gradient(${stops})"><div class="member-project-donut-center">${total}<small style="font-size:10px;font-weight:400">Projects</small></div></div><div class="member-project-legend">${categories.map(([key,label])=>`<span><i style="background:${colors[key]}"></i>${label}: <b>${counts[key]}</b></span>`).join('')}</div></div>`:'<div class="empty">No project data for chart.</div>';
  const months=[];const now=new Date();for(let n=5;n>=0;n--){const d=new Date(now.getFullYear(),now.getMonth()-n,1);months.push({key:`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`,label:d.toLocaleString('en',{month:'short'}),count:0});}
  base.forEach(r=>{const date=r.latest_submission||r.assigned_date||r.created_at;const key=String(date||'').slice(0,7);const month=months.find(m=>m.key===key);if(month)month.count++;});
  const max=Math.max(1,...months.map(m=>m.count));
  $('#member-project-monthly').innerHTML=`<div class="member-project-bars">${months.map(m=>`<div class="member-project-bar-row"><span>${m.label}</span><div class="member-project-bar-track"><div class="member-project-bar-fill" style="width:${m.count/max*100}%"></div></div><b>${m.count}</b></div>`).join('')}</div>`;
  const memberStats=new Map();base.forEach(r=>{if(!memberStats.has(r.member_id))memberStats.set(r.member_id,{name:r.member_name,id:r.member_id,ongoing:0,completed:0,delivery:0,cancelled:0});memberStats.get(r.member_id)[r.category]++;});
  const stats=[...memberStats.values()].sort((a,b)=>(b.completed-a.completed)||(b.delivery-a.delivery)||a.name.localeCompare(b.name));
  $('#member-project-performance').innerHTML=stats.length?`<div class="table-wrap"><table class="member-project-performance"><thead><tr><th>Member</th><th>Ongoing</th><th>Completed</th><th>Delivery</th><th>Cancelled</th><th>Total</th></tr></thead><tbody>${stats.map(m=>`<tr><td>${esc(m.name)}<small class="muted" style="display:block">${esc(m.id)}</small></td><td>${m.ongoing}</td><td>${m.completed}</td><td>${m.delivery}</td><td>${m.cancelled}</td><td><b>${m.ongoing+m.completed+m.delivery+m.cancelled}</b></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No member project records found.</div>';
 };
 const selectedPaymentRows=()=>{
  const activeRows=paymentRows.filter(r=>!['cancelled','canceled'].includes(String(r.project_status||'').trim().toLowerCase()));
  if(selectedFilter==='__all__')return activeRows;
  if(selectedFilter==='__owner__')return activeRows.filter(r=>String(r.project_owner_id||'')===ownerId);
  return activeRows.filter(r=>String(r.member_id)===selectedFilter);
 };
 const money=n=>`BDT ${new Intl.NumberFormat('en-BD',{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n||0))}`;
 const parsePaymentBreakdown=row=>{
  let raw=row?.object_payment_breakdown||{};
  if(typeof raw==='string'){try{raw=JSON.parse(raw);}catch{raw={};}}
  return raw&&typeof raw==='object'?raw:{};
 };
 const paymentBreakdownCards=row=>{
  const raw=parsePaymentBreakdown(row);
  const cards=[];
  ['i','ii','iii','iv','v'].forEach(t=>{
   const v=raw?.[`type_${t}`]||raw?.[t]||{};
   const count=Number(v.count??v.number_of_objects??raw?.[`type_${t}_count`]??row?.[`type_${t}_count`]??0);
   const rate=Number(v.rate_bdt??v.rate??raw?.[`type_${t}_rate_bdt`]??row?.[`type_${t}_rate_bdt`]??0);
   const total=Number(v.total_bdt??v.total??raw?.[`type_${t}_total_bdt`]??row?.[`type_${t}_total_bdt`]??count*rate);
   cards.push(`<div class="member-project-component-card"><small>Payment Type ${t.toUpperCase()}</small><strong>${money(total)}</strong><span>${count} objects × ${money(rate)} / object</span></div>`);
  });
  const fixed=Number(raw.fixed_payment_bdt??raw.fixed_payment??row?.fixed_payment_bdt??row?.fixed_payment??0);
  const bonus=Number(raw.bonus_payment_bdt??raw.bonus_payment??row?.bonus_payment_bdt??row?.bonus_payment??0);
  cards.push(`<div class="member-project-component-card"><small>Fixed Price Payment</small><strong>${money(fixed)}</strong><span>Fixed project payment</span></div>`);
  cards.push(`<div class="member-project-component-card"><small>Bonus Payment</small><strong>${money(bonus)}</strong><span>Additional bonus</span></div>`);
  return `<div class="member-project-component-grid">${cards.join('')}</div>`;
 };
 const paymentBreakdown=row=>{
  const raw=parsePaymentBreakdown(row);
  const labels=[];
  ['i','ii','iii','iv','v'].forEach(t=>{
   const v=raw?.[`type_${t}`]||raw?.[t]||{};
   const count=Number(v.count??v.number_of_objects??raw?.[`type_${t}_count`]??0),rate=Number(v.rate_bdt??v.rate??raw?.[`type_${t}_rate_bdt`]??0),total=Number(v.total_bdt??v.total??raw?.[`type_${t}_total_bdt`]??count*rate);
   if(count||rate||total)labels.push(`Type ${t.toUpperCase()}: ${count} × ${money(rate)} = ${money(total)}`);
  });
  const fixed=Number(raw.fixed_payment_bdt??raw.fixed_payment??0),bonus=Number(raw.bonus_payment_bdt??raw.bonus_payment??0);
  if(fixed)labels.push(`Fixed Price: ${money(fixed)}`);
  if(bonus)labels.push(`Bonus: ${money(bonus)}`);
  return labels.length?labels.join('<br>'):'—';
 };
 const paymentRows=workerPayments.map(w=>{
  const project=projectByRef.get(String(w.project_id||'')),member=memberById.get(String(w.member_id||''));
  const assigned=Number(w.assigned_amount||0),paid=Number(w.paid_amount||0),due=Math.max(0,Number((assigned-paid).toFixed(2)));
  const transactions=transactionsByAllocation.get(String(w.id||''))||[];
  const activeTransactions=transactions.filter(t=>!t.is_cancelled);
  const activeTxTotal=activeTransactions.reduce((sum,t)=>sum+Number(t.amount||0),0);
  const appliedCreditTransactions=creditTransactionsByAllocation.get(String(w.id||''))||[];
  const creditAppliedTotal=appliedCreditTransactions.reduce((sum,t)=>sum+Number(t.amount||0),0);
  const legacyPaid=Math.max(0,Number((paid-activeTxTotal-creditAppliedTotal).toFixed(2)));
  return {id:w.id,project_id:w.project_id,project_name:project?.project_name||'Unknown project',project_code:project?.project_code||project?.project_id||'—',project_status:project?.status||'—',project_owner_id:String(project?.owner_member_id||''),member_id:String(w.member_id||''),member_name:member?.full_name||w.member_id||'Unknown member',distribution_mode:w.distribution_mode||'—',object_payment_breakdown:w.object_payment_breakdown,assigned,paid,due,payment_status:assigned<=0.005?'Not Assigned':due<=0.005?'Paid':paid>0.005?'Partially Paid':'Unpaid',transactions,activeTransactions,appliedCreditTransactions,creditAppliedTotal,legacyPaid};
 });
 const renderPaymentAnalytics=()=>{
  const base=selectedPaymentRows();
  const assigned=base.reduce((sum,r)=>sum+r.assigned,0),paid=base.reduce((sum,r)=>sum+r.paid,0),due=base.reduce((sum,r)=>sum+r.due,0);
  const activeTx=base.flatMap(r=>r.activeTransactions.map(t=>({...t,project_name:r.project_name,project_code:r.project_code,member_name:r.member_name,member_id:r.member_id})));
  const financialSummaryMarkup=[
   ['TOTAL ASSIGNED',money(assigned)],['TOTAL PAID',money(paid)],['OUTSTANDING DUE',money(due)],['PAYMENT TRANSACTIONS',activeTx.length+base.reduce((n,r)=>n+r.appliedCreditTransactions.length,0)+base.filter(r=>r.legacyPaid>0.005).length]
  ].map(([label,value])=>`<div class="member-payment-stat"><small>${label}</small><strong>${value}</strong></div>`).join('');
  $('#member-payment-summary').innerHTML=financialSummaryMarkup;
  $('#member-payment-summary-details').innerHTML=financialSummaryMarkup;
  const q=String($('#member-payment-search')?.value||'').trim().toLowerCase();
  const visible=base.filter(r=>!q||`${r.project_name} ${r.project_code} ${r.member_name} ${r.member_id} ${r.payment_status} ${r.distribution_mode}`.toLowerCase().includes(q));
  $('#member-payment-record-count').textContent=`${visible.length} records`;
  $('#member-payment-register').innerHTML=visible.length?`<div class="table-wrap"><table class="member-payment-register-table"><thead><tr><th>Project</th><th>Member</th><th>Distribution</th><th>Object Payment Details</th><th>Assigned (BDT)</th><th>Paid (BDT)</th><th>Due (BDT)</th><th>Status</th></tr></thead><tbody>${visible.map(r=>`<tr><td><strong>${esc(r.project_name)}</strong><small class="muted" style="display:block">${esc(r.project_code)}</small></td><td>${esc(r.member_name)}<small class="muted" style="display:block">${esc(r.member_id)}</small></td><td>${esc(r.distribution_mode)}</td><td class="member-payment-breakdown">${paymentBreakdown(r)}</td><td class="member-payment-amount">${money(r.assigned)}</td><td class="member-payment-amount">${money(r.paid)}</td><td class="member-payment-amount">${money(r.due)}</td><td class="member-payment-status">${status(r.payment_status)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No payment allocations found for this member/filter.</div>';
  const months=[];const now=new Date();for(let n=5;n>=0;n--){const d=new Date(now.getFullYear(),now.getMonth()-n,1);months.push({key:`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`,label:d.toLocaleString('en',{month:'short'}),amount:0});}
  activeTx.forEach(tx=>{const key=String(tx.payment_date||'').slice(0,7),month=months.find(m=>m.key===key);if(month)month.amount+=Number(tx.amount||0);});
  const max=Math.max(1,...months.map(m=>m.amount));
  $('#member-payment-monthly').innerHTML=`<div class="member-payment-monthly">${months.map(m=>`<div class="member-payment-month-row"><span>${m.label}</span><div class="member-payment-month-track"><div class="member-payment-month-fill" style="width:${m.amount/max*100}%"></div></div><b>${money(m.amount)}</b></div>`).join('')}</div>`;
  const history=base.flatMap(r=>{
   const txs=r.transactions.map(t=>({...t,project_name:r.project_name,project_code:r.project_code,member_name:r.member_name,member_id:r.member_id}));
   r.appliedCreditTransactions.forEach(ct=>txs.push({payment_date:ct.created_at,payment_gateway:'Cancelled Project Credit',transaction_id:ct.credit_transaction_id,amount:ct.amount,notes:ct.notes||`Credit transferred from ${ct.source_project_id} to ${ct.target_project_id}.`,is_cancelled:false,credit:true,project_name:r.project_name,project_code:r.project_code,member_name:r.member_name,member_id:r.member_id}));
   if(r.legacyPaid>0.005)txs.push({payment_date:null,payment_gateway:'Legacy Balance',transaction_id:'—',amount:r.legacyPaid,notes:'Previously recorded paid amount; no individual transaction detail was stored.',is_cancelled:false,legacy:true,project_name:r.project_name,project_code:r.project_code,member_name:r.member_name,member_id:r.member_id});
   return txs;
  }).sort((a,b)=>String(b.payment_date||b.created_at||'').localeCompare(String(a.payment_date||a.created_at||'')));
  $('#member-payment-history-count').textContent=`${history.length} entries`;
  $('#member-payment-history').innerHTML=history.length?`<div class="table-wrap"><table class="member-payment-history-table"><thead><tr><th>Date</th><th>Project</th><th>Member</th><th>Amount (BDT)</th><th>Gateway</th><th>Transaction ID</th><th>Notes</th><th>Status</th></tr></thead><tbody>${history.map(t=>`<tr style="${t.is_cancelled?'opacity:.65;text-decoration:line-through':''}"><td>${t.payment_date?esc(formatDateDisplay(t.payment_date)):'Date unavailable'}</td><td>${esc(t.project_name)}<small class="muted" style="display:block">${esc(t.project_code)}</small></td><td>${esc(t.member_name)}<small class="muted" style="display:block">${esc(t.member_id)}</small></td><td class="member-payment-amount">${money(t.amount)}</td><td>${esc(t.payment_gateway||'—')}</td><td>${esc(t.transaction_id||'—')}</td><td>${esc(t.notes||t.cancellation_reason||'—')}</td><td>${status(t.is_cancelled?'Cancelled':t.credit?'Credit Applied':t.legacy?'Legacy':'Paid')}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No payment transactions have been recorded for this filter.</div>';
 };
 const showMemberProjectDetails=async(memberId,projectId)=>{
  const row=rows.find(r=>String(r.member_id)===String(memberId)&&String(r.project_id)===String(projectId));
  if(!row)return;
  const allocations=paymentRows.filter(p=>String(p.member_id)===String(memberId)&&(
   String(p.project_id)===String(projectId)||String(p.project_code)===String(row.project_code)
  ));
  const assigned=allocations.reduce((n,p)=>n+p.assigned,0);
  const paid=allocations.reduce((n,p)=>n+p.paid,0);
  const due=allocations.reduce((n,p)=>n+p.due,0);
  const paymentStatus=['cancelled','canceled'].includes(String(row.project_status||'').toLowerCase())?'Cancelled':!allocations.length||assigned<=0.005?'Not Assigned':due<=0.005?'Paid':paid>0.005?'Partially Paid':'Unpaid';
  const txs=allocations.flatMap(p=>p.transactions.map(t=>({...t,allocation:p})))
   .sort((a,b)=>String(b.payment_date||b.created_at||'').localeCompare(String(a.payment_date||a.created_at||'')));
  const allocationHtml=allocations.length?`<div class="member-project-allocation-grid">${allocations.map((p,i)=>`<article class="member-project-allocation-card">
   <div class="member-project-card-heading"><span>Payment Allocation ${i+1}</span>${status(p.payment_status)}</div>
   <div class="member-project-allocation-breakdown"><b>Distribution:</b> ${esc(p.distribution_mode||'—')}</div>
   <div class="member-project-component-section"><h4>Payment Components</h4>${paymentBreakdownCards(p)}</div>
   
  </article>`).join('')}</div>`:'<div class="member-project-detail-empty">No payment allocation has been assigned to this member for this project.</div>';
  const historyHtml=txs.length?`<div class="member-project-history-grid">${txs.map(t=>`<article class="member-project-history-card">
   <div><small>Payment Date</small><strong>${t.payment_date?esc(formatDateDisplay(t.payment_date)):'—'}</strong></div>
   <div><small>Amount</small><strong class="member-project-history-amount">${money(t.amount)}</strong></div>
   <div><small>Payment Gateway</small><strong>${esc(t.payment_gateway||'—')}</strong></div>
   <div><small>Transaction ID</small><strong>${esc(t.transaction_id||'—')}</strong></div>
   <div><small>Notes</small><strong>${esc(t.notes||t.cancellation_reason||'—')}</strong></div>
   <div><small>Status</small>${status(t.is_cancelled?'Cancelled':'Paid')}</div>
  </article>`).join('')}</div>`:'<div class="member-project-detail-empty">No payment transactions recorded for this project and member.</div>';
  const submissionItems=[];
  let submissionHref='';
  try{const parsed=new URL(String(row.submission_link||''),location.origin);if(['http:','https:'].includes(parsed.protocol))submissionHref=parsed.href;}catch{}
  if(submissionHref)submissionItems.push(`<a class="member-project-submission-link" href="${esc(submissionHref)}" target="_blank" rel="noopener noreferrer"><span>Open latest submission</span><span>Open ↗</span></a>`);
  if(row.submission_file_path){
   try{
    const signedResult=await supabase.storage.from('team-deliveries').createSignedUrl(row.submission_file_path,3600);
    if(!signedResult.error&&signedResult.data?.signedUrl)submissionItems.push(`<a class="member-project-submission-link" href="${esc(signedResult.data.signedUrl)}" target="_blank" rel="noopener noreferrer"><span>${esc(row.submission_file_name||'Uploaded delivery file')}</span><span>Download ↗</span></a>`);
   }catch(error){console.warn('Could not create a delivery file link:',error);}
  }
  const submission=submissionItems.length?submissionItems.join(''):'<span class="member-project-submission-empty">No submission link or uploaded file is attached.</span>';
  document.getElementById('member-project-detail-backdrop')?.remove();
  const backdrop=document.createElement('div');
  backdrop.className='member-project-detail-backdrop';
  backdrop.id='member-project-detail-backdrop';
  backdrop.innerHTML=`<div class="member-project-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="member-project-detail-title">
   <div class="member-project-detail-head"><div><h2 id="member-project-detail-title">${esc(row.project_name)}</h2><p>${esc(row.member_name)} · ${esc(row.member_id)} · ${esc(row.project_code)}</p></div><button type="button" class="btn ghost" data-close-member-project-detail>Close</button></div>
   <div class="member-project-detail-grid">
    <div class="member-project-detail-stat"><small>Project Status</small><strong>${esc(row.project_status)}</strong></div>
    <div class="member-project-detail-stat"><small>Delivery Status</small><strong>${esc(row.delivery_status)}</strong></div>
    <div class="member-project-detail-stat"><small>Assigned Date</small><strong>${esc(row.assigned_date?formatDateDisplay(row.assigned_date):'—')}</strong></div>
    <div class="member-project-detail-stat"><small>Deadline</small><strong>${esc(row.deadline?formatDateDisplay(row.deadline):'—')}</strong></div>
   </div>
   <div class="member-project-detail-section member-project-payment-summary"><h3>Payment Summary</h3><div class="member-project-detail-grid member-project-payment-summary-grid">
    <div class="member-project-detail-stat"><small>Assigned (BDT)</small><strong>${money(assigned)}</strong></div>
    <div class="member-project-detail-stat"><small>Paid (BDT)</small><strong>${money(paid)}</strong></div>
    <div class="member-project-detail-stat"><small>Due (BDT)</small><strong>${money(due)}</strong></div>
    <div class="member-project-detail-stat"><small>Payment Status</small><strong>${status(paymentStatus)}</strong></div>
   </div></div>
   <div class="member-project-detail-section"><h3>Payment Allocation Details</h3>${allocationHtml}</div>
   <div class="member-project-detail-section"><h3>Payment History</h3>${historyHtml}</div>
   <div class="member-project-detail-section"><h3>Delivery Details</h3><div class="member-project-delivery-grid">
    <div class="member-project-delivery-item"><small>Latest Submission</small><strong>${esc(row.latest_submission?formatDateTimeDisplay(row.latest_submission):'—')}</strong></div>
    <div class="member-project-delivery-item"><small>Submission Link</small>${submission}</div>
   </div></div>
  </div>`;
  backdrop.addEventListener('click',e=>{if(e.target===backdrop||e.target.closest('[data-close-member-project-detail]'))backdrop.remove();});
  document.addEventListener('keydown',function closeOnEscape(e){if(e.key==='Escape'){backdrop.remove();document.removeEventListener('keydown',closeOnEscape);}});
  document.body.appendChild(backdrop);
 };
 $('#member-project-category-tables').addEventListener('click',e=>{
  const button=e.target.closest('[data-member-project-view]');
  if(button)showMemberProjectDetails(button.dataset.memberProjectView,button.dataset.projectId);
 });
 const refresh=()=>{renderSummary();renderTables();renderAnalytics();renderPaymentAnalytics();};
 $('#member-project-filter').value='__all__';
 $('#member-project-filter').onchange=e=>{selectedFilter=e.target.value;currentPage=1;refresh();};
 $('#member-project-search').oninput=e=>{searchTerm=e.target.value.trim();currentPage=1;refresh();};
 $('#member-payment-search').oninput=()=>renderPaymentAnalytics();
 const paymentExportRows=()=>selectedPaymentRows().map(r=>({
  'Project Name':r.project_name,'Project Code':r.project_code,'Member Name':r.member_name,'Member ID':r.member_id,
  'Distribution Mode':r.distribution_mode,'Assigned Amount (BDT)':r.assigned,'Paid Amount (BDT)':r.paid,'Due Amount (BDT)':r.due,'Payment Status':r.payment_status,
  'Object Payment Details':String(r.object_payment_breakdown?JSON.stringify(r.object_payment_breakdown):'')
 }));
 $('#member-payment-export-excel').onclick=()=>{
  const data=paymentExportRows();if(!data.length){alert('No payment details to export.');return;}
  const keys=Object.keys(data[0]),csv=[keys,...data.map(row=>keys.map(k=>row[k]??''))].map(line=>line.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='member-payment-analytics.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 $('#member-payment-export-pdf').onclick=()=>{
  const data=paymentExportRows();if(!data.length){alert('No payment details to export.');return;}
  const keys=Object.keys(data[0]),w=window.open('','_blank');if(!w){alert('Please allow pop-ups to export PDF.');return;}
  const head=keys.map(k=>`<th>${esc(k)}</th>`).join(''),body=data.map(row=>`<tr>${keys.map(k=>`<td>${esc(row[k])}</td>`).join('')}</tr>`).join('');
  w.document.write(`<!doctype html><html><head><title>Member Payment Analytics</title><style>body{font:12px Arial;padding:24px;color:#172033}h2{margin:0 0 6px}p{color:#667085}table{width:100%;border-collapse:collapse;margin-top:18px}th,td{border:1px solid #d9dee7;padding:7px;text-align:left;vertical-align:top}th{background:#f1f4f8}@page{size:landscape;margin:12mm}</style></head><body><h2>Member Payment Analytics</h2><p>Generated ${new Date().toLocaleString()}</p><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`);
  w.document.close();
 };
 $('#member-project-size').onchange=e=>{pageSize=Number(e.target.value)||10;currentPage=1;refresh();};
 $('#member-project-prev').onclick=()=>{currentPage--;renderTables();};
 $('#member-project-next').onclick=()=>{currentPage++;renderTables();};
 document.querySelectorAll('[data-member-project-tab]').forEach(btn=>btn.onclick=()=>{
  activeTab=btn.dataset.memberProjectTab;
  document.querySelectorAll('[data-member-project-tab]').forEach(b=>{b.classList.toggle('active',b===btn);b.classList.toggle('primary',b===btn);b.classList.toggle('ghost',b!==btn);});
  $('#member-project-details-panel').hidden=activeTab!=='details';$('#member-project-analytics-panel').hidden=activeTab!=='analytics';
  if(activeTab==='analytics')renderAnalytics();
 });
 const exportRows=()=>currentRows().map(r=>({
  'Member Name':r.member_name,'Member ID':r.member_id,'Category':categoryLabel(r.category),
  'Project Name':r.project_name,'Project Code':r.project_code,'Project Status':r.project_status,
  'Delivery Status':r.delivery_status,'Assigned Date':r.assigned_date,'Deadline':r.deadline,
  'Latest Submission':r.latest_submission,'Assigned Payment (BDT)':r.assigned_payment,'Approved Payment (BDT)':r.approved_payment
 }));
 $('#member-project-export-excel').onclick=()=>{
  const data=exportRows();if(!data.length){alert('No project data to export.');return;}
  const keys=Object.keys(data[0]),csv=[keys,...data.map(row=>keys.map(k=>row[k]??''))].map(line=>line.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='member-projects-export.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 $('#member-project-export-pdf').onclick=()=>{
  const data=exportRows();if(!data.length){alert('No project data to export.');return;}
  const keys=Object.keys(data[0]),w=window.open('','_blank');if(!w){alert('Please allow pop-ups to export PDF.');return;}
  w.document.write(`<!doctype html><html><head><title>Member Projects</title><style>body{font:11px Arial,sans-serif;padding:22px;color:#172033}h1{font-size:20px}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px solid #d5dce5;padding:6px;text-align:left;overflow-wrap:anywhere}th{background:#eef2f7}@page{size:landscape;margin:12mm}</style></head><body><h1>Member Projects & Analytics</h1><p>Exported ${new Date().toLocaleString()} · ${data.length} records</p><table><thead><tr>${keys.map(k=>`<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${data.map(r=>`<tr>${keys.map(k=>`<td>${esc(r[k]??'')}</td>`).join('')}</tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\\/script></body></html>`);
  w.document.close();
 };
 refresh();
}
async function receipts(){
 const root=$('#page-content');
 const isAdmin=profile?.role==='admin';
 let txQuery=supabase.from('project_worker_payment_transactions').select('*').order('payment_date',{ascending:false}).order('created_at',{ascending:false}).limit(50000);
 if(!isAdmin)txQuery=txQuery.eq('member_id',profile.member_id);
 const [{data:transactions,error:txError},{data:members,error:memberError},{data:projects,error:projectError},{data:allocations,error:allocationError}]=await Promise.all([
  txQuery,
  supabase.from('members').select('*').limit(10000),
  supabase.from('projects').select('*').limit(10000),
  supabase.from('project_worker_payments').select('*').limit(50000)
 ]);
 if(txError)throw txError;if(memberError)throw memberError;if(projectError)throw projectError;if(allocationError)throw allocationError;
 const memberMap=new Map((members||[]).map(m=>[String(m.member_id),m]));
 const projectMap=new Map();
 (projects||[]).forEach(p=>[p.project_id,p.project_code,p.id].filter(v=>v!==null&&v!==undefined&&String(v).trim()).forEach(v=>projectMap.set(String(v),p)));
 const rows=(transactions||[]).map(tx=>{
  const member=memberMap.get(String(tx.member_id||'')),project=projectMap.get(String(tx.project_id||''));
  return {...tx,receipt_no:tx.receipt_no||'Receipt migration required',_member_name:member?.full_name||tx.member_id||'Unknown member',_project_name:project?.project_name||tx.project_id||'—',_project_code:project?.project_code||'',_g_code:project?.g_code||'',status:tx.is_cancelled?'Cancelled':'Paid'};
 });
 const active=t=>!(t.is_cancelled===true||String(t.is_cancelled).toLowerCase()==='true');
 const time=t=>new Date(t.payment_date||t.created_at||0).getTime();
 const moneyText=v=>'৳ '+Number(v||0).toLocaleString('en-BD',{minimumFractionDigits:2,maximumFractionDigits:2});
 const print=(title,subtitle,body)=>{
  const win=window.open('','_blank');if(!win){alert('Please allow pop-ups to print receipts.');return;}
  win.document.open();win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>*{box-sizing:border-box}body{font:13px Arial,sans-serif;color:#17243a;margin:0;padding:25px;background:#f4f7fb}.paper{max-width:900px;margin:auto;background:#fff;padding:30px;border:1px solid #dfe6ef;border-radius:12px}.head{display:flex;justify-content:space-between;border-bottom:2px solid #e6ebf2;padding-bottom:15px}.brand{font-size:22px;font-weight:800}.receipt-logo img{display:block;width:min(330px,100%);height:auto;max-height:78px;object-fit:contain;object-position:left center;margin-bottom:7px}.muted{color:#718096;font-size:11px}.title{font-size:23px;margin:22px 0 5px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:16px 0}.field{padding:11px;border:1px solid #e4eaf1;border-radius:7px}.field span{display:block;color:#718096;font-size:9px;text-transform:uppercase;margin-bottom:6px}.field strong{overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:11px;margin-top:10px}th{background:#f2f5f9;text-align:left;color:#59697e;font-size:9px;text-transform:uppercase}td,th{padding:9px;border-bottom:1px solid #e7edf3}.section{font-size:15px;margin:22px 0 8px}.note{margin-top:18px;background:#f6f8fb;padding:12px;border-radius:7px;color:#5d6c80;font-size:10px}.foot{border-top:1px solid #e6ebf2;margin-top:24px;padding-top:12px;color:#718096;font-size:10px;display:flex;justify-content:space-between}@media print{body{padding:0;background:#fff}.paper{border:0;border-radius:0;padding:10px}.no-print{display:none}}</style></head><body><main class="paper"><header class="head"><div><div class="receipt-logo"><img src="data:image/webp;base64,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" alt="Rootlet Square IT"></div><div class="muted">Payment statement</div></div><div class="muted">${esc(subtitle)}</div></header>${body}<footer class="foot"><span>Payment record</span><span>${esc(formatDateDisplay(new Date().toISOString()))}</span></footer><div class="no-print" style="text-align:right;margin-top:20px"><button onclick="window.print()" style="background:#2563eb;color:#fff;border:0;border-radius:7px;padding:10px 18px;cursor:pointer">Print / Save as PDF</button></div></main></body></html>`);win.document.close();
 };
 const memberReceipt=async memberId=>{
  const m=memberMap.get(String(memberId));if(!m)return;
  const [allocResult,financialResult]=await Promise.all([
   supabase.from('project_worker_payments').select('*').eq('member_id',memberId),
   supabase.from('member_financial_entries').select('*').eq('member_id',memberId)
  ]);
  if(allocResult.error){alert('Member project payment data: '+allocResult.error.message);return;}
  if(financialResult.error){alert('Member advance ledger data: '+financialResult.error.message);return;}
  const allocs=allocResult.data||[],entries=financialResult.data||[];
  const assigned=allocs.reduce((n,a)=>n+Number(a.assigned_amount||0),0);
  const all=rows.filter(t=>String(t.member_id)===String(memberId)).sort((a,b)=>time(a)-time(b));
  const paidRows=all.filter(active),totalPaid=paidRows.reduce((n,t)=>n+Number(t.amount||0),0);
  const latest=paidRows[paidRows.length-1];
  const latestAmount=Number(latest?.amount||0);
  const dueBefore=latest?Math.max(0,assigned-(totalPaid-latestAmount)):Math.max(0,assigned-totalPaid);
  const dueAfter=Math.max(0,assigned-totalPaid);
  const advances=entries.filter(e=>String(e.entry_type||'').toLowerCase()==='advance'&&!['void','cancelled','canceled'].includes(String(e.status||'').toLowerCase()));
  const advanceTotal=advances.reduce((n,e)=>n+Number(e.amount||0),0);
  const advanceRemaining=advances.reduce((n,e)=>n+Number(e.outstanding_amount??e.amount??0),0);
  const advanceDeducted=Math.max(0,advanceTotal-advanceRemaining);
  const lastFive=[...all].sort((a,b)=>time(b)-time(a)).slice(0,5);
  const table=lastFive.length?`<table><thead><tr><th>Date</th><th>Receipt No.</th><th>Project</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead><tbody>${lastFive.map(t=>`<tr><td>${esc(t.payment_date?formatDateDisplay(t.payment_date):'—')}</td><td>${esc(t.receipt_no)}</td><td>${esc(t._project_name)}</td><td>${moneyText(t.amount)}</td><td>${esc(t.payment_gateway||t.payment_method||'—')}</td><td>${active(t)?'Paid':'Cancelled'}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">No payment transactions found.</p>';
  const body=`<h1 class="title">Member All-Payments Receipt</h1><div class="muted">Consolidated member payment statement</div><div class="grid"><div class="field"><span>Member Name</span><strong>${esc(m.full_name||'—')}</strong></div><div class="field"><span>Member ID</span><strong>${esc(m.member_id||'—')}</strong></div><div class="field"><span>Total Paid (all active transactions)</span><strong>${moneyText(totalPaid)}</strong></div><div class="field"><span>Project Amount Assigned</span><strong>${moneyText(assigned)}</strong></div><div class="field"><span>Due Before Latest Payment</span><strong>${moneyText(dueBefore)}</strong></div><div class="field"><span>Due After Latest Payment</span><strong>${moneyText(dueAfter)}</strong></div><div class="field"><span>Total Advance Received</span><strong>${moneyText(advanceTotal)}</strong></div><div class="field"><span>Advance Deducted</span><strong>${moneyText(advanceDeducted)}</strong></div><div class="field"><span>Advance Remaining to Deduct</span><strong>${moneyText(advanceRemaining)}</strong></div></div><h2 class="section">Last 5 Transactions</h2>${table}<div class="note">Due is calculated from project_worker_payments.assigned_amount less recorded active payment transactions. Advance totals are read from the Member Financials advance ledger. If your ledger stores a different meaning in outstanding_amount, verify that field before relying on the advance balance.</div>`;
  print('Member All-Payments Receipt','Member consolidated statement',body);
 };
 const projectReceipt=projectId=>{
  const p=projectMap.get(String(projectId));if(!p)return;
  const selected=rows.filter(t=>String(t.project_id)===String(projectId)).sort((a,b)=>time(a)-time(b));
  const total=selected.filter(active).reduce((n,t)=>n+Number(t.amount||0),0);
  const people=new Set(selected.map(t=>String(t.member_id)));
  const table=selected.length?`<table><thead><tr><th>Date</th><th>Receipt No.</th><th>Member</th><th>Amount</th><th>Method</th><th>Transaction ID</th><th>Status</th></tr></thead><tbody>${selected.map(t=>`<tr><td>${esc(t.payment_date?formatDateDisplay(t.payment_date):'—')}</td><td>${esc(t.receipt_no)}</td><td>${esc(t._member_name)}</td><td>${moneyText(t.amount)}</td><td>${esc(t.payment_gateway||t.payment_method||'—')}</td><td>${esc(t.transaction_id||'—')}</td><td>${active(t)?'Paid':'Cancelled'}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">No payment transactions recorded for this project.</p>';
  const body=`<h1 class="title">Project Payment Receipt</h1><div class="muted">Project-wise payment statement</div><div class="grid"><div class="field"><span>Project Name</span><strong>${esc(p.project_name||'—')}</strong></div><div class="field"><span>Project Code</span><strong>${esc(p.project_code||'—')}</strong></div><div class="field"><span>G Code</span><strong>${esc(p.g_code||'—')}</strong></div><div class="field"><span>Total Paid (excluding cancelled)</span><strong>${moneyText(total)}</strong></div><div class="field"><span>Transaction Records</span><strong>${selected.length}</strong></div><div class="field"><span>Members Included</span><strong>${people.size}</strong></div></div><h2 class="section">Project Transactions</h2>${table}<div class="note">Cancelled transactions remain visible and are excluded from the total paid amount.</div>`;
  print('Project Payment Receipt','Project-wise payment statement',body);
 };
 const memberOptions=(members||[]).filter(m=>isAdmin||String(m.member_id)===String(profile.member_id)).map(m=>`<option value="${esc(m.member_id)}">${esc(m.full_name||m.member_id)} · ${esc(m.member_id)}</option>`).join('');
 const projectOptions=(projects||[]).map(p=>`<option value="${esc(p.project_id)}">${esc(p.project_name||p.project_id)}${p.project_code?' · '+esc(p.project_code):''}</option>`).join('');
 root.innerHTML=`<div class="card"><div class="card-head"><div><h3>Payment Receipts</h3><p class="muted">Print a member's complete payment statement or a project-wise receipt.</p></div><span>${rows.length} payment records</span></div><div style="display:flex;gap:10px;flex-wrap:wrap;margin:15px 0"><button class="btn primary" id="member-all-receipt">Member All-Payments Receipt</button><button class="btn ghost" id="project-payment-receipt">Project Payment Receipt</button></div>${rows.length?`<div class="table-wrap"><table><thead><tr><th>Receipt No.</th><th>Date</th><th>Member</th><th>Project</th><th>Amount</th><th>Method</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows.map(r=>`<tr><td><strong>${esc(r.receipt_no)}</strong></td><td>${esc(r.payment_date?formatDateDisplay(r.payment_date):'Date Not Recorded')}</td><td>${esc(r._member_name)}</td><td>${esc(r._project_name)}<small class="muted" style="display:block">${esc(r._project_code)}</small></td><td>${money(r.amount)}</td><td>${esc(r.payment_gateway||r.payment_method||'—')}</td><td>${status(r.status)}</td><td><button class="btn ghost" data-receipt-print="${esc(r.id)}">View / Print</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No payment transactions have been recorded yet.</div>'}</div>`;
 root.querySelector('#member-all-receipt').onclick=()=>{
  const modal=document.createElement('div');modal.className='modal-backdrop open';modal.style.zIndex='15000';modal.innerHTML=`<div class="modal" style="width:min(480px,94vw)"><div class="modal-head"><h3>Member All-Payments Receipt</h3><button class="btn ghost" data-close>Close</button></div><div class="modal-body"><label>Select Member<select id="receipt-member-select" class="form-control" style="width:100%;margin-top:7px"><option value="">Choose member</option>${memberOptions}</select></label></div><div class="modal-actions"><button class="btn primary" id="receipt-member-print">Print Receipt</button></div></div>`;document.body.appendChild(modal);modal.querySelector('[data-close]').onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove();};modal.querySelector('#receipt-member-print').onclick=async()=>{const id=modal.querySelector('#receipt-member-select').value;if(!id){alert('Please select a member.');return;}modal.remove();await memberReceipt(id);};
 };
 root.querySelector('#project-payment-receipt').onclick=()=>{
  const modal=document.createElement('div');modal.className='modal-backdrop open';modal.style.zIndex='15000';modal.innerHTML=`<div class="modal" style="width:min(480px,94vw)"><div class="modal-head"><h3>Project Payment Receipt</h3><button class="btn ghost" data-close>Close</button></div><div class="modal-body"><label>Select Project<select id="receipt-project-select" class="form-control" style="width:100%;margin-top:7px"><option value="">Choose project</option>${projectOptions}</select></label></div><div class="modal-actions"><button class="btn primary" id="receipt-project-print">Print Receipt</button></div></div>`;document.body.appendChild(modal);modal.querySelector('[data-close]').onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove();};modal.querySelector('#receipt-project-print').onclick=()=>{const id=modal.querySelector('#receipt-project-select').value;if(!id){alert('Please select a project.');return;}modal.remove();projectReceipt(id);};
 };
 root.querySelectorAll('[data-receipt-print]').forEach(button=>button.addEventListener('click',()=>{
  const row=rows.find(item=>String(item.id)===String(button.dataset.receiptPrint));if(!row)return;
  if(!row.receipt_no||row.receipt_no==='Receipt migration required'){alert('Receipt numbers are not initialized. Run the supplied Supabase SQL migration first.');return;}
  const body=`<h1 class="title">Payment Receipt</h1><div class="muted">Receipt No: <strong>${esc(row.receipt_no)}</strong></div><div class="grid"><div class="field"><span>Member</span><strong>${esc(row._member_name)}</strong></div><div class="field"><span>Project</span><strong>${esc(row._project_name)}</strong></div><div class="field"><span>Date</span><strong>${esc(row.payment_date?formatDateDisplay(row.payment_date):'—')}</strong></div><div class="field"><span>Amount</span><strong>${moneyText(row.amount)}</strong></div><div class="field"><span>Method</span><strong>${esc(row.payment_gateway||row.payment_method||'—')}</strong></div><div class="field"><span>Status</span><strong>${active(row)?'Paid':'Cancelled'}</strong></div></div>`;
  print('Payment Receipt','Individual transaction receipt',body);
 }));
}

async function personalNotes(){
 const root=$('#page-content');
 let notes=[],editing=null,queryText='',pageSize=10,currentPage=1;
 const selectedIds=new Set();

 const fmtDate=value=>{
  if(!value)return '';
  const date=new Date(value);
  return Number.isNaN(date.getTime())?'':date.toLocaleString('en-GB',{
   day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'
  });
 };

 const load=async()=>{
  const {data,error}=await supabase
   .from('personal_notes')
   .select('*')
   .eq('user_id',session.user.id)
   .order('is_done',{ascending:true})
   .order('is_pinned',{ascending:false})
   .order('created_at',{ascending:false});
  if(error)throw error;
  notes=(data||[]).sort((a,b)=>{
   const done=Number(Boolean(a.is_done))-Number(Boolean(b.is_done));
   if(done)return done;
   const pinned=Number(Boolean(b.is_pinned))-Number(Boolean(a.is_pinned));
   if(pinned)return pinned;
   return new Date(b.created_at||b.updated_at||0)-new Date(a.created_at||a.updated_at||0);
  });
  render();
 };

 // Keep each note's markup in its own template. This avoids deeply nested
 // template literals, which caused the browser's "Missing }" parse error.
 const renderNote=note=>{
  const pinned=Boolean(note.is_pinned);
  const done=Boolean(note.is_done);
  const title=esc(note.title||'Untitled note');
  const category=esc(note.category||'General');
  const content=esc(note.content||'No details added yet.').replace(/\r?\n/g,'<br>');
  const updated=esc(fmtDate(note.updated_at||note.created_at));
  const id=esc(note.id);

  return `
   <article class="pn-note ${pinned?'is-pinned':''} ${done?'is-done':'is-pending'}" data-note-id="${id}">
    <div class="pn-note-top">
     <label class="pn-select-one"><input class="pn-select" type="checkbox" data-id="${id}" ${selectedIds.has(String(note.id))?'checked':''}><span>Select</span></label>
     <span class="pn-category">${category}</span>
     <span class="pn-status ${done?'done':'pending'}">${done?'Done':'Pending'}</span>
     ${pinned?'<span class="pn-pin-label">★ Pinned</span>':''}
    </div>
    <h4>${title}</h4>
    <p class="pn-note-content">${content}</p>
    <div class="pn-note-footer">
     <time>${updated}</time>
     <div>
      ${done?'':`<button class="btn success pn-toggle-status" data-id="${id}" data-next="true" type="button">Done</button>`}
      <button class="btn primary pn-view" data-id="${id}" type="button">View</button>
      <button class="btn ghost pn-edit" data-id="${id}" type="button">Edit</button>
      <button class="btn danger pn-delete" data-id="${id}" type="button">Delete</button>
     </div>
    </div>
   </article>`;
 };

 const render=()=>{
  const term=queryText.toLowerCase();
  const filtered=notes.filter(note=>
   `${note.title||''} ${note.content||''} ${note.category||''}`.toLowerCase().includes(term)
  );
  const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize));
  currentPage=Math.min(currentPage,pageCount);
  const start=(currentPage-1)*pageSize;
  const pageNotes=filtered.slice(start,start+pageSize);
  const pageIds=pageNotes.map(note=>String(note.id));
  const allPageSelected=pageIds.length>0&&pageIds.every(id=>selectedIds.has(id));
  const noteMarkup=pageNotes.map(renderNote).join('');
  const emptyMarkup=`
   <div class="pn-empty">
    <span>✎</span>
    <strong>${queryText?'No matching notes':'No notes yet'}</strong>
    <p>${queryText?'Try a different search term.':'Create your first personal note using the form above.'}</p>
   </div>`;

  root.innerHTML=`
   <section class="pn-hero">
    <div>
     <span class="pn-eyebrow">PRIVATE WORKSPACE</span>
     <h2>Your Personal Notes</h2>
     <p>Capture ideas, keep reminders and organize important information.</p>
    </div>
    <div class="pn-count">
     <strong>${notes.length}</strong>
     <span>${notes.length===1?'Note':'Notes'} saved</span>
    </div>
   </section>

   <section class="pn-editor card" id="pn-editor">
    <div class="pn-editor-head">
     <div>
      <h3>${editing?'Edit note':'Create a note'}</h3>
      <p>Your notes are private to your login.</p>
     </div>
     <span class="pn-editor-icon">✎</span>
    </div>
    <form id="pn-form">
     <div class="pn-form-grid">
      <label>Note title
       <input id="pn-title" maxlength="120" required
        placeholder="e.g. Project ideas and reminders"
        value="${esc(editing?.title||'')}">
      </label>
      <label>Category
       <input id="pn-category" maxlength="40"
        placeholder="e.g. Personal, Work, Ideas"
        value="${esc(editing?.category||'')}">
      </label>
     </div>
     <label>Note details
      <textarea id="pn-content" rows="5" placeholder="Write your note here...">${esc(editing?.content||'')}</textarea>
     </label>
     <label class="pn-pin">
      <input id="pn-pinned" type="checkbox" ${editing?.is_pinned?'checked':''}>
      Pin this note to the top
     </label>
     <div class="pn-form-actions">
      <button class="btn primary" type="submit">${editing?'Save changes':'Save note'}</button>
      ${editing?'<button class="btn ghost" type="button" id="pn-cancel">Cancel</button>':''}
     </div>
    </form>
   </section>

   <section class="pn-list card">
    <div class="pn-list-head">
     <div><h3>All Notes</h3><p>Search and manage your saved notes.</p></div>
     <span class="pn-total">${filtered.length} shown</span>
    </div>
    <div class="pn-toolbar">
     <input id="pn-search" type="search"
      placeholder="Search notes, category or details..."
      value="${esc(queryText)}">
     <div class="pn-toolbar-right">
      <label class="pn-rows-label">Show <select id="pn-page-size"><option value="10" ${pageSize===10?'selected':''}>10</option><option value="50" ${pageSize===50?'selected':''}>50</option><option value="100" ${pageSize===100?'selected':''}>100</option></select> per page</label>
      <span class="pn-secure">🔒 Private to your account</span>
     </div>
    </div>
    <div class="pn-bulkbar">
     <label class="pn-select-all"><input id="pn-select-all" type="checkbox" ${allPageSelected?'checked':''}> Select page</label>
     <span class="pn-selected-count">${selectedIds.size} selected</span>
     <button class="btn danger pn-bulk-delete" id="pn-bulk-delete" type="button" ${selectedIds.size?'':'disabled'}>Delete selected (${selectedIds.size})</button>
    </div>
    ${filtered.length?`<div class="pn-grid">${noteMarkup}</div>
     <div class="pn-pagination"><span>Showing ${start+1}–${Math.min(start+pageSize,filtered.length)} of ${filtered.length} notes · Page ${currentPage} of ${pageCount}</span><div><button class="btn ghost" id="pn-prev" type="button" ${currentPage<=1?'disabled':''}>Previous</button><button class="btn ghost" id="pn-next" type="button" ${currentPage>=pageCount?'disabled':''}>Next</button></div></div>`:emptyMarkup}
   </section>`;

  $('#pn-form').onsubmit=save;

  $('#pn-search').oninput=event=>{
   queryText=event.target.value;
   currentPage=1;
   const cursor=event.target.selectionStart;
   render();
   const searchInput=$('#pn-search');
   searchInput.focus();
   searchInput.setSelectionRange(cursor,cursor);
  };

  $('#pn-page-size').onchange=event=>{pageSize=Number(event.target.value)||10;currentPage=1;render();};
  $('#pn-prev')?.addEventListener('click',()=>{currentPage=Math.max(1,currentPage-1);render();});
  $('#pn-next')?.addEventListener('click',()=>{currentPage+=1;render();});
  $('#pn-select-all')?.addEventListener('change',event=>{
   const visible=Array.from(root.querySelectorAll('.pn-select')).map(input=>input.dataset.id);
   visible.forEach(id=>event.target.checked?selectedIds.add(String(id)):selectedIds.delete(String(id)));
   render();
  });
  root.querySelectorAll('.pn-select').forEach(input=>input.addEventListener('change',()=>{
   input.checked?selectedIds.add(String(input.dataset.id)):selectedIds.delete(String(input.dataset.id));
   render();
  }));
  $('#pn-bulk-delete')?.addEventListener('click',bulkDeleteNotes);

  root.querySelectorAll('.pn-toggle-status').forEach(button=>{
   button.onclick=()=>setNoteDone(button.dataset.id,button.dataset.next==='true');
  });

  $('#pn-cancel')?.addEventListener('click',()=>{
   editing=null;
   render();
  });

  root.querySelectorAll('.pn-view').forEach(button=>{
   button.onclick=()=>{
    const note=notes.find(item=>String(item.id)===button.dataset.id);
    if(!note)return;
    const overlay=document.createElement('div');
    overlay.className='pn-modal-backdrop';
    overlay.innerHTML=`<section class="pn-modal" role="dialog" aria-modal="true" aria-label="Note details">
     <header><div><span class="pn-category">${esc(note.category||'General')}</span><h3>${esc(note.title||'Untitled note')}</h3><p>Updated ${esc(fmtDate(note.updated_at||note.created_at))}</p></div><button class="btn ghost pn-modal-close" type="button">Close</button></header>
     <div class="pn-modal-content"><span class="pn-status ${note.is_done?'done':'pending'}">${note.is_done?'Done':'Pending'}</span>${esc(note.content||'No details added yet.').replace(/\r?\n/g,'<br>')}</div>
     <footer>${note.is_pinned?'<span class="pn-pin-label">★ Pinned</span>':''}<button class="btn primary pn-modal-edit" type="button">Edit note</button></footer>
    </section>`;
    document.body.appendChild(overlay);
    const close=()=>overlay.remove();
    overlay.querySelector('.pn-modal-close').onclick=close;
    overlay.addEventListener('click',event=>{if(event.target===overlay)close();});
    overlay.querySelector('.pn-modal-edit').onclick=()=>{close();editing=note;render();$('#pn-editor').scrollIntoView({behavior:'smooth',block:'start'});};
    document.addEventListener('keydown',function escModal(event){if(event.key==='Escape'){close();document.removeEventListener('keydown',escModal);}});
   };
  });

  root.querySelectorAll('.pn-edit').forEach(button=>{
   button.onclick=()=>{
    editing=notes.find(note=>String(note.id)===button.dataset.id)||null;
    render();
    $('#pn-editor').scrollIntoView({behavior:'smooth',block:'start'});
   };
  });

  root.querySelectorAll('.pn-delete').forEach(button=>{
   button.onclick=()=>removeNote(button.dataset.id);
  });
 };

 const setNoteDone=async(id,isDone)=>{
  const note=notes.find(item=>String(item.id)===String(id));
  if(!note)return;
  const {error}=await supabase.from('personal_notes')
   .update({is_done:isDone,updated_at:new Date().toISOString()})
   .eq('id',id).eq('user_id',session.user.id);
  if(error){alert(`Could not update note status: ${error.message}`);return;}
  await load();
 };

 const save=async event=>{
  event.preventDefault();

  const payload={
   user_id:session.user.id,
   title:$('#pn-title').value.trim(),
   category:$('#pn-category').value.trim()||'General',
   content:$('#pn-content').value.trim(),
   is_pinned:$('#pn-pinned').checked,
   updated_at:new Date().toISOString()
  };

  if(!payload.title){
   $('#pn-title').focus();
   return;
  }

  const request=editing
   ?supabase.from('personal_notes').update(payload).eq('id',editing.id).eq('user_id',session.user.id)
   :supabase.from('personal_notes').insert(payload);

  const {error}=await request;
  if(error){
   alert(`Could not save note: ${error.message}`);
   return;
  }

  editing=null;
  await load();
 };

 const bulkDeleteNotes=async()=>{
  const ids=[...selectedIds].filter(id=>notes.some(note=>String(note.id)===String(id)));
  if(!ids.length)return;
  if(!confirm(`Delete ${ids.length} selected note(s)? This action cannot be undone.`))return;
  const {error}=await supabase.from('personal_notes').delete().in('id',ids).eq('user_id',session.user.id);
  if(error){alert(`Could not delete selected notes: ${error.message}`);return;}
  ids.forEach(id=>selectedIds.delete(String(id)));
  await load();
 };

 const removeNote=async id=>{
  const note=notes.find(item=>String(item.id)===String(id));
  if(!note)return;

  if(!confirm(`Delete "${note.title||'this note'}"? This action cannot be undone.`))return;

  const {error}=await supabase
   .from('personal_notes')
   .delete()
   .eq('id',id)
   .eq('user_id',session.user.id);

  if(error){
   alert(`Could not delete note: ${error.message}`);
   return;
  }

  selectedIds.delete(String(id));
  await load();
 };

 render();

 try{
  await load();
 }catch(error){
  root.innerHTML=`
   <div class="notice">
    Could not load Personal Notes: ${esc(error.message)}.
    Run the personal_notes SQL setup and check the table permissions.
   </div>`;
 }
}


async function memberFinancials(){
 if(profile?.role!=='admin'){location.href='dashboard.html';return;}
 const root=$('#page-content');
 let members=[],entries=[],deductions=[],allocations=[],projects=[],settings={auto_deduct_enabled:true,auto_advance:true,auto_fine:true};
 let memberFilter='all',entryFilter='all',searchText='',dashboardMember='all';
 const fmt=n=>money(Number(n||0));
 const dateNow=()=>new Date().toISOString().slice(0,10);
 const memberMap=()=>new Map(members.map(m=>[String(m.member_id),m]));
 const projectMap=()=>new Map(projects.flatMap(p=>[p.project_id,p.id,p.project_code].filter(Boolean).map(k=>[String(k),p])));
 const balanceFor=(memberId,type='all')=>entries.filter(e=>String(e.member_id)===String(memberId)&&e.status!=='void'&&(type==='all'||e.entry_type===type)).reduce((n,e)=>n+Number(e.outstanding_amount||0),0);
 const totalFor=(type)=>entries.filter(e=>e.status!=='void'&&(type==='all'||e.entry_type===type)).reduce((n,e)=>n+Number(e.outstanding_amount||0),0);
 const memberAdjusted=(memberId)=>deductions.filter(d=>String(d.member_id)===String(memberId)).reduce((n,d)=>n+Number(d.amount||0),0);
 const memberOriginal=(memberId,type='all')=>entries.filter(e=>String(e.member_id)===String(memberId)&&e.status!=='void'&&(type==='all'||e.entry_type===type)).reduce((n,e)=>n+Number(e.amount||0),0);
 const memberEntryCount=(memberId)=>entries.filter(e=>String(e.member_id)===String(memberId)&&e.status!=='void'&&Number(e.outstanding_amount||0)>0).length;

 const refreshData=async()=>{
  const [mr,er,dr,ar,pr,sr]=await Promise.all([
   supabase.from('members').select('member_id,full_name,phone,status').order('full_name').limit(10000),
   supabase.from('member_financial_entries').select('*').order('entry_date',{ascending:false}).order('created_at',{ascending:false}).limit(30000),
   supabase.from('member_financial_deductions').select('*').order('created_at',{ascending:false}).limit(50000),
   supabase.from('project_worker_payments').select('*').limit(30000),
   supabase.from('projects').select('project_id,id,project_code,project_name,status').limit(10000),
   supabase.from('member_financial_settings').select('*').eq('settings_id',true).maybeSingle()
  ]);
  const err=mr.error||er.error||dr.error||ar.error||pr.error||sr.error;
  if(err)throw err;
  members=mr.data||[];entries=er.data||[];deductions=dr.data||[];allocations=ar.data||[];projects=pr.data||[];
  settings=sr.data||settings;
 };
 const injectStyle=()=>{
  if(document.getElementById('member-financials-premium-style'))return;
  const st=document.createElement('style');st.id='member-financials-premium-style';st.textContent=`
   .mf-page{display:grid;gap:16px}.mf-hero{border-radius:18px;padding:22px 24px;background:linear-gradient(115deg,#111e39,#1d4778 70%,#2563a8);color:#fff;box-shadow:0 12px 28px rgba(20,40,80,.15)}
   .mf-hero h2{margin:6px 0;color:#fff;font-size:22px}.mf-hero p{margin:0;color:#d9e7f8;font-size:13px}.mf-eyebrow{font-size:10px;letter-spacing:1.3px;font-weight:800;color:#bdd6f7;text-transform:uppercase}
   .mf-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.mf-kpi{background:#fff;border:1px solid #e5eaf2;border-radius:15px;padding:17px;box-shadow:0 5px 18px rgba(20,40,80,.045);min-width:0}.mf-kpi small{display:block;color:#718096;font-size:10px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}.mf-kpi strong{display:block;font-size:22px;margin-top:8px;color:#172b4d;overflow-wrap:anywhere}.mf-kpi.advance{border-left:4px solid #3b82f6}.mf-kpi.fine{border-left:4px solid #ef4444}.mf-kpi.adjusted{border-left:4px solid #10b981}.mf-kpi.count{border-left:4px solid #8b5cf6}
   .mf-dashboard{padding:18px}
   .mf-dashboard-head{align-items:flex-end}
   .mf-dashboard-filter{display:grid;gap:5px;min-width:230px;color:#738096;font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
   .mf-dashboard-filter select{width:100%;min-height:40px;padding:9px 12px;border:1px solid #dce3ed;border-radius:10px;background:#fff;color:#24334b;font:inherit;font-size:13px;letter-spacing:normal;text-transform:none}
   .mf-dashboard-member{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:13px;padding:11px 13px;border:1px solid #e7edf5;border-radius:11px;background:#f8faff}
   .mf-dashboard-member strong{color:#1e2d45;font-size:13px}
   .mf-dashboard-member>span:not(.mf-pill){color:#8290a3;font-size:11px}
   .mf-view-card{width:min(900px,calc(100vw - 28px));max-height:88vh;overflow:auto}
   .mf-view-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:16px}
   .mf-view-field{min-width:0;padding:12px;border:1px solid #e5eaf1;border-radius:11px;background:#fbfcfe}
   .mf-view-field small{display:block;margin-bottom:6px;color:#8290a0;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.05em}
   .mf-view-field strong{display:block;color:#26364d;font-size:13px;overflow-wrap:anywhere;font-weight:650}
   .mf-row-actions{display:flex;flex-wrap:wrap;gap:6px}
   .mf-row-actions button{white-space:nowrap}
   @media(max-width:700px){.mf-view-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
   @media(max-width:460px){.mf-view-grid{grid-template-columns:1fr}}
   .mf-toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.mf-toolbar input,.mf-toolbar select,.mf-form input,.mf-form select,.mf-form textarea{border:1px solid #dce3ed;border-radius:10px;padding:10px 12px;background:#fff;color:#24334b;min-height:40px;font:inherit;max-width:100%;box-sizing:border-box}.mf-toolbar input{flex:1;min-width:200px}.mf-table-wrap{width:100%;overflow:auto}.mf-table{width:100%;border-collapse:collapse;min-width:820px}.mf-table th{background:#f6f8fb;color:#738096;font-size:10px;letter-spacing:.06em;text-transform:uppercase;text-align:left;padding:12px 11px;white-space:nowrap}.mf-table td{padding:12px 11px;border-top:1px solid #edf0f5;font-size:12px;vertical-align:middle}.mf-pill{display:inline-flex;padding:4px 9px;border-radius:99px;font-size:10px;font-weight:800;background:#eff6ff;color:#1d4ed8}.mf-pill.fine{background:#fff1f2;color:#be123c}.mf-pill.settled{background:#ecfdf5;color:#047857}.mf-pill.void{background:#f1f5f9;color:#64748b}.mf-section{background:#fff;border:1px solid #e5eaf2;border-radius:16px;padding:17px;box-shadow:0 6px 20px rgba(20,40,80,.04)}.mf-section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:13px}.mf-section-head h3{margin:0;font-size:15px}.mf-muted{font-size:11px;color:#7b8798}.mf-modal{position:fixed;inset:0;background:rgba(15,23,42,.48);z-index:16000;display:grid;place-items:center;padding:16px}.mf-modal-card{width:min(650px,96vw);max-height:90vh;overflow:auto;background:#fff;border-radius:18px;padding:20px;box-shadow:0 25px 70px rgba(0,0,0,.22)}.mf-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.mf-form label{display:grid;gap:6px;font-size:11px;font-weight:700;color:#526176}.mf-form .wide{grid-column:1/-1}.mf-form textarea{min-height:76px;resize:vertical}.mf-modal-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:16px}.mf-settings{display:flex;flex-wrap:wrap;align-items:center;gap:14px}.mf-toggle{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700}.mf-toggle input{width:17px;height:17px}

   .mf-member-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:-2px}
   .mf-member-card{min-width:0;padding:15px 16px;border:1px solid #e2e9f2;border-radius:14px;background:linear-gradient(145deg,#fff,#f8faff);box-shadow:0 5px 16px rgba(20,40,80,.035)}
   .mf-member-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid #edf1f6}
   .mf-member-card-head strong{display:block;color:#1e2d45;font-size:12px;overflow-wrap:anywhere}
   .mf-member-card-head small{display:block;margin-top:3px;color:#8290a3;font-size:10px}
   .mf-member-card-total{padding:5px 8px;border-radius:9px;background:#eef4ff;color:#275db3;font-size:10px;font-weight:850;white-space:nowrap}
   .mf-member-card-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 12px;padding-top:11px}
   .mf-member-card-stats span{display:block;color:#8491a2;font-size:9px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
   .mf-member-card-stats strong{display:block;margin-top:4px;color:#34445c;font-size:12px}
   .mf-row-actions{display:flex;align-items:center;gap:6px;white-space:nowrap}
   .mf-row-actions button{padding:6px 9px;border:1px solid #e1e8f2;border-radius:8px;background:#fff;color:#385b91;font-size:10px;font-weight:800;cursor:pointer}
   .mf-row-actions button:hover{background:#f1f6ff;border-color:#c9d9f2}
   .mf-row-actions .danger{color:#b42336;border-color:#f2d9dd}
   .mf-row-actions .danger:hover{background:#fff3f4;border-color:#edc4ca}
   @media(max-width:1050px){.mf-member-summary{grid-template-columns:repeat(2,minmax(0,1fr))}}
   @media(max-width:560px){.mf-member-summary{grid-template-columns:1fr}.mf-member-card{padding:13px}}
   @media(max-width:900px){.mf-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.mf-kpis{grid-template-columns:1fr 1fr}.mf-kpi{padding:13px}.mf-kpi strong{font-size:18px}.mf-form{grid-template-columns:1fr}.mf-form .wide{grid-column:auto}.mf-hero{padding:18px}.mf-hero h2{font-size:19px}}
  `;document.head.appendChild(st);
 };
 const memberOptions=()=>members.map(m=>`<option value="${esc(m.member_id)}">${esc(m.full_name)} · ${esc(m.member_id)}</option>`).join('');
 const projectOptions=(selected='')=>projects.map(p=>`<option value="${esc(p.project_id)}" ${String(p.project_id)===String(selected)?'selected':''}>${esc(p.project_name||p.project_code||p.project_id)}${p.project_code?` · ${esc(p.project_code)}`:''}</option>`).join('');
 const activeEntries=()=>entries.filter(e=>e.status!=='void');
 const visibleEntries=()=>activeEntries().filter(e=>(memberFilter==='all'||String(e.member_id)===memberFilter)&&(entryFilter==='all'||e.entry_type===entryFilter)&&(!searchText||`${e.member_id} ${memberMap().get(String(e.member_id))?.full_name||''} ${e.reason||''} ${e.notes||''}`.toLowerCase().includes(searchText)));
 const exportCsv=()=>{
  const data=visibleEntries().map(e=>({'Date':e.entry_date,'Member':memberMap().get(String(e.member_id))?.full_name||e.member_id,'Member ID':e.member_id,'Project':projectMap().get(String(e.project_id))?.project_name||e.project_id||'','Project Code':projectMap().get(String(e.project_id))?.project_code||'','Type':e.entry_type,'Reason':e.reason,'Amount':e.amount,'Outstanding':e.outstanding_amount,'Status':e.status,'Notes':e.notes||''}));
  if(!data.length){alert('No financial entries to export.');return;}
  const keys=Object.keys(data[0]),csv=[keys,...data.map(r=>keys.map(k=>r[k]??''))].map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='member-financial-ledger.csv';a.click();URL.revokeObjectURL(url);
 };
 const openModal=(title,body,onSave)=>{
  const wrap=document.createElement('div');wrap.className='mf-modal';wrap.innerHTML=`<div class="mf-modal-card" role="dialog" aria-modal="true"><div class="mf-section-head"><h3>${esc(title)}</h3><button class="btn ghost" type="button" data-mf-close>✕</button></div>${body}<div class="mf-modal-actions"><button class="btn ghost" type="button" data-mf-close>Cancel</button><button class="btn primary" type="button" data-mf-save>Save</button></div><p class="form-message" data-mf-message></p></div>`;
  document.body.appendChild(wrap);const close=()=>wrap.remove();wrap.querySelectorAll('[data-mf-close]').forEach(b=>b.onclick=close);wrap.addEventListener('click',e=>{if(e.target===wrap)close();});
  wrap.querySelector('[data-mf-save]').onclick=async()=>{const btn=wrap.querySelector('[data-mf-save]'),msg=wrap.querySelector('[data-mf-message]');btn.disabled=true;btn.textContent='Saving…';msg.textContent='';try{await onSave(wrap,msg);close();await refreshData();render();}catch(err){msg.textContent=err.message||String(err);btn.disabled=false;btn.textContent='Save';}};
 };
 const addEntry=type=>{
  const isAdvance=type==='advance';
  openModal(isAdvance?'Record Member Advance':'Record Member Fine',`<div class="mf-form">
   <label class="wide">Member<select name="member_id" required><option value="">Select member</option>${memberOptions()}</select></label>
   <label>Amount (BDT)<input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
   <label>Date<input name="entry_date" type="date" value="${dateNow()}" required></label>
   <label class="wide">Reason<input name="reason" required maxlength="180" placeholder="${isAdvance?'e.g. Emergency advance':'e.g. Late delivery fine'}"></label>
   ${!isAdvance?`<label class="wide">Related Project <span class="mf-muted">(Optional)</span><select name="project_id"><option value="">No specific project</option>${projectOptions()}</select></label>`:''}
   <label>Payment Method${isAdvance?'<select name="payment_method"><option>Cash</option><option>bKash</option><option>Nagad</option><option>Upay</option><option>Rocket</option><option>Bank</option></select>':'<select name="payment_method"><option value="">Not applicable</option><option>Cash</option><option>bKash</option><option>Nagad</option><option>Upay</option><option>Rocket</option><option>Bank</option></select>'}</label>
   <label>Transaction Reference<input name="transaction_reference" placeholder="Optional"></label>
   <label class="wide">Notes<textarea name="notes" placeholder="Additional details..."></textarea></label>
   <label class="wide mf-toggle"><input name="auto_deduct" type="checkbox" checked> Include in automatic future project deductions</label>
  </div>`,async modal=>{
   const f=modal.querySelector('.mf-form'),v=n=>{const el=f?.querySelector(`[name="${n}"]`);return el?.value??'';};
   const amount=Number(v('amount'));if(!v('member_id'))throw new Error('Select a member.');if(!Number.isFinite(amount)||amount<=0)throw new Error('Enter a valid amount greater than zero.');
   const {error}=await supabase.from('member_financial_entries').insert({member_id:v('member_id'),entry_type:type,amount,outstanding_amount:amount,entry_date:v('entry_date'),reason:v('reason').trim(),payment_method:v('payment_method')||null,transaction_reference:v('transaction_reference').trim()||null,notes:v('notes').trim()||null,auto_deduct:!!f.querySelector('[name="auto_deduct"]')?.checked,project_id:type==='fine'?(v('project_id')||null):null,created_by:session.user.id,status:'open'});
   if(error)throw error;
  });
 };

 const viewEntry=entryId=>{
  const entry=entries.find(e=>String(e.entry_id)===String(entryId));
  if(!entry)return;
  const member=memberMap().get(String(entry.member_id));
  const project=entry.project_id?projectMap().get(String(entry.project_id)):null;
  const adjusted=deductions.filter(d=>String(d.entry_id)===String(entry.entry_id)).reduce((n,d)=>n+Number(d.amount||0),0);
  const fields=[
   ['Member Name',member?.full_name||'—'],
   ['Member ID',entry.member_id],
   ['Entry Type',entry.entry_type==='fine'?'Fine':'Advance'],
   ['Original Amount',fmt(entry.amount)],
   ['Adjusted Amount',fmt(adjusted)],
   ['Outstanding Amount',fmt(entry.outstanding_amount)],
   ['Date',formatDateDisplay(entry.entry_date)],
   ['Reason',entry.reason||'—'],
   ['Related Project',project?.project_name||'Not linked'],
   ['Project Code',project?.project_code||'—'],
   ['Payment Method',entry.payment_method||'Not applicable'],
   ['Transaction Reference',entry.transaction_reference||'—'],
   ['Automatic Deduction',entry.auto_deduct?'Enabled':'Disabled'],
   ['Status',entry.status||'Open'],
   ['Notes',entry.notes||'—']
  ];
  const wrap=document.createElement('div');wrap.className='mf-modal';
  wrap.innerHTML=`<div class="mf-modal-card mf-view-card" role="dialog" aria-modal="true"><div class="mf-section-head"><div><h3>Financial Entry Details</h3><div class="mf-muted">${esc(member?.full_name||entry.member_id)} · ${entry.entry_type==='fine'?'Fine':'Advance'}</div></div><button class="btn ghost" type="button" data-mf-close>✕</button></div><div class="mf-view-grid">${fields.map(([label,value])=>`<div class="mf-view-field"><small>${esc(label)}</small><strong>${esc(value??'—')}</strong></div>`).join('')}</div><div class="mf-modal-actions"><button class="btn primary" type="button" data-mf-close>Close</button></div></div>`;
  document.body.appendChild(wrap);
  const close=()=>wrap.remove();
  wrap.querySelectorAll('[data-mf-close]').forEach(b=>b.onclick=close);
  wrap.addEventListener('click',e=>{if(e.target===wrap)close();});
 };
 const editEntry=entryId=>{
  const entry=entries.find(e=>String(e.entry_id)===String(entryId));
  if(!entry)return;
  const alreadyDeducted=deductions.filter(d=>String(d.entry_id)===String(entry.entry_id)).reduce((n,d)=>n+Number(d.amount||0),0);
  openModal(`Edit ${entry.entry_type==='fine'?'Member Fine':'Member Advance'}`,`<div class="mf-form">
   <label class="wide">Member<select name="member_id" disabled>${memberOptions()}</select></label>
   <label>Amount (BDT)<input name="amount" type="number" min="${Math.max(0.01,alreadyDeducted).toFixed(2)}" step="0.01" value="${Number(entry.amount||0).toFixed(2)}" required></label>
   <label>Date<input name="entry_date" type="date" value="${esc(entry.entry_date||dateNow())}" required></label>
   <label class="wide">Reason<input name="reason" maxlength="180" value="${esc(entry.reason||'')}" required></label>
   ${entry.entry_type==='fine'?`<label class="wide">Related Project <span class="mf-muted">(Optional)</span><select name="project_id"><option value="">No specific project</option>${projectOptions(entry.project_id||'')}</select></label>`:''}
   <label>Payment Method<select name="payment_method"><option value="">Not applicable</option>${['Cash','bKash','Nagad','Upay','Rocket','Bank'].map(x=>`<option ${entry.payment_method===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <label>Transaction Reference<input name="transaction_reference" value="${esc(entry.transaction_reference||'')}" placeholder="Optional"></label>
   <label class="wide">Notes<textarea name="notes">${esc(entry.notes||'')}</textarea></label>
   <label class="wide mf-toggle"><input name="auto_deduct" type="checkbox" ${entry.auto_deduct?'checked':''}> Include in automatic future project deductions</label>
   <div class="wide mf-muted">Already adjusted: <strong>${fmt(alreadyDeducted)}</strong>. Amount cannot be reduced below this value.</div>
  </div>`,async modal=>{
   const f=modal.querySelector('.mf-form'),v=n=>f.querySelector(`[name="${n}"]`)?.value??'';
   const amount=Number(v('amount'));
   if(!Number.isFinite(amount)||amount<=0)throw new Error('Enter a valid amount greater than zero.');
   if(amount+0.001<alreadyDeducted)throw new Error(`Amount cannot be lower than already adjusted ${fmt(alreadyDeducted)}.`);
   const outstanding=Math.max(0,Math.round((amount-alreadyDeducted)*100)/100);
   const status=outstanding<=0?'settled':alreadyDeducted>0?'partial':'open';
   const payload={amount,outstanding_amount:outstanding,entry_date:v('entry_date'),reason:v('reason').trim(),...(entry.entry_type==='fine'?{project_id:v('project_id')||null}:{}),payment_method:v('payment_method')||null,transaction_reference:v('transaction_reference').trim()||null,notes:v('notes').trim()||null,auto_deduct:!!f.querySelector('[name="auto_deduct"]')?.checked,status,updated_at:new Date().toISOString()};
   if(!payload.reason)throw new Error('Reason is required.');
   const {error}=await supabase.from('member_financial_entries').update(payload).eq('entry_id',entry.entry_id);
   if(error)throw error;
  });
  const select=document.querySelector('.mf-modal [name="member_id"]');
  if(select)select.value=entry.member_id;
 };
 const voidEntry=async entryId=>{
  const entry=entries.find(e=>String(e.entry_id)===String(entryId));
  if(!entry)return;
  const used=deductions.filter(d=>String(d.entry_id)===String(entry.entry_id)).reduce((n,d)=>n+Number(d.amount||0),0);
  if(used>0){alert(`This entry already has ${fmt(used)} adjusted against project payments. It cannot be deleted. Edit it or keep its audit history instead.`);return;}
  const reason=prompt('Why are you deleting this ledger entry?');
  if(reason===null)return;
  if(!confirm(`Delete this ${entry.entry_type} entry of ${fmt(entry.amount)}? It will be archived as void and removed from outstanding balances.`))return;
  const {error}=await supabase.from('member_financial_entries').update({status:'void',outstanding_amount:0,voided_at:new Date().toISOString(),voided_by:session.user.id,void_reason:reason.trim()||'Deleted by administrator',updated_at:new Date().toISOString()}).eq('entry_id',entry.entry_id);
  if(error){alert(`Could not delete entry: ${error.message}`);return;}
  await refreshData();render();
 };
 const openManualDeduction=()=>{
  const memberOpts=memberOptions();
  const allocationOpts=memberId=>allocations.filter(a=>String(a.member_id)===String(memberId)&&Number(a.assigned_amount||0)>Number(a.paid_amount||0)).map(a=>{const p=projectMap().get(String(a.project_id));return `<option value="${esc(a.id)}">${esc(p?.project_name||a.project_id)} · Due ${fmt(Number(a.assigned_amount||0)-Number(a.paid_amount||0))}</option>`;}).join('');
  openModal('Manually Deduct Advance / Fine',`<div class="mf-form">
   <label class="wide">Member<select name="member_id" required><option value="">Select member</option>${memberOpts}</select></label>
   <label class="wide">Target Project Allocation<select name="worker_payment_id" required><option value="">Select member first</option></select></label>
   <label>Deduction Type<select name="entry_type"><option value="all">Advance + Fine (oldest first)</option><option value="advance">Advance only</option><option value="fine">Fine only</option></select></label>
   <label>Amount to Deduct (BDT)<input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
   <label class="wide">Notes<textarea name="notes" placeholder="Reason for manual adjustment"></textarea></label>
   <div class="wide mf-muted" data-mf-available>Select a member to see available balance.</div>
  </div>`,async modal=>{
   const f=modal.querySelector('.mf-form'),v=n=>{const el=f?.querySelector(`[name="${n}"]`);return el?.value??'';},amount=Number(v('amount'));
   if(!v('member_id')||!v('worker_payment_id'))throw new Error('Select member and target project allocation.');
   if(!Number.isFinite(amount)||amount<=0)throw new Error('Enter a valid deduction amount.');
   const {error}=await supabase.rpc('apply_member_financial_deduction',{p_worker_payment_id:v('worker_payment_id'),p_amount:amount,p_entry_type:v('entry_type'),p_notes:v('notes').trim()||null});
   if(error)throw error;
  });
  const modal=document.querySelector('.mf-modal'),f=modal.querySelector('.mf-form'),member=f.querySelector('[name="member_id"]'),alloc=f.querySelector('[name="worker_payment_id"]'),available=modal.querySelector('[data-mf-available]');
  const update=()=>{alloc.innerHTML='<option value="">Select allocation</option>'+allocationOpts(member.value);available.textContent=`Available advance: ${fmt(balanceFor(member.value,'advance'))} · Fine: ${fmt(balanceFor(member.value,'fine'))} · Combined: ${fmt(balanceFor(member.value))}`;};
  member.onchange=update;
 };
 const render=()=>{
  const allSelected=dashboardMember==='all';
  const selectedMember=allSelected?null:members.find(m=>String(m.member_id)===String(dashboardMember));
  const advance=allSelected?totalFor('advance'):balanceFor(dashboardMember,'advance');
  const fine=allSelected?totalFor('fine'):balanceFor(dashboardMember,'fine');
  const deducted=allSelected
    ? deductions.reduce((n,d)=>n+Number(d.amount||0),0)
    : memberAdjusted(dashboardMember);
  const count=allSelected?activeEntries().length:memberEntryCount(dashboardMember);
  const mem=memberMap(),projectsBy=projectMap();
  root.innerHTML=`<div class="mf-page">
   <section class="mf-hero"><div class="mf-eyebrow">Finance & Admin · Member Ledger</div><h2>Member Advance & Fine Management</h2><p>Record member advances and fines, track outstanding balances and recover them through future project payments.</p></section>
   <section class="mf-section mf-dashboard">
    <div class="mf-section-head mf-dashboard-head">
     <div><h3>Financial Dashboard</h3><div class="mf-muted">${allSelected?'Combined financial position of all members.':`Financial position for ${esc(selectedMember?.full_name||dashboardMember)}.`}</div></div>
     <label class="mf-dashboard-filter"><span>Dashboard Member</span><select id="mf-dashboard-member"><option value="all">All Members</option>${memberOptions()}</select></label>
    </div>
    <div class="mf-kpis">
     <div class="mf-kpi advance"><small>Outstanding Advances</small><strong>${fmt(advance)}</strong></div>
     <div class="mf-kpi fine"><small>Outstanding Fines</small><strong>${fmt(fine)}</strong></div>
     <div class="mf-kpi adjusted"><small>Total Adjusted</small><strong>${fmt(deducted)}</strong></div>
     <div class="mf-kpi count"><small>Open Ledger Entries</small><strong>${count}</strong></div>
    </div>
    ${!allSelected&&selectedMember?`<div class="mf-dashboard-member"><strong>${esc(selectedMember.full_name||'Member')}</strong><span>${esc(selectedMember.member_id)}${selectedMember.status?` · ${esc(selectedMember.status)}`:''}</span><span class="mf-pill">Total Due ${fmt(advance+fine)}</span></div>`:''}
   </section>
   <section class="mf-section"><div class="mf-section-head"><div><h3>Deduction Settings</h3><div class="mf-muted">Automatic deductions run when a new project installment is recorded. Manual deductions remain available to Admin.</div></div><span class="mf-pill ${settings.auto_deduct_enabled?'settled':''}">${settings.auto_deduct_enabled?'Automatic ON':'Automatic OFF'}</span></div>
    <div class="mf-settings"><label class="mf-toggle"><input id="mf-auto-enabled" type="checkbox" ${settings.auto_deduct_enabled?'checked':''}> Enable automatic deduction</label><label class="mf-toggle"><input id="mf-auto-advance" type="checkbox" ${settings.auto_advance?'checked':''}> Deduct advances</label><label class="mf-toggle"><input id="mf-auto-fine" type="checkbox" ${settings.auto_fine?'checked':''}> Deduct fines</label><span class="mf-muted">Priority: Advance first, then Fine</span></div>
   </section>
   <section class="mf-section"><div class="mf-section-head"><div><h3>Member Financial Ledger</h3><div class="mf-muted">All advances, fines, outstanding balances and adjustment history.</div></div><div class="mf-toolbar"><button class="btn primary" id="mf-add-advance">＋ Add Advance</button><button class="btn ghost" id="mf-add-fine">＋ Add Fine</button><button class="btn ghost" id="mf-manual-deduct">⇣ Manual Deduction</button></div></div>
    <div class="mf-toolbar" style="margin-bottom:12px"><select id="mf-member-filter"><option value="all">All Members</option>${memberOptions()}</select><select id="mf-type-filter"><option value="all">All Types</option><option value="advance">Advance</option><option value="fine">Fine</option></select><input id="mf-search" placeholder="Search member, reason or notes..." value="${esc(searchText)}"><button class="btn ghost" id="mf-export">Export CSV</button></div>
    <div class="mf-table-wrap"><table class="mf-table"><thead><tr><th>Date</th><th>Member</th><th>Project</th><th>Type</th><th>Reason</th><th>Original</th><th>Outstanding</th><th>Status</th><th>Actions</th></tr></thead><tbody>${visibleEntries().map(e=>{const m=mem.get(String(e.member_id));const p=projectsBy.get(String(e.project_id));return `<tr><td>${esc(formatDateDisplay(e.entry_date))}</td><td><strong>${esc(m?.full_name||e.member_id)}</strong><div class="mf-muted">${esc(e.member_id)}</div></td><td>${e.project_id?`${esc(p?.project_name||e.project_id)}<div class="mf-muted">${esc(p?.project_code||'')}</div>`:'—'}</td><td><span class="mf-pill ${e.entry_type==='fine'?'fine':''}">${e.entry_type==='fine'?'Fine':'Advance'}</span></td><td>${esc(e.reason||'—')}<div class="mf-muted">${esc(e.notes||'')}</div></td><td>${fmt(e.amount)}</td><td><strong>${fmt(e.outstanding_amount)}</strong></td><td><span class="mf-pill ${Number(e.outstanding_amount)<=0?'settled':''}">${Number(e.outstanding_amount)<=0?'Settled':esc(e.status||'Open')}</span></td><td><div class="mf-row-actions"><button type="button" data-mf-view="${esc(e.entry_id)}">View</button><button type="button" data-mf-edit="${esc(e.entry_id)}">Edit</button><button type="button" class="danger" data-mf-delete="${esc(e.entry_id)}">Delete</button></div></td></tr>`;}).join('')||'<tr><td colspan="9" style="text-align:center;padding:28px;color:#8792a2">No member financial entries found.</td></tr>'}</tbody></table></div>
   </section>
   <section class="mf-section"><div class="mf-section-head"><div><h3>Deduction History</h3><div class="mf-muted">Amounts recovered from project payments, with project and member references.</div></div><span class="mf-pill">${deductions.length} records</span></div>
    <div class="mf-table-wrap"><table class="mf-table"><thead><tr><th>Date</th><th>Member</th><th>Project</th><th>Type</th><th>Mode</th><th>Amount</th><th>Notes</th></tr></thead><tbody>${deductions.map(d=>{const m=mem.get(String(d.member_id)),p=projectsBy.get(String(d.project_id));return `<tr><td>${esc(formatDateTimeDisplay(d.created_at))}</td><td>${esc(m?.full_name||d.member_id)}<div class="mf-muted">${esc(d.member_id)}</div></td><td>${esc(p?.project_name||d.project_id||'—')}<div class="mf-muted">${esc(p?.project_code||'')}</div></td><td><span class="mf-pill ${d.entry_type==='fine'?'fine':''}">${esc(d.entry_type)}</span></td><td>${esc(d.deduction_mode||'—')}</td><td><strong>${fmt(d.amount)}</strong></td><td>${esc(d.notes||'—')}</td></tr>`;}).join('')||'<tr><td colspan="7" style="text-align:center;padding:24px;color:#8792a2">No deductions recorded yet.</td></tr>'}</tbody></table></div>
   </section>
  </div>`;
  $('#mf-dashboard-member').value=dashboardMember;
  $('#mf-dashboard-member').onchange=e=>{dashboardMember=e.target.value;memberFilter=e.target.value;render();};
  $('#mf-add-advance').onclick=()=>addEntry('advance');$('#mf-add-fine').onclick=()=>addEntry('fine');$('#mf-manual-deduct').onclick=openManualDeduction;$('#mf-export').onclick=exportCsv;
  root.querySelectorAll('[data-mf-view]').forEach(btn=>btn.onclick=()=>viewEntry(btn.dataset.mfView));
  root.querySelectorAll('[data-mf-edit]').forEach(btn=>btn.onclick=()=>editEntry(btn.dataset.mfEdit));
  root.querySelectorAll('[data-mf-delete]').forEach(btn=>btn.onclick=()=>voidEntry(btn.dataset.mfDelete));

  $('#mf-member-filter').value=memberFilter;$('#mf-member-filter').onchange=e=>{memberFilter=e.target.value;dashboardMember=e.target.value;render();};
  $('#mf-type-filter').value=entryFilter;$('#mf-type-filter').onchange=e=>{entryFilter=e.target.value;render();};
  $('#mf-search').oninput=e=>{searchText=e.target.value;const pos=e.target.selectionStart;render();const el=$('#mf-search');el.focus();el.setSelectionRange(pos,pos);};
  ['mf-auto-enabled','mf-auto-advance','mf-auto-fine'].forEach(id=>$('#'+id).onchange=async()=>{
   const next={settings_id:true,auto_deduct_enabled:$('#mf-auto-enabled').checked,auto_advance:$('#mf-auto-advance').checked,auto_fine:$('#mf-auto-fine').checked,updated_by:session.user.id,updated_at:new Date().toISOString()};
   const {error}=await supabase.from('member_financial_settings').upsert(next,{onConflict:'settings_id'});if(error){alert(error.message);return;}settings=next;render();
  });
 };
 injectStyle();
 try{await refreshData();render();}catch(error){root.innerHTML=`<div class="notice error"><strong>Member Financials setup required.</strong><br>${esc(error.message)}<br><br>Run <code>sql/member-advance-fine-ledger-upgrade.sql</code> in Supabase SQL Editor, then refresh this page.</div>`;}
}


ensureTeamFlowTableLayoutFixes();
(async()=>{if(!configured){location.href='setup.html';return;}session=await requireSession();if(!session)return;try{profile=await getProfile(session.user.id);}catch(e){document.body.innerHTML=`<main class="auth-card"><h2>Profile not configured</h2><p>Create your profile row in Supabase using the SQL instructions in README.md.</p><button id="out" class="btn primary">Sign out</button></main>`;document.querySelector('#out').onclick=async()=>{await supabase.auth.signOut();location.href='index.html';};return;}const memberAllowedPages=['dashboard','tasks','deliveries','personal_notes','receipts'];if(profile.role!=='admin'&&!memberAllowedPages.includes(page)){location.href='dashboard.html';return;}layout();$('#side-name').textContent=profile.full_name||session.user.email;$('#side-role').textContent=profile.role;$('#user-name').textContent=profile.full_name||session.user.email;$('#avatar').textContent=(profile.full_name||'U').slice(0,1).toUpperCase();try{if(page==='dashboard')await dashboard();else if(page==='reports')await reports();else if(page==='settings')await settings();else if(page==='import')await importPage();else if(page==='receipts')await receipts();else if(page==='member_projects')await memberProjects();else if(page==='payment_credits')await paymentCredits();else if(page==='member_financials')await memberFinancials();else if(page==='personal_notes')await personalNotes();else if(page==='deliveries')await deliveries();else if(page==='project_payments')await projectMemberPayments();else if(page==='projects')await advancedProjects();else if(configs[page])await records();else $('#page-content').innerHTML='<div class="card empty">This section is coming soon.</div>';}catch(e){$('#page-content').innerHTML=`<div class="notice">Could not load data: ${esc(e.message)}. Check that the database tables and access policies are installed.</div>`;}})();

;(()=>{if(document.getElementById('teamflow-projects-premium-style'))return;const s=document.createElement('style');s.id='teamflow-projects-premium-style';s.textContent=`
/* TeamFlow Projects page — premium visual refresh */
#page-content:has(#adv-project-toolbar) > .grid.kpis{gap:14px;margin-bottom:18px}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card{
 position:relative;isolation:isolate;overflow:hidden;min-height:112px;padding:20px 21px 18px;
 border:1px solid #e4eaf3;border-radius:16px;
 background:linear-gradient(145deg,#fff 0%,#f8faff 100%);
 box-shadow:0 8px 22px rgba(24,39,75,.055),0 1px 2px rgba(24,39,75,.035);
 transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease
}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card:before{
 content:"";position:absolute;z-index:-1;right:-25px;top:-35px;width:112px;height:112px;
 border-radius:50%;background:radial-gradient(circle,rgba(59,130,246,.10),rgba(59,130,246,0) 70%)
}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card:after{
 content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#64748b
}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card:nth-child(1):after{background:linear-gradient(180deg,#3b82f6,#1d4ed8)}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card:nth-child(2):after{background:linear-gradient(180deg,#8b5cf6,#6d28d9)}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card:nth-child(3):after{background:linear-gradient(180deg,#10b981,#047857)}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card:nth-child(4):after{background:linear-gradient(180deg,#f59e0b,#ea580c)}
#page-content:has(#adv-project-toolbar) > .grid.kpis > .card:hover{
 transform:translateY(-2px);border-color:#cbd8ea;box-shadow:0 13px 28px rgba(24,39,75,.09)
}
#page-content:has(#adv-project-toolbar) > .grid.kpis .kpi-label{
 color:#718096;font-size:10px;font-weight:800;letter-spacing:.075em;text-transform:uppercase;margin-bottom:10px
}
#page-content:has(#adv-project-toolbar) > .grid.kpis .kpi-value{
 color:#17243b;font-size:24px;font-weight:800;letter-spacing:-.045em;line-height:1.2
}
#page-content:has(#adv-project-toolbar) > .card:has(#adv-project-toolbar){
 overflow:hidden;border:1px solid #e3eaf3;border-radius:17px;
 background:linear-gradient(180deg,#fff 0%,#fcfdff 100%);
 box-shadow:0 10px 28px rgba(24,39,75,.055)
}
#page-content:has(#adv-project-toolbar) > .card:has(#adv-project-toolbar) > .card-head{
 padding:2px 2px 14px;border-bottom:1px solid #edf1f6;margin-bottom:14px
}
#page-content:has(#adv-project-toolbar) > .card:has(#adv-project-toolbar) > .card-head h3{
 color:#18253b;font-size:15px;font-weight:800;letter-spacing:-.02em
}
#adv-project-toolbar{padding:10px 11px;margin:0 0 12px;border:1px solid #e8edf5;border-radius:12px;background:#f8faff}
#adv-project-toolbar .search,#adv-project-toolbar .input{
 border:1px solid #dce4ef!important;border-radius:9px!important;background:#fff!important;
 box-shadow:0 1px 2px rgba(15,23,42,.025);font-size:12px
}
#adv-project-toolbar .search:focus,#adv-project-toolbar .input:focus{
 outline:none;border-color:#7da5f8!important;box-shadow:0 0 0 3px rgba(59,130,246,.12)!important
}
#adv-project-toolbar .btn{
 min-height:38px;padding:0 14px;border-radius:9px;font-size:11px;font-weight:750;
 transition:transform .15s ease,box-shadow .15s ease
}
#adv-project-toolbar .btn:hover{transform:translateY(-1px);box-shadow:0 5px 12px rgba(37,99,235,.10)}
#page-content:has(#adv-project-toolbar) .adv-project-table-wrap{
 overflow-x:auto;overflow-y:visible;max-width:100%;border:1px solid #e9eef5;border-radius:12px;background:#fff;scrollbar-width:thin;scrollbar-color:#aab8ca #edf1f6
}
#page-content:has(#adv-project-toolbar) .adv-project-register-table{
 width:max-content;min-width:1900px;border-collapse:separate;border-spacing:0;table-layout:auto
}
#page-content:has(#adv-project-toolbar) .adv-project-register-table thead th{
 position:sticky;top:0;z-index:1;padding:13px 12px;background:#f7f9fc;color:#7b8798;
 border-bottom:1px solid #e7edf5;font-size:9px;font-weight:800;letter-spacing:.075em;text-transform:uppercase;white-space:nowrap
}
#page-content:has(#adv-project-toolbar) .adv-project-register-table tbody td{
 padding:16px 12px;border-bottom:1px solid #edf1f6;background:#fff;color:#465368;font-size:11px;vertical-align:middle
}
#page-content:has(#adv-project-toolbar) .adv-project-register-table tbody tr:last-child td{border-bottom:0}
#page-content:has(#adv-project-toolbar) .adv-project-register-table tbody tr:hover td{background:#f8fbff}
#page-content:has(#adv-project-toolbar) .adv-project-register-table tbody td:nth-child(2) .adv-cell-scroll{
 color:#26364d;font-weight:700
}
#page-content:has(#adv-project-toolbar) .adv-project-register-table .adv-cell-scroll{
 max-width:100%;scrollbar-color:#aab8ca #edf1f6;scrollbar-width:thin
}
/* Compact action menu: one trigger per project row, full actions in a top-layer popover */
#page-content:has(#adv-project-toolbar) .adv-project-register-table thead th:last-child,
#page-content:has(#adv-project-toolbar) .adv-project-register-table tbody td:last-child{
 width:64px;min-width:64px;max-width:64px;padding:12px 6px!important;text-align:center;
}
#page-content:has(#adv-project-toolbar) .adv-project-action-menu-wrap{display:flex;justify-content:center;align-items:center;width:100%}
#page-content:has(#adv-project-toolbar) .adv-project-actions-trigger{
 width:36px;min-width:36px;height:36px;padding:0!important;border:1px solid #cbd5e1;border-radius:50%;
 background:linear-gradient(145deg,#f8fbff,#e5edf9);color:#203a61;font-size:23px;font-weight:800;line-height:1;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(15,23,42,.10);
}
#page-content:has(#adv-project-toolbar) .adv-project-actions-trigger:hover{background:#dce9fb;border-color:#8ba9d4;color:#18365e;transform:translateY(-1px)}
#page-content:has(#adv-project-toolbar) .adv-project-actions-trigger:focus-visible{outline:3px solid rgba(59,130,246,.22);outline-offset:2px}
/* Dark Premium project action popover */
.adv-project-actions-popover{
 position:fixed;inset:auto;margin:0;padding:9px;width:204px;max-width:calc(100vw - 24px);
 border:1px solid rgba(148,163,184,.28);border-radius:15px;
 background:linear-gradient(155deg,#17243a 0%,#101a2d 58%,#0b1425 100%);
 color:#e8eef9;box-shadow:0 24px 58px rgba(2,8,23,.42),0 5px 16px rgba(2,8,23,.22),inset 0 1px 0 rgba(255,255,255,.07);
 z-index:99999;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
 transform-origin:top right;animation:advProjectMenuIn .16s cubic-bezier(.2,.8,.2,1);
}
@keyframes advProjectMenuIn{from{opacity:0;transform:translateY(-6px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
.adv-project-actions-popover:popover-open{display:flex;flex-direction:column;gap:4px}
.adv-project-actions-popover .adv-project-menu-item{
 width:100%;min-height:39px;padding:8px 10px;border:1px solid transparent;border-radius:9px;
 background:transparent;color:#e5edf9;text-align:left;font:600 12px/1.15 inherit;cursor:pointer;white-space:nowrap;
 display:flex;align-items:center;gap:10px;transition:background .16s ease,border-color .16s ease,transform .16s ease,color .16s ease;
}
.adv-project-actions-popover .adv-project-menu-item span{
 width:27px;height:27px;flex:0 0 27px;display:inline-flex;align-items:center;justify-content:center;
 border-radius:8px;background:rgba(96,165,250,.13);color:#8fc2ff;font-size:14px;
}
.adv-project-actions-popover .adv-project-menu-item:hover{background:rgba(148,163,184,.13);border-color:rgba(148,163,184,.15);transform:translateX(2px);color:#fff}
.adv-project-actions-popover .adv-project-menu-item.warning{color:#f6cf75}
.adv-project-actions-popover .adv-project-menu-item.warning span{color:#fbbf55;background:rgba(245,158,11,.14)}
.adv-project-actions-popover .adv-project-menu-item.danger{color:#fda4af}
.adv-project-actions-popover .adv-project-menu-item.danger span{color:#fb7185;background:rgba(244,63,94,.14)}
.adv-project-menu-divider{height:1px;background:linear-gradient(90deg,transparent,rgba(148,163,184,.25),transparent);margin:4px 3px}
@media(max-width:700px){
 #page-content:has(#adv-project-toolbar) .adv-project-register-table thead th:last-child,
 #page-content:has(#adv-project-toolbar) .adv-project-register-table tbody td:last-child{width:58px;min-width:58px;max-width:58px}
}
#page-content:has(#adv-project-toolbar) #adv-project-count{
 padding:5px 9px;border:1px solid #e4eaf3;border-radius:999px;background:#f7f9fc;color:#64748b;font-size:10px;font-weight:700
}
#page-content:has(#adv-project-toolbar) #adv-project-page-info{color:#7b8798;font-size:11px}
#page-content:has(#adv-project-toolbar) #adv-project-prev,
#page-content:has(#adv-project-toolbar) #adv-project-next{
 min-width:70px;min-height:36px;border-radius:9px
}
@media(max-width:900px){
 #page-content:has(#adv-project-toolbar) > .grid.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
 #page-content:has(#adv-project-toolbar) > .grid.kpis > .card{min-height:96px;padding:16px}
}
@media(max-width:520px){
 #page-content:has(#adv-project-toolbar) > .grid.kpis{grid-template-columns:1fr}
 #page-content:has(#adv-project-toolbar) > .grid.kpis > .card{min-height:82px}
 #adv-project-toolbar{gap:8px!important}
}
`;document.head.appendChild(s)})();
;(()=>{if(document.getElementById('teamflow-deliveries-premium-style'))return;const s=document.createElement('style');s.id='teamflow-deliveries-premium-style';s.textContent=`
/* TeamFlow Deliveries — premium page refresh */
body.teamflow-deliveries-premium #page-content{
 --delivery-ink:#17243b;--delivery-muted:#718096;--delivery-line:#e5ebf3;
}
body.teamflow-deliveries-premium #page-content>.notice{
 position:relative;padding:15px 18px 15px 48px;margin:0 0 18px;border:1px solid #f0dfad;
 border-radius:13px;background:linear-gradient(110deg,#fffaf0 0%,#fffdf7 55%,#fff 100%);
 color:#80652b;font-size:11px;line-height:1.65;box-shadow:0 5px 16px rgba(146,112,35,.045)
}
body.teamflow-deliveries-premium #page-content>.notice:before{
 content:"i";position:absolute;left:17px;top:50%;transform:translateY(-50%);
 width:21px;height:21px;display:grid;place-items:center;border-radius:50%;
 background:#fff0c9;color:#9a741e;font-weight:800;font-size:12px
}
body.teamflow-deliveries-premium #page-content>.grid.kpis{
 gap:15px;margin:0 0 19px
}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card{
 position:relative;isolation:isolate;overflow:hidden;min-height:106px;padding:20px 22px;
 border:1px solid #e4eaf3;border-radius:16px;
 background:linear-gradient(145deg,#fff 0%,#f9fbff 100%);
 box-shadow:0 8px 24px rgba(25,42,70,.055),0 1px 2px rgba(25,42,70,.025);
 transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease
}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card:before{
 content:"";position:absolute;z-index:-1;right:-26px;top:-42px;width:118px;height:118px;
 border-radius:50%;background:radial-gradient(circle,rgba(59,130,246,.11),rgba(59,130,246,0) 70%)
}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card:after{
 content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#64748b
}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card:nth-child(1):after{background:linear-gradient(180deg,#3b82f6,#1d4ed8)}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card:nth-child(2):after{background:linear-gradient(180deg,#8b5cf6,#6d28d9)}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card:nth-child(3):after{background:linear-gradient(180deg,#10b981,#047857)}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card:nth-child(4):after{background:linear-gradient(180deg,#f59e0b,#ea580c)}
body.teamflow-deliveries-premium #page-content>.grid.kpis>.card:hover{
 transform:translateY(-2px);border-color:#cbd8ea;box-shadow:0 14px 30px rgba(25,42,70,.09)
}
body.teamflow-deliveries-premium #page-content>.grid.kpis .kpi-label{
 color:#778499;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;margin-bottom:11px
}
body.teamflow-deliveries-premium #page-content>.grid.kpis .kpi-value{
 color:#17243b;font-size:27px;font-weight:850;letter-spacing:-.045em;line-height:1.15
}
body.teamflow-deliveries-premium #page-content>.card:has(.delivery-project-summary-table),
body.teamflow-deliveries-premium #page-content>.card:has(.empty){
 overflow:hidden;border:1px solid #e3eaf3;border-radius:17px;
 background:linear-gradient(180deg,#fff 0%,#fcfdff 100%);
 box-shadow:0 10px 30px rgba(24,39,75,.06)
}
body.teamflow-deliveries-premium #page-content>.card:has(.delivery-project-summary-table)>.card-head{
 padding:3px 3px 15px;margin-bottom:14px;border-bottom:1px solid #edf1f6
}
body.teamflow-deliveries-premium #page-content>.card .card-head h3{
 color:#1b2a41;font-size:14px;font-weight:800;letter-spacing:-.02em
}
body.teamflow-deliveries-premium #page-content>.card .card-head>span{
 padding:5px 9px;border:1px solid #e5ebf3;border-radius:999px;background:#f7f9fc;
 color:#718096;font-size:10px;font-weight:750
}
body.teamflow-deliveries-premium #page-content .toolbar:has(#delivery-list-search){
 padding:10px 11px;margin:0 0 12px;border:1px solid #e8edf5;border-radius:12px;background:#f8faff
}
body.teamflow-deliveries-premium #page-content #delivery-list-search,
body.teamflow-deliveries-premium #page-content #delivery-list-size{
 border:1px solid #dce4ef!important;border-radius:9px!important;background:#fff!important;
 box-shadow:0 1px 2px rgba(15,23,42,.025);font-size:12px
}
body.teamflow-deliveries-premium #page-content #delivery-list-search:focus,
body.teamflow-deliveries-premium #page-content #delivery-list-size:focus{
 outline:none;border-color:#7da5f8!important;box-shadow:0 0 0 3px rgba(59,130,246,.12)!important
}
body.teamflow-deliveries-premium #page-content .delivery-project-summary-table{
 width:100%;border-collapse:separate;border-spacing:0;min-width:1050px
}
body.teamflow-deliveries-premium #page-content .delivery-project-summary-table thead th{
 position:sticky;top:0;z-index:1;padding:13px 12px;background:#f7f9fc;color:#7b8798;
 border-bottom:1px solid #e7edf5;font-size:9px;font-weight:800;letter-spacing:.075em;text-transform:uppercase;white-space:nowrap
}
body.teamflow-deliveries-premium #page-content .delivery-project-summary-table tbody td{
 padding:16px 12px;border-bottom:1px solid #edf1f6;background:#fff;color:#465368;font-size:11px;vertical-align:middle
}
body.teamflow-deliveries-premium #page-content .delivery-project-summary-table tbody tr:last-child td{border-bottom:0}
body.teamflow-deliveries-premium #page-content .delivery-project-summary-table tbody tr:hover td{background:#f8fbff}
body.teamflow-deliveries-premium #page-content .delivery-project-summary-table .delivery-project-name{
 color:#26364d;font-weight:750
}
body.teamflow-deliveries-premium #page-content .delivery-project-summary-table .delivery-submission-count{
 display:inline-grid;place-items:center;min-width:25px;height:25px;padding:0 6px;border-radius:8px;
 background:#eef4ff;color:#3267c8;font-weight:800
}
body.teamflow-deliveries-premium #page-content [data-manage-delivery-project]{
 min-height:38px;padding:0 15px;border-radius:9px;font-size:11px;font-weight:750;
 box-shadow:0 4px 10px rgba(37,99,235,.12)
}
body.teamflow-deliveries-premium #page-content .toolbar:has(#delivery-list-info){
 padding-top:13px;border-top:1px solid #edf1f6
}
body.teamflow-deliveries-premium #page-content #delivery-list-info{color:#7b8798;font-size:11px}
body.teamflow-deliveries-premium #page-content #delivery-list-prev,
body.teamflow-deliveries-premium #page-content #delivery-list-next{
 min-width:74px;min-height:36px;border-radius:9px
}
body.teamflow-deliveries-premium #page-content>.card:has(>.empty){
 min-height:165px;display:flex;flex-direction:column;justify-content:flex-start
}
body.teamflow-deliveries-premium #page-content>.card>.empty{
 min-height:105px;display:flex;align-items:center;justify-content:center;text-align:center;
 padding:24px;color:#778499;font-size:12px;line-height:1.7;
 background:radial-gradient(ellipse at center,rgba(59,130,246,.045),transparent 68%)
}
@media(max-width:900px){
 body.teamflow-deliveries-premium #page-content>.grid.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
 body.teamflow-deliveries-premium #page-content>.grid.kpis>.card{min-height:94px;padding:16px}
}
@media(max-width:520px){
 body.teamflow-deliveries-premium #page-content>.grid.kpis{grid-template-columns:1fr}
 body.teamflow-deliveries-premium #page-content>.grid.kpis>.card{min-height:82px}
}
`;document.head.appendChild(s)})();


(()=>{
 const s=document.createElement('style');s.id='teamflow-personal-notes-style';
 s.textContent=`
 #page-content .pn-hero{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:24px 26px;margin-bottom:16px;border:1px solid #e3eaf4;border-radius:18px;background:linear-gradient(120deg,#fff 0%,#f3f7ff 55%,#f4fbf8 100%);box-shadow:0 10px 28px rgba(25,45,80,.045)}
 #page-content .pn-eyebrow{font-size:9px;font-weight:850;letter-spacing:.13em;color:#3978d8}
 #page-content .pn-hero h2{margin:7px 0 5px;color:#17243a;font-size:23px;letter-spacing:-.035em}
 #page-content .pn-hero p,#page-content .pn-list-head p,#page-content .pn-editor-head p{margin:0;color:#778499;font-size:12px}
 #page-content .pn-count{display:flex;align-items:center;gap:10px;padding:11px 15px;border:1px solid #dfe8f5;border-radius:13px;background:rgba(255,255,255,.82);color:#6e7d91;font-size:11px}
 #page-content .pn-count strong{font-size:23px;color:#2563c8}
 #page-content .pn-editor,#page-content .pn-list{padding:20px 22px;margin-bottom:16px;border:1px solid #e4eaf2;border-radius:17px;background:linear-gradient(180deg,#fff,#fcfdff);box-shadow:0 8px 24px rgba(25,45,80,.045)}
 #page-content .pn-editor-head,#page-content .pn-list-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}
 #page-content .pn-editor-head h3,#page-content .pn-list-head h3{margin:0 0 4px;font-size:14px;font-weight:800;color:#1c2b42}
 #page-content .pn-editor-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#eaf2ff,#e8f8f2);color:#2767c5;font-size:19px}
 #page-content .pn-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:13px}
 #page-content .pn-editor form>label{display:block;margin:0 0 13px;color:#5f6e82;font-size:11px;font-weight:750}
 #page-content .pn-editor input:not([type=checkbox]),#page-content .pn-editor textarea,#page-content .pn-toolbar input{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:11px 12px;border:1px solid #dfe6ef;border-radius:10px;background:#fff;color:#23334b;font:inherit;font-size:12px;outline:none}
 #page-content .pn-editor input:focus,#page-content .pn-editor textarea:focus,#page-content .pn-toolbar input:focus{border-color:#83aaf3;box-shadow:0 0 0 3px rgba(59,130,246,.1)}
 #page-content .pn-editor textarea{resize:vertical;line-height:1.6}
 #page-content .pn-editor .pn-pin{display:flex;align-items:center;gap:8px;font-weight:600}
 #page-content .pn-form-actions{display:flex;gap:8px;justify-content:flex-end}
 #page-content .pn-list-head{margin-bottom:13px}
 #page-content .pn-total{padding:5px 10px;border-radius:999px;background:#eff5ff;color:#3970c5;font-size:10px;font-weight:800}
 #page-content .pn-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px;margin-bottom:14px;border:1px solid #e8edf5;border-radius:12px;background:#f8faff}
 #page-content .pn-toolbar input{max-width:440px;margin:0;background:#fff}
 #page-content .pn-secure{color:#7a899b;font-size:10px;white-space:nowrap}
 #page-content .pn-toolbar-right{display:flex;align-items:center;gap:14px}
 #page-content .pn-rows-label{display:flex;align-items:center;gap:7px;color:#64748b;font-size:11px;font-weight:700;white-space:nowrap}
 #page-content .pn-rows-label select{padding:8px 10px;border:1px solid #dfe6ef;border-radius:9px;background:#fff;color:#26364d;font:inherit}
 #page-content .pn-bulkbar{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:10px 12px;border:1px solid #e7edf6;border-radius:12px;background:#fbfcff}
 #page-content .pn-select-all,#page-content .pn-select-one{display:inline-flex;align-items:center;gap:7px;color:#52647b;font-size:11px;font-weight:700}
 #page-content .pn-select-one input,#page-content .pn-select-all input{accent-color:#356fe0;width:15px;height:15px}
 #page-content .pn-selected-count{margin-right:auto;color:#778499;font-size:11px}
 #page-content .pn-bulk-delete:disabled{opacity:.45;cursor:not-allowed}
 #page-content .pn-pagination{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;padding-top:13px;border-top:1px solid #edf1f6;color:#7b8798;font-size:11px}
 #page-content .pn-pagination>div{display:flex;gap:7px}
 #page-content .pn-pagination button:disabled{opacity:.4;cursor:not-allowed}
 #page-content .pn-note-top{justify-content:flex-start;flex-wrap:wrap}
 body .pn-modal-backdrop{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(15,27,47,.58);backdrop-filter:blur(5px)}
 body .pn-modal{width:min(680px,100%);max-height:min(82vh,760px);overflow:auto;padding:24px;border:1px solid #e2e9f3;border-radius:20px;background:linear-gradient(160deg,#fff,#f9fbff);box-shadow:0 24px 80px rgba(7,18,38,.28)}
 body .pn-modal header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding-bottom:17px;border-bottom:1px solid #e9eef5}
 body .pn-modal h3{margin:11px 0 5px;color:#1b2940;font-size:20px;overflow-wrap:anywhere}
 body .pn-modal header p{margin:0;color:#8793a4;font-size:11px}
 body .pn-modal-content{padding:22px 2px;min-height:100px;color:#40516a;font-size:13px;line-height:1.85;overflow-wrap:anywhere;white-space:normal}
 body .pn-modal footer{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;border-top:1px solid #e9eef5}
 #page-content .pn-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
 #page-content .pn-note{min-width:0;padding:16px;border:1px solid #e4eaf2;border-radius:14px;background:linear-gradient(150deg,#fff,#fbfcff);box-shadow:0 4px 14px rgba(25,45,80,.035)}
 #page-content .pn-note.is-pinned{border-color:#e8d8a8;background:linear-gradient(145deg,#fffdf6,#fff)}
 #page-content .pn-note-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
 #page-content .pn-category,#page-content .pn-pin-label{padding:4px 8px;border-radius:999px;background:#eef4ff;color:#4b6fae;font-size:9px;font-weight:800}
 #page-content .pn-pin-label{background:#fff5d9;color:#a77818}
 #page-content .pn-note h4{margin:12px 0 7px;color:#1d2b41;font-size:14px;overflow-wrap:anywhere}
 #page-content .pn-note-content{min-height:62px;margin:0;color:#627187;font-size:11px;line-height:1.7;white-space:normal;overflow-wrap:anywhere}
 #page-content .pn-note-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:14px;padding-top:11px;border-top:1px solid #edf1f6}
 #page-content .pn-note-footer time{color:#8995a5;font-size:9px}
 #page-content .pn-note-footer>div{display:flex;gap:5px}
 #page-content .pn-note-footer .btn{padding:6px 9px;font-size:10px}
 #page-content .pn-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:160px;text-align:center;color:#7c899a}
 #page-content .pn-empty>span{display:grid;place-items:center;width:42px;height:42px;margin-bottom:10px;border-radius:14px;background:#eff5ff;color:#3978d8;font-size:20px}
 #page-content .pn-empty strong{color:#304057;font-size:13px}
 #page-content .pn-empty p{font-size:11px}
 @media(max-width:1000px){#page-content .pn-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:650px){#page-content .pn-hero{align-items:flex-start;padding:18px 15px}#page-content .pn-hero h2{font-size:20px}#page-content .pn-count{flex-direction:column;gap:2px;padding:8px 11px}#page-content .pn-editor,#page-content .pn-list{padding:15px 12px}#page-content .pn-form-grid,#page-content .pn-grid{grid-template-columns:1fr}#page-content .pn-toolbar{align-items:stretch;flex-direction:column}#page-content .pn-toolbar input{max-width:none}#page-content .pn-toolbar-right{justify-content:space-between;flex-wrap:wrap}#page-content .pn-bulkbar{flex-wrap:wrap}#page-content .pn-pagination{align-items:flex-start;flex-direction:column}body .pn-modal{padding:18px}#page-content .pn-secure{white-space:normal}}

 /* Premium Personal Notes refresh */
 #page-content:has(.pn-hero){max-width:1500px;margin-inline:auto}
 #page-content .pn-hero{position:relative;isolation:isolate;overflow:hidden;min-height:132px;padding:27px 30px;border:1px solid #dce6f5;border-radius:22px;background:linear-gradient(115deg,#101f3d 0%,#1b3766 48%,#2864a8 100%);box-shadow:0 16px 36px rgba(17,39,77,.16)}
 #page-content .pn-hero:after{content:"";position:absolute;z-index:-1;right:5%;top:-110px;width:300px;height:300px;border:1px solid rgba(255,255,255,.13);border-radius:50%;box-shadow:0 0 0 35px rgba(255,255,255,.035),0 0 0 75px rgba(255,255,255,.025)}
 #page-content .pn-eyebrow{display:inline-flex;align-items:center;gap:7px;color:#a9caff;font-size:9px;font-weight:850;letter-spacing:.16em}
 #page-content .pn-eyebrow:before{content:"✦";font-size:12px;color:#f6cb72}
 #page-content .pn-hero h2{margin:9px 0 6px;color:#fff;font-size:26px;font-weight:850;letter-spacing:-.04em}
 #page-content .pn-hero p{color:#d1def2;font-size:12px}
 #page-content .pn-count{position:relative;z-index:1;min-width:112px;justify-content:center;padding:13px 17px;border:1px solid rgba(255,255,255,.25);border-radius:16px;background:rgba(255,255,255,.12);backdrop-filter:blur(12px);color:#e7efff}
 #page-content .pn-count strong{color:#fff;font-size:27px;line-height:1}
 #page-content .pn-editor,#page-content .pn-list{padding:23px 25px;margin-bottom:18px;border:1px solid #e1e8f2;border-radius:20px;background:linear-gradient(180deg,#fff 0%,#fbfcff 100%);box-shadow:0 12px 30px rgba(20,39,72,.065),0 2px 5px rgba(20,39,72,.025)}
 #page-content .pn-editor{border-top:3px solid #477ce3}
 #page-content .pn-list{border-top:3px solid #16a37b}
 #page-content .pn-editor-head h3,#page-content .pn-list-head h3{font-size:16px;letter-spacing:-.02em}
 #page-content .pn-editor-head p,#page-content .pn-list-head p{font-size:12px}
 #page-content .pn-editor-icon{width:44px;height:44px;border-radius:14px;background:linear-gradient(145deg,#e8f0ff,#e6f8f3);box-shadow:inset 0 1px 0 #fff,0 5px 12px rgba(44,94,160,.08);font-size:21px}
 #page-content .pn-form-grid{gap:16px}
 #page-content .pn-editor form>label{margin-bottom:15px;color:#42536b;font-size:11px;font-weight:800}
 #page-content .pn-editor input:not([type=checkbox]),#page-content .pn-editor textarea{margin-top:7px;padding:13px 14px;border:1px solid #dce5f0;border-radius:12px;background:#fbfcff;font-size:12px;transition:border-color .18s,box-shadow .18s,background .18s}
 #page-content .pn-editor input:not([type=checkbox]):focus,#page-content .pn-editor textarea:focus{background:#fff;border-color:#7da5ef;box-shadow:0 0 0 4px rgba(59,112,220,.10)}
 #page-content .pn-editor textarea{min-height:130px;line-height:1.75}
 #page-content .pn-editor .pn-pin{display:flex!important;align-items:center!important;justify-content:flex-start!important;width:max-content;max-width:100%;gap:9px;margin:2px 0 0!important;padding:10px 13px;border:1px solid #e4eaf3;border-radius:11px;background:#f7f9fd;color:#53647b;font-size:11px;font-weight:700}
 #page-content .pn-editor .pn-pin input{width:16px;height:16px;margin:0;accent-color:#356fe0}
 #page-content .pn-form-actions{display:flex;align-items:center;gap:9px;justify-content:flex-end;margin-top:13px;padding-top:14px;border-top:1px solid #edf1f6}
 #page-content .pn-form-actions .btn{min-height:40px;padding:10px 18px;border-radius:11px;font-size:11px;font-weight:800;box-shadow:0 5px 12px rgba(45,99,206,.14)}
 #page-content .pn-list-head{margin-bottom:16px}
 #page-content .pn-total{padding:7px 11px;border:1px solid #dce8fb;border-radius:999px;background:#f0f6ff;color:#3267bb;font-size:10px}
 #page-content .pn-toolbar{padding:12px 13px;margin-bottom:12px;border:1px solid #e3eaf3;border-radius:14px;background:linear-gradient(110deg,#f7f9fd,#fbfcff)}
 #page-content .pn-toolbar input{max-width:520px;min-height:42px;padding:11px 14px;border-radius:11px}
 #page-content .pn-toolbar-right{gap:16px}
 #page-content .pn-rows-label select{min-width:66px;min-height:36px;padding:7px 10px;border-radius:10px;font-weight:800}
 #page-content .pn-secure{display:inline-flex;align-items:center;gap:5px;padding:7px 10px;border:1px solid #e5ebf3;border-radius:9px;background:#fff}
 #page-content .pn-bulkbar{min-height:44px;padding:10px 13px;border:1px solid #e3eaf3;border-radius:13px;background:#fff;box-shadow:0 3px 10px rgba(20,39,72,.025)}
 #page-content .pn-bulk-delete{min-height:35px;padding:8px 13px;border-radius:10px;font-size:10px;font-weight:800}
 #page-content .pn-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
 #page-content .pn-note{position:relative;display:flex;flex-direction:column;min-height:205px;padding:18px;border:1px solid #e1e8f2;border-radius:17px;background:linear-gradient(150deg,#fff 0%,#f9fbff 100%);box-shadow:0 7px 18px rgba(24,43,76,.045);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
 #page-content .pn-note:hover{transform:translateY(-3px);border-color:#cbdaf0;box-shadow:0 14px 28px rgba(24,43,76,.09)}
 #page-content .pn-note.is-pinned{border-color:#ecd99e;background:linear-gradient(145deg,#fffdf6,#fff)}
 #page-content .pn-note-top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:25px}
 #page-content .pn-select-one{font-size:10px}
 #page-content .pn-category,#page-content .pn-pin-label{padding:5px 9px;border:1px solid #e0e9f7;border-radius:999px;background:#f0f5ff;color:#426cae;font-size:9px;font-weight:850}
 #page-content .pn-pin-label{border-color:#f4e5b7;background:#fff7df;color:#9b711c}
 #page-content .pn-note h4{margin:15px 0 8px;color:#1c2b42;font-size:15px;font-weight:850;letter-spacing:-.02em}
 #page-content .pn-note-content{display:-webkit-box;min-height:66px;margin:0;color:#64748b;font-size:11px;line-height:1.8;overflow:hidden;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:4}
 #page-content .pn-note-footer{margin-top:auto;padding-top:14px;border-top:1px solid #eaf0f6}
 #page-content .pn-note-footer time{font-size:9px;white-space:nowrap}
 #page-content .pn-note-footer>div{gap:6px}
 #page-content .pn-note-footer .btn{min-height:31px;padding:7px 11px;border-radius:9px;font-size:10px;font-weight:800}
 #page-content .pn-note-footer .pn-view{box-shadow:0 4px 9px rgba(45,99,206,.12)}
 #page-content .pn-pagination{padding-top:16px;font-size:11px}
 body .pn-modal{border-radius:22px;box-shadow:0 28px 90px rgba(7,18,38,.32)}
 body .pn-modal-content{font-size:13px;line-height:1.9}
 #page-content .pn-note-top{justify-content:flex-start;flex-wrap:wrap}
 #page-content .pn-status{display:inline-flex;align-items:center;justify-content:center;padding:5px 10px;border-radius:999px;font-size:9px;font-weight:900;letter-spacing:.02em;border:1px solid transparent}
 #page-content .pn-status.pending{color:#a66a08;background:#fff7e5;border-color:#f5dfad}
 #page-content .pn-status.done{color:#087b59;background:#e8f8f1;border-color:#bdebd8}
 #page-content .pn-note.is-done{background:linear-gradient(150deg,#fbfefc,#f6fbf8);border-color:#dcefe5}
 #page-content .pn-note.is-done h4{color:#526477}
 #page-content .pn-note-footer>div{flex-wrap:wrap;justify-content:flex-end}
 #page-content .pn-note-footer .pn-toggle-status{font-weight:900}
 #page-content .pn-note-footer .pn-toggle-status.success{background:linear-gradient(135deg,#0f9b72,#087b59);color:#fff;border-color:#0f9b72}
 #page-content .pn-note-footer .pn-toggle-status.ghost{background:#fff7e5;color:#9a670d;border:1px solid #f2dfb5}
 @media(max-width:1000px){#page-content .pn-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:650px){
  #page-content .pn-hero{align-items:center;text-align:center;flex-direction:column;padding:23px 17px;gap:14px}
  #page-content .pn-hero h2{font-size:22px}
  #page-content .pn-count{flex-direction:row;gap:9px;min-width:0;padding:9px 15px}
  #page-content .pn-editor,#page-content .pn-list{padding:17px 13px;border-radius:17px}
  #page-content .pn-editor-head,#page-content .pn-list-head{align-items:center}
  #page-content .pn-form-grid,#page-content .pn-grid{grid-template-columns:1fr}
  #page-content .pn-editor textarea{min-height:115px}
  #page-content .pn-editor .pn-pin{width:100%;box-sizing:border-box}
  #page-content .pn-form-actions{justify-content:stretch}
  #page-content .pn-form-actions .btn{flex:1}
  #page-content .pn-toolbar{gap:10px}
  #page-content .pn-toolbar-right{justify-content:space-between;flex-wrap:wrap}
  #page-content .pn-bulkbar{gap:9px}
  #page-content .pn-selected-count{margin-right:0}
  #page-content .pn-bulk-delete{margin-left:auto}
  #page-content .pn-note{min-height:185px;padding:16px}
  #page-content .pn-note-top{justify-content:space-between}
  #page-content .pn-note h4,#page-content .pn-note-content{text-align:center}
  #page-content .pn-note-footer{align-items:center;flex-direction:column}
  #page-content .pn-note-footer>div{width:100%}
  #page-content .pn-note-footer .btn{flex:1}
  #page-content .pn-pagination{align-items:center;flex-direction:column;text-align:center}
  body .pn-modal{padding:18px}
 }

 `;
 document.head.appendChild(s);
})();


/* Action-column hover polish only — preserves layout, labels and click handlers. */
(()=>{
 if(document.getElementById('teamflow-action-hover-polish'))return;
 const style=document.createElement('style');
 style.id='teamflow-action-hover-polish';
 style.textContent=`
  /* Table Action buttons: refined color, lift and focus feedback. */
  #page-content .table-wrap table tbody td:last-child button,
  #page-content .table-wrap table tbody td:last-child a.btn,
  #page-content .adv-project-register-table tbody td:last-child .adv-project-actions-trigger{
   transition:background .18s ease,border-color .18s ease,color .18s ease,box-shadow .18s ease,transform .18s ease;
   -webkit-tap-highlight-color:transparent;
  }
  #page-content .table-wrap table tbody td:last-child button:hover,
  #page-content .table-wrap table tbody td:last-child a.btn:hover{
   transform:translateY(-2px);
   background:linear-gradient(135deg,#eaf2ff 0%,#dbeafe 100%);
   border-color:#93b4ef;
   color:#1d4ed8;
   box-shadow:0 7px 16px rgba(37,99,235,.16),inset 0 1px 0 rgba(255,255,255,.85);
  }
  #page-content .table-wrap table tbody td:last-child button.btn.primary:hover,
  #page-content .table-wrap table tbody td:last-child a.btn.primary:hover{
   background:linear-gradient(135deg,#4f8df8 0%,#2458d3 100%);
   border-color:#2458d3;color:#fff;
   box-shadow:0 8px 18px rgba(37,99,235,.28),inset 0 1px 0 rgba(255,255,255,.2);
  }
  #page-content .table-wrap table tbody td:last-child button.btn.danger:hover,
  #page-content .table-wrap table tbody td:last-child button.danger:hover,
  #page-content .table-wrap table tbody td:last-child a.btn.danger:hover{
   background:linear-gradient(135deg,#fff0f2 0%,#ffe0e5 100%);
   border-color:#f2a8b5;color:#be123c;
   box-shadow:0 7px 16px rgba(225,29,72,.14);
  }
  #page-content .table-wrap table tbody td:last-child button:active,
  #page-content .table-wrap table tbody td:last-child a.btn:active{
   transform:translateY(0) scale(.98);box-shadow:0 2px 6px rgba(15,23,42,.10);
  }
  #page-content .table-wrap table tbody td:last-child button:focus-visible,
  #page-content .table-wrap table tbody td:last-child a.btn:focus-visible{
   outline:3px solid rgba(59,130,246,.24);outline-offset:2px;
  }
  /* Dark Premium project menu: each action gets a subtle semantic hover tint. */
  .adv-project-actions-popover .adv-project-menu-item:not(.warning):not(.danger):hover{
   background:linear-gradient(100deg,rgba(59,130,246,.22),rgba(96,165,250,.10));
   border-color:rgba(96,165,250,.24);color:#dbeafe;
   box-shadow:inset 3px 0 0 #60a5fa;
  }
  .adv-project-actions-popover .adv-project-menu-item.warning:hover{
   background:linear-gradient(100deg,rgba(245,158,11,.20),rgba(245,158,11,.08));
   border-color:rgba(251,191,36,.22);color:#fde68a;
   box-shadow:inset 3px 0 0 #fbbf24;
  }
  .adv-project-actions-popover .adv-project-menu-item.danger:hover{
   background:linear-gradient(100deg,rgba(244,63,94,.20),rgba(244,63,94,.08));
   border-color:rgba(251,113,133,.22);color:#fecdd3;
   box-shadow:inset 3px 0 0 #fb7185;
  }
  .adv-project-actions-popover .adv-project-menu-item:hover span{
   transform:scale(1.06);transition:transform .18s ease,background .18s ease,color .18s ease;
  }
  @media(prefers-reduced-motion:reduce){
   #page-content .table-wrap table tbody td:last-child button,
   #page-content .table-wrap table tbody td:last-child a.btn,
   .adv-project-actions-popover .adv-project-menu-item{transition:none!important}
  }
 `;
 document.head.appendChild(style);
})();


/* Rootlet Square IT: change ONLY the left sidebar (Area A) to #EAF2FF. */
(function rootletSidebarOnlyBackground(){
  const css = `
    html body .shell > aside#sidebar.sidebar,
    html body aside#sidebar.sidebar,
    html body .sidebar#sidebar {
      background: #EAF2FF !important;
      background-color: #EAF2FF !important;
      color: #172B4D !important;
    }
    html body #sidebar .nav-label,
    html body #sidebar .side-bottom {
      color: #526783 !important;
    }
    html body #sidebar .nav a {
      color: #263B5B !important;
      background: transparent;
    }
    html body #sidebar .nav a.active {
      color: #FFFFFF !important;
      background: #1D4ED8 !important;
    }
    html body #sidebar .nav a:hover:not(.active) {
      color: #123A80 !important;
      background: #D8E6FF !important;
    }
    html body #sidebar .brand {
      border: 1px solid #C7D8F5;
    }
  `;
  let style = document.getElementById('rootlet-sidebar-only-background-fix');
  if (!style) {
    style = document.createElement('style');
    style.id = 'rootlet-sidebar-only-background-fix';
    document.head.appendChild(style);
  }
  style.textContent = css;
})();


/* Rootlet Square IT — browser title and favicon */
(function setRootletBrowserBranding(){
  const apply = () => {
    document.title = 'Rootlet Square IT';
    const iconHref = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEIElEQVR42u2bz27cVBSHv3OuPdP8QWlLBRQEIqii3SDEAoFYdIXEhlcAHgCxYIvEggWIDRKoG1TBA7CDBQJ2sClC6iMgpQIRmgIRUknIZOx7WFxPMmE8xnYn2DNjS9bMxJad+91zf/d3zrXFzIwl3pQl3zoAyw4gmnbAGyyKOoiAypRjyy6CExFgFoht7aTc+iVFYpnbSBABG8Ljjzg2H9SjthUCSD1EDj755oD3rt2F8wqpADJ/BBywa7z1xjrvvrpy1LZSGtCPBV1T4lUlSZlLAJGD4QD6cQ0RNAPvJdvncwh4Ae+LxbxgGpzTsO98QAegA9ABmIUVrmw62miEmDQ+pwbAt9AtegPzYKcPQIjFUPGYGYgF/ibZ92Z+R6J4TYhITweAZJSdMz5/e51LF4OV1hGAY1vVzG8BnxoPnAvNdHpKESDAlUdjnnio3Zqapwcz04C/Dw1vISK0TYqYZYDTxHBmAHSs6NAqANL5gA5AB6AD0AHoAHQATjsZqpWs+P8niVKd7k0aBaDafAhGTfW8KnxxY8C3Nw+IVyGxUIQVC+bNJEtpjn4bJoaYICY5x/PO92iivPLSKk9vRrk2vRkAFnr+65spH396APe7UMMepbSj5E6yxM4ATUPrvGTSJSePj58PQAo9D78JvTNRAOBBXYuGwH0rnuicI96ISNKsJeKL6jtj6W6OeJhkH4FI7CKGiWelJ20VQSHxgngfVp9qJVE29S+CkaTg2zoLnIhhkXLnZ70cIsVPNN2ySCnLUhsHYFKjx61geJSJkdZEABXj3v51uk5cSyreodEIMBkVUJfUCpukYXpb2lzANOzLCkDQGiK4QMmQ1Hz4qLDoKuGBiLKXbnYWkDRYVlz5UWOQHlrxLBkJUU+QaY6xPdOgVhuFBit9ZfMxYXI1KMBRhZ0/En7fSYg2+jjRQgjNAjAt7QOcQrJvPPWk8v0HGyHEZbLzBbizO+T9z/a5/hUc/GWFJrN5H1BRNkUSVA3nApTxPco+L16I+ej1DW58uMbVF+AwaWkEHPuAChqAhpFdlD5kS3TPXIr47tpZtncDAOfaOAQq+gDJ0p1CiyvgZFR4ER4+L1PPX2gfoMpRtCyUD6icarVVBI99QJWZcLYR03A9QBv/F5pPhir2qFl4DGdB0uGKGmBGHIHT8A7DLBZVpgIQyRYuSu717p6izpe6vgDRGWHrJ/jyh/3C1Z6ZZIODoeH3PIO+HOuU5dSZTDh09XpjMBD8Hgx69p9aOHpl4dc7KS+/uceLVwe889o6z12OUSlZU82fiU7ORSOHdet2ytZ2ikRj7c4DkNXhnr0csdaXnBQlfxyLwI/bnp9vp0hcPn0VCXf8867nwlnh+Stx7uNvtQEs2zaz1+bq9MK9vpon3IP+dBHQCiPUAegANL39A2nmmS7WX9APAAAAAElFTkSuQmCC';
    let icon = document.querySelector('link[rel~="icon"]');
    if (!icon) {
      icon = document.createElement('link');
      icon.rel = 'icon';
      document.head.appendChild(icon);
    }
    icon.type = 'image/png';
    icon.href = iconHref;
    icon.sizes = '64x64';
    let shortcut = document.querySelector('link[rel="shortcut icon"]');
    if (!shortcut) {
      shortcut = document.createElement('link');
      shortcut.rel = 'shortcut icon';
      shortcut.href = iconHref;
      document.head.appendChild(shortcut);
    } else {
      shortcut.href = iconHref;
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply, { once: true });
  } else {
    apply();
  }
})();
