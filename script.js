const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DEPTS=['Computer Science','Information Tech','Electronics & Comm','Electrical Eng'];
const SHORT=['CS','IT','ECE','EE'],DCOL=['#a78bfa','#60a5fa','#34d399','#fbbf24'];
const SEMS=['1st','2nd','3rd','4th','5th','6th','7th','8th'].map(x=>x+' Sem');
const SEED=[
 ['CS-2024-001','Aarav Patel','aarav.patel@univ.edu',0,5,9.42,95,'Paid'],
 ['CS-2024-014','Priya Sharma','priya.s@univ.edu',0,5,8.91,88,'Paid'],
 ['IT-2024-023','Rohan Verma','rohan.v@univ.edu',1,3,7.84,79,'Pending'],
 ['EC-2024-009','Ananya Gupta','ananya.g@univ.edu',2,5,9.15,92,'Paid'],
 ['CS-2024-037','Devendra Singh','dev.singh@univ.edu',0,7,8.20,84,'Paid'],
 ['EE-2024-012','Sneha Reddy','sneha.r@univ.edu',3,1,6.95,72,'Pending'],
 ['IT-2024-031','Kabir Khan','kabir.k@univ.edu',1,5,8.05,90,'Paid'],
 ['EC-2024-021','Meera Nair','meera.n@univ.edu',2,3,5.80,68,'Pending'],
 ['EE-2024-005','Vikram Joshi','vikram.j@univ.edu',3,5,7.40,81,'Paid'],
 ['CS-2024-052','Ishita Das','ishita.d@univ.edu',0,3,9.60,97,'Paid']
].map((a,i)=>({id:String(i+1),roll:a[0],name:a[1],email:a[2],dept:DEPTS[a[3]],semester:SEMS[a[4]],gpa:a[5],attendance:a[6],fee:a[7]}));

const KEY='edu_manager_students_v2';
let students=load(),sort={f:'roll',d:'asc'},page=1,per=5,sel=new Set();

function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(d))return d}catch(e){}return SEED.map(s=>({...s}))}
function save(){try{localStorage.setItem(KEY,JSON.stringify(students))}catch(e){}refresh()}
const grade=g=>g>=9?'O':g>=8?'A+':g>=7?'A':g>=6?'B':'C';
const risk=s=>s.attendance<75||s.gpa<6;
const gcls=g=>g>=8.5?'hi':g>=7?'mid':'lo';

let tt;
function toast(m,undo){
  $('toastMsg').textContent=m;const u=$('undo');u.style.display=undo?'inline':'none';
  u.onclick=()=>{undo();$('toast').classList.remove('show')};
  $('toast').classList.add('show');clearTimeout(tt);
  tt=setTimeout(()=>$('toast').classList.remove('show'),undo?6000:3000);
}

function list(){
  const q=$('q').value.toLowerCase().trim(),d=$('fDept').value,f=$('fFee').value,w=$('fShow').value;
  const r=students.filter(s=>(s.name+s.roll+s.email).toLowerCase().includes(q)&&(d==='ALL'||s.dept===d)&&(f==='ALL'||s.fee===f)&&(w==='ALL'||(w==='risk'?risk(s):s.gpa>=9)));
  const k=sort.f,m=sort.d==='asc'?1:-1;
  return r.sort((a,b)=>typeof a[k]==='string'?m*a[k].localeCompare(b[k],undefined,{numeric:true}):m*(a[k]-b[k]));
}

