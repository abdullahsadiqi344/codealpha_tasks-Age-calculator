function parseDateInput(el){
  if(!el.value) return null;
  const [y,m,d] = el.value.split('-').map(Number);
  return new Date(y, m-1, d);
}

function daysInMonth(y, m){ return new Date(y, m+1, 0).getDate(); }

function diffYMD(from, to){
  let y = to.getFullYear() - from.getFullYear();
  let m = to.getMonth() - from.getMonth();
  let d = to.getDate() - from.getDate();
  if(d < 0){ d += daysInMonth(to.getFullYear(), to.getMonth()-1); m--; }
  if(m < 0){ m += 12; y--; }
  return {y,m,d};
}

function diffDays(a, b){ return Math.floor((b - a)/(1000*60*60*24)); }

function nextBirthday(dob, asof){
  let year = asof.getFullYear();
  let nb = new Date(year, dob.getMonth(), dob.getDate());
  if(nb < asof) nb = new Date(year+1, dob.getMonth(), dob.getDate());
  return nb;
}

document.getElementById('calcBtn').addEventListener('click', ()=>{
  const dob = parseDateInput(document.getElementById('dob'));
  const asof = parseDateInput(document.getElementById('asof')) || new Date();
  if(!dob){ document.getElementById('error').innerText = "Enter valid DOB"; return; }

  if(dob > asof){ document.getElementById('error').innerText = "As of date must be after DOB"; return; }

  const diff = diffYMD(dob, asof);
  document.getElementById('ymd').innerText = `${diff.y}y ${diff.m}m ${diff.d}d`;
  document.getElementById('totalDays').innerText = diffDays(dob, asof);

  const nb = nextBirthday(dob, asof);
  document.getElementById('nextBday').innerText = nb.toDateString();
  document.getElementById('daysToBday').innerText = diffDays(asof, nb);

  document.getElementById('error').innerText = "";
});

document.getElementById('todayBtn').addEventListener('click', ()=>{
  const t = new Date();
  document.getElementById('asof').value = t.toISOString().split('T')[0];
});

document.getElementById('clearBtn').addEventListener('click', ()=>{
  ['dob','asof','ymd','totalDays','nextBday','daysToBday','error'].forEach(id=>{
    const el = document.getElementById(id);
    if(el.tagName === "INPUT") el.value = "";
    else el.innerText = "—";
  });
});

document.getElementById('year').innerText = new Date().getFullYear();
