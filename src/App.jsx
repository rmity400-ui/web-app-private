// ─── src/App.jsx ───────────────────────────────────────────────
import { useState, useEffect, useRef } from "react";

// ---------- styles ----------
const css = `
:root{--g:#33ff66;--gd:#1a8a44;--warn:#ffd24d;--err:#ff4d6a;--bg:#010402}
*{box-sizing:border-box;margin:0}
html,body,#root{height:100%}
body{background:var(--bg);color:var(--g);font-family:"Courier New",Consolas,monospace}
.crt{position:fixed;inset:0;display:flex;flex-direction:column;overflow:hidden;
 background:radial-gradient(ellipse at center,rgba(0,52,20,.9),var(--bg) 72%);
 text-shadow:0 0 5px rgba(51,255,102,.6)}
.crt::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:9;
 background:repeating-linear-gradient(to bottom,rgba(0,0,0,.3) 0,rgba(0,0,0,.3) 1px,transparent 1px,transparent 3px)}
header{padding:14px 20px;border-bottom:1px solid var(--gd);display:flex;
 justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
header h1{font-size:clamp(15px,2.4vw,26px);letter-spacing:3px}
.tag{font-size:clamp(10px,1.2vw,13px);color:var(--gd)}
main{flex:1;display:grid;gap:12px;padding:14px;overflow:auto;
 grid-template-columns:1fr}
@media(min-width:900px){main{grid-template-columns:1fr 1fr}}
.panel{border:1px solid var(--gd);padding:12px;background:rgba(0,20,8,.55);min-height:180px}
.panel h2{font-size:14px;color:#66ffaa;letter-spacing:2px;margin-bottom:8px}
button{background:transparent;border:1px solid var(--g);color:var(--g);
 font-family:inherit;padding:8px 16px;cursor:pointer;font-size:13px;letter-spacing:1px}
button:hover{background:var(--g);color:var(--bg)}
input{background:#000;border:1px solid var(--gd);color:var(--g);
 font-family:inherit;padding:10px;font-size:15px;width:100%}
.log{white-space:pre-wrap;font-size:12px;line-height:1.5;max-height:220px;overflow:auto;color:#66ffaa}
.step{color:#fff;font-size:13px;margin-top:8px;white-space:pre-wrap;line-height:1.7}
/* login */
.login{position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;
 align-items:center;justify-content:center;gap:18px;background:var(--bg)}
.login h1{font-size:clamp(22px,5vw,46px);letter-spacing:6px;text-shadow:0 0 14px rgba(51,255,102,.8)}
.login .sub{color:var(--gd);letter-spacing:3px;font-size:12px}
.login input{max-width:300px;text-align:center}
.err{color:var(--err);font-size:13px}
/* radar */
.radar{width:min(280px,80vw);aspect-ratio:1;border:1px solid var(--gd);
 border-radius:50%;position:relative;margin:10px auto;
 background:radial-gradient(circle,rgba(0,60,20,.35),transparent 70%)}
.radar .ring{position:absolute;inset:33%;border:1px solid rgba(51,255,102,.25);border-radius:50%}
.radar .ring:nth-child(2){inset:16%}
.radar .sweep{position:absolute;inset:0;border-radius:50%;
 background:conic-gradient(from 0deg,rgba(51,255,102,.5),transparent 70deg);
 animation:sweep 2.4s linear infinite}
@keyframes sweep{to{transform:rotate(360deg)}}
.blip{position:absolute;width:10px;height:10px;border-radius:50%;background:var(--err);
 box-shadow:0 0 10px var(--err);transform:translate(-50%,-50%)}
.blip.ok{background:var(--g);box-shadow:0 0 10px var(--g)}
video,img{width:100%;max-height:260px;object-fit:cover;border:1px solid var(--gd)}
`;
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:css}));