function rowHTML(s){
  const ini=s.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase(),di=DEPTS.indexOf(s.dept);
  return `<tr class="${sel.has(s.id)?'sel':''}">
  <td><input type="checkbox" data-act="chk" data-id="${s.id}" ${sel.has(s.id)?'checked':''}/></td>
  <td><span class="roll">${esc(s.roll)}</span></td>
  <td><div class="prof" data-act="view" data-id="${s.id}"><div class="av">${esc(ini)}</div><div><span class="nm">${esc(s.name)}</span><span class="em">${esc(s.email)}</span></div></div></td>
  <td><span class="bdg d${di<0?3:di}">${esc(s.dept)}</span></td>
  <td>${esc(s.semester)}</td>
  <td><span class="gpa ${gcls(s.gpa)}">${Number(s.gpa).toFixed(2)}</span> <small style="color:var(--mut)">${grade(s.gpa)}</small></td>
  <td>${s.attendance}% <span class="meter"><i style="width:${s.attendance}%;background:${s.attendance>=75?'#10b981':'#f59e0b'}"></i></span></td>
  <td style="color:${s.fee==='Paid'?'var(--good)':'var(--bad)'}"><i class="fas ${s.fee==='Paid'?'fa-check-circle':'fa-exclamation-circle'}"></i> ${esc(s.fee)}</td>
  <td><div class="abtn"><button class="ib e" data-act="edit" data-id="${s.id}" title="Edit"><i class="fas fa-edit"></i></button><button class="ib d" data-act="del" data-id="${s.id}" title="Delete"><i class="fas fa-trash-alt"></i></button></div></td></tr>`;
}

function renderTable(){
  const r=list(),pages=Math.max(1,Math.ceil(r.length/per));page=Math.min(page,pages);
  const st=(page-1)*per,rows=r.slice(st,st+per);
  $('tb').innerHTML=rows.map(rowHTML).join('');
  $('empty').style.display=r.length?'none':'block';
  $('info').textContent=r.length?`Showing ${st+1}–${st+rows.length} of ${r.length}`:'0 results';
  let b=`<button data-p="${page-1}" ${page<2?'disabled':''}>‹</button>`;
  for(let i=1;i<=pages;i++)b+=`<button data-p="${i}" class="${i===page?'on':''}">${i}</button>`;
  $('pg').innerHTML=b+`<button data-p="${page+1}" ${page>=pages?'disabled':''}>›</button>`;
  $('chkAll').checked=rows.length>0&&rows.every(s=>sel.has(s.id));
  $('bulkDel').style.display=sel.size?'inline-flex':'none';$('selN').textContent=sel.size;
  document.querySelectorAll('th[data-sort] i').forEach(i=>{const f=i.parentElement.dataset.sort;i.className='fas '+(f===sort.f?(sort.d==='asc'?'fa-sort-up':'fa-sort-down'):'fa-sort')});
}

function bars(id,labels,vals,cols){
  const c=$(id),W=Math.max(200,c.parentElement.clientWidth-40),H=180,dp=window.devicePixelRatio||1;
  c.width=W*dp;c.height=H*dp;c.style.width=W+'px';c.style.height=H+'px';
  const x=c.getContext('2d');x.scale(dp,dp);x.clearRect(0,0,W,H);
  const mx=Math.max(1,...vals),bw=W/labels.length;x.textAlign='center';x.font='12px Inter';
  vals.forEach((v,i)=>{
    const h=(H-55)*v/mx,bx=i*bw+bw*.2,w=bw*.6,by=H-28-h;
    x.fillStyle=cols[i];x.beginPath();if(x.roundRect)x.roundRect(bx,by,w,Math.max(h,2),6);else x.rect(bx,by,w,Math.max(h,2));x.fill();
    x.fillStyle='#f1f5f9';x.fillText(v,bx+w/2,by-6);x.fillStyle='#94a3b8';x.fillText(labels[i],bx+w/2,H-10);
  });
}

