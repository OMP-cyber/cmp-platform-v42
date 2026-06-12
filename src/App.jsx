import React, {useMemo, useState} from 'react';
import { createRoot } from 'react-dom/client';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Database, ClipboardList, FlaskConical, Gauge, Calculator, Brain, Cloud, Smartphone, ShieldCheck } from 'lucide-react';
import './style.css';

const VERSION = 'v4.2';
const tabs = ['DASHBOARD','DB','SOP','SLURRY','GAUGE','DEFINE','MATERIALS','PREDICTION','DOE','RUNSHEET','MEASURE','ANALYZE'];
const seedRuns = [
  {id:'R-001', slurry:'SC-1+EDTA', abrasive:0.5, ph:10.5, temp:25, rpm:80, pressure:3.0, predicted:74, measured:71},
  {id:'R-002', slurry:'SC-1+GLDA', abrasive:0.7, ph:10.2, temp:30, rpm:90, pressure:3.5, predicted:82, measured:79},
  {id:'R-003', slurry:'SC-2+DTPA', abrasive:0.3, ph:2.1, temp:25, rpm:75, pressure:2.5, predicted:58, measured:61},
];
const materials = [
  {name:'Cu wafer', type:'Substrate', risk:'Oxidation'},
  {name:'Colloidal silica', type:'Abrasive', risk:'Particle residue'},
  {name:'EDTA / GLDA', type:'Chelator', risk:'Cu complex control'},
];

function predictRemoval({abrasive, ph, temp, rpm, pressure}){
  const base = 18 + abrasive*42 + rpm*0.28 + pressure*9 + (temp-20)*0.55;
  const phEffect = ph > 7 ? (ph-7)*2.2 : (7-ph)*1.4;
  return Math.max(5, Math.round(base + phEffect));
}
function Card({title, icon, children}){ return <section className="card"><h2>{icon}{title}</h2>{children}</section> }
function App(){
  const [active,setActive]=useState('DASHBOARD');
  const [runs,setRuns]=useState(seedRuns);
  const [form,setForm]=useState({slurry:'SC-1+EDTA', abrasive:0.6, ph:10.3, temp:25, rpm:85, pressure:3.0});
  const prediction = useMemo(()=>predictRemoval(form),[form]);
  const progress = Math.round((runs.length/9)*100);
  const addRun=()=>{const id=`R-${String(runs.length+1).padStart(3,'0')}`; setRuns([...runs,{id,...form,predicted:prediction,measured:Math.max(1,prediction-3+Math.round(Math.random()*6))}])}
  const exportJson=()=>{ const blob=new Blob([JSON.stringify({version:VERSION,runs,materials},null,2)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`cmp-platform-${VERSION}-data.json`; a.click(); };
  return <div className="app">
    <header className="hero"><div><h1>CMP Experimental Operating Platform {VERSION}</h1><p>SOP · Mock Slurry · Gauge R&amp;R · DOE · Styled RunSheet · Cloud Deploy Ready</p></div><select><option>External Advisor</option><option>Internal Lab</option></select><div className="badges"><span>{VERSION}</span><span>Cloud Ready</span><span>Mobile Ready</span></div></header>
    <nav>{tabs.map(t=><button key={t} className={active===t?'on':''} onClick={()=>setActive(t)}>{t}</button>)}</nav>
    {active==='DASHBOARD' && <main className="grid">
      <Card title="연구 진행 현황" icon={<ClipboardList/>}><div className="stats"><b>{progress}%<small>진행률</small></b><b>{runs.length}<small>Run</small></b><b>SOP v0.2<small>Training 필요</small></b><b>Need<small>Gauge R&amp;R 3회 기준</small></b></div></Card>
      <Card title="External Access" icon={<Cloud/>}><p className="muted">v4.2는 클라우드 배포 기준으로 정리되었습니다. Vercel/Netlify/AWS EC2에서 외부 접속 가능합니다.</p><code>npm run build → dist 업로드</code></Card>
      <Card title="예측값 vs 측정값" icon={<Brain/>}><ResponsiveContainer width="100%" height={260}><BarChart data={runs}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="id"/><YAxis/><Tooltip/><Legend/><Bar dataKey="predicted"/><Bar dataKey="measured"/></BarChart></ResponsiveContainer></Card>
      <Card title="Smartphone Test" icon={<Smartphone/>}><p>같은 서버 주소 또는 배포 URL로 접속</p><code>https://your-cmp-domain.com</code></Card>
    </main>}
    {active==='PREDICTION' && <main className="grid two"><Card title="CMP 조건 입력" icon={<Calculator/>}><div className="form">{Object.keys(form).map(k=> k==='slurry'? <label key={k}>Slurry<input value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/></label> : <label key={k}>{k}<input type="number" step="0.1" value={form[k]} onChange={e=>setForm({...form,[k]:Number(e.target.value)})}/></label>)}<button className="primary" onClick={addRun}>Run 추가</button></div></Card><Card title="예측 결과" icon={<Gauge/>}><div className="big">{prediction}</div><p className="muted">Predicted removal index</p><ResponsiveContainer width="100%" height={220}><LineChart data={runs}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="id"/><YAxis/><Tooltip/><Line dataKey="predicted"/><Line dataKey="measured"/></LineChart></ResponsiveContainer></Card></main>}
    {active==='MATERIALS' && <main className="grid"><Card title="Materials DB" icon={<Database/>}><table><tbody>{materials.map(m=><tr key={m.name}><td>{m.name}</td><td>{m.type}</td><td>{m.risk}</td></tr>)}</tbody></table></Card></main>}
    {active==='DB' && <main className="grid"><Card title="DB Import / Export" icon={<Database/>}><p>현재 DB: Browser local session / Materials: {materials.length}</p><button className="primary" onClick={exportJson}>JSON Export</button></Card></main>}
    {active==='SOP' && <main className="grid"><Card title="SOP v0.2" icon={<ShieldCheck/>}><ol><li>Wafer ID 확인</li><li>Slurry lot 기록</li><li>pH/온도 측정</li><li>CMP 조건 입력</li><li>세정 후 결함/잔사 기록</li></ol></Card></main>}
    {!['DASHBOARD','PREDICTION','MATERIALS','DB','SOP'].includes(active) && <main className="grid"><Card title={`${active} Module`} icon={<FlaskConical/>}><p className="muted">{active} 모듈은 v4.2 배포판에 메뉴 구조와 확장 슬롯이 포함되어 있습니다.</p><button className="primary">Prepare Module</button></Card></main>}
    <footer>CMP Experimental Operating Platform {VERSION} · Built for external cloud deployment</footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