// ---------- math solver (step-by-step) ----------
function solveMath(input){
  const t = input.trim().toLowerCase().replace(/\s+/g," ");
  // derivative
  let m = t.match(/derivative of ([\s\S]+)/) || t.match(/d\/dx (.+)/);
  if(m) return derivativeSteps(m[1]);
  // integral
  m = t.match(/integral of ([\s\S]+)/) || t.match(/∫ ?(.+)/);
  if(m) return integralSteps(m[1]);
  // limit
  m = t.match(/limit of (.+) as x (?:->|→|approaches) ?(-?\d+(?:\.\d+)?|inf(?:inity)?)/);
  if(m) return limitSteps(m[1], m[2]);
  // arithmetic / expression
  try{
    const val = Function(`"use strict";return(${t.replace(/\^/g,"**").replace(/√/g,"Math.sqrt")})`)();
    if(typeof val==="number"&&isFinite(val)) return [
      `គណនាក្រៅវិញ្ភានៈ ពីរភាគី`, `នីយកម្ម៖ ${input}`, `ជំហាន៖ អនុវត្តតាមលំដាប់ PEMDAS (វង់ក្រចក → សញ្ញាដុណ/ចែក → បូក/ដក)`,
      `លទ្ធផល = ${val}`];
  }catch(e){}
  return ["មិនអាចកូដកម្មបានទេ។ សាកល្បង៖","derivative of x^3+2x","integral of x^2","limit of 1/x as x->inf","(3+4)*5-2"];
}

function derivativeSteps(f){
  const rules=[];
  const simple={ "x":"1", "x^2":"2x", "x^3":"3x^2", "sin(x)":"cos(x)", "cos(x)":"-sin(x)",
    "e^x":"e^x", "ln(x)":"1/x", "tan(x)":"sec^2(x)", "1/x":"-1/x^2" };
  const s=simple[f.replace(/\s/g,"")];
  if(s){ rules.push(`អនុគមន៍៖ f(x) = ${f}`);
    rules.push(`គោលការណ៍៖ d/dx x^n = n·x^(n-1) (ឬ rule ពិសេសរបស់អនុគមន៍នោះ)`);
    rules.push(`f'(x) = ${s}`);
    rules.push(`ចម្លើយ៖ f'(x) = ${s}`); return rules; }
  const poly=f.match(/([+-]?[^+-]+x\^\d+|[+-]?[^+-]+x(?!\^)|[+-]?\d+)(?=[+-]|$)/g);
  if(poly){ rules.push(`អនុគមន៍៖ f(x) = ${f}`);
    rules.push(`គោលការណ៍ sum rule៖ d/dx(f+g) = f' + g'`);
    const parts=poly.map(p=>{
      const t=p.trim(); const sign=t.startsWith("-")?"-":"";
      const core=t.replace(/^[+-]/,"");
      let d;
      if(/^x$/.test(core)) d="1";
      else if(/^x\^(\d+)$/.test(core)){ const n=+core.match(/\^(\d+)/)[1]; d=`${n}x^${n-1}`; }
      else if(/x/.test(core)) d=core.replace(/(\d+)?x/, (mm,c)=>`${(+c||1)}x`);
      else d="0";
      return sign+d;
    });
    rules.push(`ផ្នែកម្នាក់ៗ៖ ${poly.map((p,i)=>`d/dx(${p.trim()}) = ${parts[i]}`).join(" ; ")}`);
    rules.push(`ចម្លើយ៖ f'(x) = ${parts.join(" + ").replace(/\+ -/g,"- ")}`); return rules; }
  return [`មិនស្គាល់រូបភាពនៃអនុគមន៍ "${f}" យ៉ាងត្រង់ៗទេ។ សាក x^3, sin(x), 2x+5`];
}