function stats(){
  const n=students.length,sum=k=>students.reduce((a,s)=>a+Number(s[k]),0);
  $('sTot').textContent=n;
  $('sAvg').textContent=n?(sum('gpa')/n).toFixed(2):'0.00';
  $('sTop').textContent=n?Math.max(...students.map(s=>Number(s.gpa))).toFixed(2):'0.00';
  $('sAtt').textContent=n?Math.round(sum('attendance')/n)+'%':'0%';
  $('sRisk').textContent=students.filter(risk).length;
  bars('cDept',SHORT,DEPTS.map(d=>students.filter(s=>s.dept===d).length),DCOL);
  const bk=[0,0,0,0,0];students.forEach(s=>bk[s.gpa<6?0:s.gpa<7?1:s.gpa<8?2:s.gpa<9?3:4]++);
  bars('cGpa',['<6','6-7','7-8','8-9','9-10'],bk,['#f87171','#fb923c','#fbbf24','#60a5fa','#34d399']);
}
function refresh(){stats();renderTable()}

/* Modals */
const open=id=>$(id).classList.add('open');
const closeAll=()=>document.querySelectorAll('.mb').forEach(m=>m.classList.remove('open'));
function fillSelects(){
  $('fDept').innerHTML='<option value="ALL">Dept: All</option>'+DEPTS.map(d=>`<option>${esc(d)}</option>`).join('');
  $('fDp').innerHTML=DEPTS.map(d=>`<option>${esc(d)}</option>`).join('');
  $('fSem').innerHTML=SEMS.map(d=>`<option>${d}</option>`).join('');
}
function openForm(s){
  $('mTitle').textContent=s?'Edit Student Record':'Enroll New Student';
  $('saveBtn').textContent=s?'Update Details':'Add Student';
  $('form').reset();$('eId').value=s?s.id:'';$('fSem').value=SEMS[5];
  if(s){$('fName').value=s.name;$('fRoll').value=s.roll;$('fEmail').value=s.email;$('fDp').value=s.dept;$('fSem').value=s.semester;$('fGpa').value=s.gpa;$('fAtt').value=s.attendance;$('fFe').value=s.fee}
  open('formModal');
}
function viewStudent(s){
  const ini=s.name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase();
  $('viewBody').innerHTML=`<div class="vp"><div class="av">${esc(ini)}</div><div><h3>${esc(s.name)}</h3><span class="em">${esc(s.email)}</span></div></div>
  <div class="vg"><div><small>Roll No</small>${esc(s.roll)}</div><div><small>Department</small>${esc(s.dept)}</div>
  <div><small>Semester</small>${esc(s.semester)}</div><div><small>CGPA / Grade</small>${Number(s.gpa).toFixed(2)} (${grade(s.gpa)})</div>
  <div><small>Attendance</small>${s.attendance}%</div><div><small>Fee</small>${esc(s.fee)}</div></div>
  <div class="bdg ${risk(s)?'lo':'hi'}" style="text-align:center;padding:.6rem">${risk(s)?'⚠ At Risk — '+(s.attendance<75?'low attendance ':'')+(s.gpa<6?'low CGPA':''):'✓ Good academic standing'}</div>`;
  open('viewModal');
}

$('form').addEventListener('submit',e=>{
  e.preventDefault();
  const id=$('eId').value,roll=$('fRoll').value.trim();
  if(students.some(s=>s.id!==id&&s.roll.toLowerCase()===roll.toLowerCase()))return toast('Roll number already exists!');
  const d={name:$('fName').value.trim(),roll,email:$('fEmail').value.trim(),dept:$('fDp').value,semester:$('fSem').value,
    gpa:Math.min(10,Math.max(0,parseFloat($('fGpa').value)||0)),attendance:Math.min(100,Math.max(0,parseInt($('fAtt').value,10)||0)),fee:$('fFe').value};
  if(id){const i=students.findIndex(s=>s.id===id);students[i]={...students[i],...d};toast(`${d.name} updated!`)}
  else{students.unshift({id:Date.now().toString(),...d});toast(`${d.name} added!`)}
  save();closeAll();
});

function del(ids){
  const gone=students.filter(s=>ids.includes(s.id));if(!gone.length)return;
  if(gone.length>1&&!confirm(`Delete ${gone.length} students?`))return;
  students=students.filter(s=>!ids.includes(s.id));ids.forEach(i=>sel.delete(i));save();
  toast(`${gone.length} student(s) deleted`,()=>{students=[...gone,...students];save()});
}