function integralSteps(f){
  const c=f.replace(/\s/g,"");
  const table={ "x":"x^2/2", "x^2":"x^3/3", "x^3":"x^4/4", "1/x":"ln|x|",
    "e^x":"e^x", "sin(x)":"-cos(x)", "cos(x)":"sin(x)" };
  if(table[c]) return [
    `អនុគមន៍៖ ∫ ${f} dx`,`គោលការណ៍៖ ∫ x^n dx = x^(n+1)/(n+1) + C`,
    `∫ ${f} dx = ${table[c]} + C`,`ចម្លើយ៖ ${table[c]} + C`];
  const poly=f.match(/([+-]?[^+-]+x\^\d+|[+-]?[^+-]+x(?!\^)|[+-]?\d+)(?=[+-]|$)/g);
  if(poly){
    const parts=poly.map(p=>{
      const t=p.trim(); const sign=t.startsWith("-")?"-":"";
      const core=t.replace(/^[+-]/,""); let d;
      if(/^x$/.test(core)) d="x^2/2";
      else if(/^x\^(\d+)$/.test(core)){ const n=+core.match(/\^(\d+)/)[1]; d=`x^${n+1}/${n+1}`; }
      else if(/x/.test(core)){ const cf=core.match(/^(\d*\.?\d*)x/); const k=cf&&cf[1]?+cf[1]:1;
        d=k===1?"x^2/2":`${k}x^2/2`; }
      else d=`${core}x`;
      return sign+d;
    });
    return [`អនុគមន៍៖ ∫ ${f} dx`,`គោលការណ៍ sum rule៖ ∫(f+g)dx = ∫f dx + ∫g dx`,
      `ផ្នែកម្នាក់ៗ៖ ${poly.map((p,i)=>`∫(${p.trim()})dx = ${parts[i]}`).join(" ; ")}`,
      `ចម្លើយ៖ ${parts.join(" + ").replace(/\+ -/g,"- ")} + C`];
  }
  return [`មិនស្គាល់រូបភាព "${f}"។ សាក x^2, 3x+1, e^x`];
}

function limitSteps(f, v){
  const inf = v.startsWith("inf");
  if(inf && /1\s*\/\s*x/.test(f)) return [
    `គណនា lim x→∞ នៃ ${f}`,
    `ជំហាន ១៖ ពេល x→∞, x ធំឥតខ្នាត`,
    `ជំហាន ២៖ 1/x → 0 ព្រោះប្រមាណវិធីភាគផែកដើម្បី∞`,
    `ចម្លើយ៖ lim = 0`];
  const x=parseFloat(v);
  try{
    const val=Function(`"use strict";return(${f.replace(/\^/g,"**")})`)();
    return [`គណនា lim x→${x} នៃ ${f}`,
      `ជំហាន ១៖ សាកដាក់តម្លៃ x ផ្ទាល់ (continuity)`,
      `ជំហាន ២៖ f(${x}) = ${val}`,
      `ចម្លើយ៖ lim = ${val}`];
  }catch(e){ return [`មិនអាចគណនា lim បានទេ។ សាក limit of 1/x as x->inf`]; }
}

// ---------- components ----------
const Log = ({lines}) => <div className="log">{lines.join("\n")}</div>;

function Radar(){
  const [blips,setBlips]=useState([]);
  useEffect(()=>{
    const id=setInterval(()=>{
      const n=1+Math.floor(Math.random()*4);
      setBlips(Array.from({length:n},(_,i)=>({
        x:50+(Math.random()*70-35), y:50+(Math.random()*70-35),
        near:Math.random()>0.45, id:i })));
    },2200);
    return ()=>clearInterval(id);
  },[]);
  return <div className="panel">
    <h2>◈ RADAR SCAN (20m, SIMULATED)</h2>
    <div className="radar">
      <div className="sweep"/><div className="ring"/><div className="ring"/>
      {blips.map(b=><div key={b.id} className={`blip ${b.near?"":"ok"}`}
        style={{left:`${b.x}%`,top:`${b.y}%`}}/>)}
    </div>
    <p style={{fontSize:12,color:"#ffd24d"}}>
      ● ក្រហម = device ជិត (កន្លង blink ញាប់) ● បៃតង = ឆ្ងាយ</p>
  </div>;
}

function WifiBt(){
  const [lines,setLines]=useState(["[*] ready."]);
  const push=(s)=>setLines(l=>[...l.slice(-40),s]);
  const scan=()=>{
    push("[*] scanning (SIMULATED)...");
    setTimeout(()=>push("    2412MHz  MyHome_5G     -52dBm  WPA3"),300);
    setTimeout(()=>push("    2437MHz  Neighbor_2G    -71dBm  WPA2"),700);
    setTimeout(()=>push("    5180MHz  CoffeeShop     -84dBm  OPEN"),1100);
    setTimeout(()=>push("[*] bluetooth devices: 2 found"),1500);
    setTimeout(()=>push("    BT  AA:BB:CC:11 (JBL Clip)"),1800);
    setTimeout(()=>push("[!] exploit/disconnect = NOT REAL (demo only)"),2200);
  };
  return <div className="panel">
    <h2>◈ WIFI / BLUETOOTH (SIMULATED)</h2>
    <button onClick={scan}>▶ SCAN</button>
    <div style={{height:10}}/><Log lines={lines}/>
  </div>;
}

function MathPanel(){
  const [steps,setSteps]=useState([]);
  const go=()=>{
    const v=document.getElementById("mathIn").value;
    setSteps(solveMath(v));
  };
  return <div className="panel" style={{gridColumn:"1/-1"}}>
    <h2>◈ MATH SOLVER — បង្ហាញរបៀបធ្វើ (ដូចក្រដាសតូច)</h2>
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
      <input id="mathIn" placeholder="ឧ. derivative of x^3+2x | integral of x^2 | limit of 1/x as x->inf | (3+4)*5-2"
        onKeyDown={e=>e.key==="Enter"&&go()}/>
      <button onClick={go}>SOLVE</button>
    </div>
    {steps.length>0 && <div className="step">{steps.map((s,i)=><div key={i}>{s}</div>)}</div>}
  </div>;
}

function CameraNotes(){
  const ref=useRef(); const [on,setOn]=useState(false);
  const [shots,setShots]=useState([]);
  const [transcript,setT]=useState(""); const recRef=useRef(null);
  const start=async()=>{ try{
      const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
      ref.current.srcObject=s; setOn(true);
    }catch(e){ alert("Camera not available: "+e.message); } };
  const snap=()=>{
    const c=document.createElement("canvas");
    c.width=640;c.height=480;
    c.getContext("2d").drawImage(ref.current,0,0,640,480);
    setShots(s=>[...s,c.toDataURL("image/jpeg",.8)]);
  };
  const listen=()=>{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){ alert("Browser នេះមិនគាំទ្រ speech recognition ទេ (សាក Chrome)"); return; }
    const r=new SR(); r.lang="km-KH"; r.continuous=true; recRef.current=r;
    r.onresult=e=>{ setT(Array.from(e.results).map(x=>x[0].transcript).join(" ")); };
    r.start();
  };
  return <div className="panel">
    <h2>◈ CAMERA NOTES + VOICE CAPTURE</h2>
    {!on? <button onClick={start}>▶ OPEN CAMERA</button>
      : <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <button onClick={snap}>📷 SNAP</button>
          <button onClick={listen}>🎙 RECORD VOICE</button>
        </div>}
    <video ref={ref} autoPlay playsInline muted style={{display:on?"block":"none",marginTop:8}}/>
    {shots.length>0 && <div style={{marginTop:8}}>
      <b style={{fontSize:12}}>ថតរួច ({shots.length}):</b>
      <div style={{display:"flex",gap:6,overflowX:"auto"}}>
        {shots.map((s,i)=><img key={i} src={s} style={{width:110,height:82}}/>)}
      </div>
      <a href={shots[shots.length-1]} download="note.jpg">
        <button style={{marginTop:6}}>⬇ DOWNLOAD LAST</button></a>
    </div>}
    {transcript && <p style={{fontSize:13,color:"#fff",marginTop:8}}>{transcript}</p>}
  </div>;
}

// ---------- App ----------
export default function App(){
  const [auth,setAuth]=useState(false);
  const [pw,setPw]=useState(""); const [err,setErr]=useState("");
  if(!auth) return <div className="login crt">
    <h1>Mr.Robot</h1>
    <div className="sub">fsociety // access terminal</div>
    <input type="password" value={pw} placeholder="password"
      onChange={e=>{setPw(e.target.value);setErr("");}}
      onKeyDown={e=>e.key==="Enter"&&(pw==="ramit"?setAuth(true):setErr("ACCESS DENIED"))}/>
    {err && <div className="err">{err}</div>}
    <button onClick={()=>pw==="ramit"?setAuth(true):setErr("ACCESS DENIED")}>ENTER</button>
  </div>;
  return <div className="crt">
    <header>
      <h1>Mr.Robot</h1>
      <div className="tag">root@fsociety — SIMULATION BUILD v1.0</div>
    </header>
    <main>
      <Radar/><WifiBt/>
      <MathPanel/><CameraNotes/>
    </main>
  </div>;
}