/* Events */
$('tb').addEventListener('click',e=>{
  const t=e.target.closest('[data-act]');if(!t)return;
  const id=t.dataset.id,s=students.find(x=>x.id===id),a=t.dataset.act;
  if(a==='edit')openForm(s);else if(a==='del')del([id]);else if(a==='view')viewStudent(s);
});
$('tb').addEventListener('change',e=>{
  if(e.target.dataset.act==='chk'){e.target.checked?sel.add(e.target.dataset.id):sel.delete(e.target.dataset.id);renderTable()}
});
$('chkAll').addEventListener('change',e=>{
  const r=list().slice((page-1)*per,page*per);r.forEach(s=>e.target.checked?sel.add(s.id):sel.delete(s.id));renderTable();
});
$('pg').addEventListener('click',e=>{const p=e.target.closest('button');if(p&&!p.disabled){page=+p.dataset.p;renderTable()}});
['q','fDept','fFee','fShow'].forEach(i=>$(i).addEventListener('input',()=>{page=1;renderTable()}));
$('fPer').addEventListener('change',e=>{per=+e.target.value;page=1;renderTable()});
document.querySelectorAll('th[data-sort]').forEach(th=>th.addEventListener('click',()=>{
  const f=th.dataset.sort;sort=sort.f===f?{f,d:sort.d==='asc'?'desc':'asc'}:{f,d:'asc'};renderTable();
}));
$('addBtn').onclick=()=>openForm();
$('bulkDel').onclick=()=>del([...sel]);
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeAll);
document.querySelectorAll('.mb').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeAll()}));
$('seedBtn').onclick=()=>{if(confirm('Reset to sample students?')){students=SEED.map(s=>({...s}));sel.clear();save();toast('Sample data restored')}};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeAll();
  if(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('q').focus()}
});
window.addEventListener('resize',stats);

/* CSV export / import */
$('expBtn').onclick=()=>{
  const r=list();if(!r.length)return toast('Nothing to export');
  const q=v=>`"${String(v).replace(/"/g,'""')}"`;
  const csv=['Roll No,Name,Email,Department,Semester,GPA,Attendance,Fee Status',...r.map(s=>[q(s.roll),q(s.name),q(s.email),q(s.dept),q(s.semester),s.gpa,s.attendance+'%',q(s.fee)].join(','))].join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='student_records.csv';a.click();
  toast(`Exported ${r.length} record(s)`);
};
function parseCSV(t){return t.split(/\r?\n/).filter(l=>l.trim()).map(l=>{const o=[];let c='',q=false;for(const ch of l){if(ch==='"')q=!q;else if(ch===','&&!q){o.push(c);c=''}else c+=ch}o.push(c);return o.map(x=>x.trim())})}
$('impBtn').onclick=()=>$('impFile').click();
$('impFile').addEventListener('change',e=>{
  const f=e.target.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{
    let ok=0,skip=0;
    parseCSV(rd.result).slice(1).forEach((r,i)=>{
      const [roll,name,email,dept,sem,gpa,att,fee]=r;
      if(!roll||!name||!email||students.some(s=>s.roll.toLowerCase()===roll.toLowerCase())){skip++;return}
      students.push({id:Date.now()+'-'+i,roll,name,email,dept:DEPTS.includes(dept)?dept:DEPTS[0],semester:SEMS.includes(sem)?sem:SEMS[5],
        gpa:Math.min(10,Math.max(0,parseFloat(gpa)||0)),attendance:Math.min(100,Math.max(0,parseInt(att,10)||0)),fee:fee==='Pending'?'Pending':'Paid'});ok++;
    });
    save();toast(`Imported ${ok}, skipped ${skip}`);e.target.value='';
  };rd.readAsText(f);
});

fillSelects();refresh();
