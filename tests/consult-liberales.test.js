// Tests automatiques — consultations libérales (présence, don de patients, décompte, fériés, journées figées)
// Lancement : node tests/consult-liberales.test.js   (nécessite Playwright : npm i -D playwright && npx playwright install chromium)
const {chromium}=require("playwright"), assert=require("assert"), path=require("path");
const PAGE="file://"+path.resolve(__dirname,"..","index.html");
let ok=0, ko=0;
async function test(name,fn,p){try{await fn(p); ok++; console.log("✔",name)}catch(e){ko++; console.log("✘",name,"\n   ",e.message)}}
(async()=>{
  const b=await chromium.launch(), p=await b.newPage(), errs=[]; p.on("pageerror",e=>errs.push(e.message)); p.on("dialog",d=>d.accept());
  await p.goto(PAGE); await p.evaluate(()=>{localStorage.clear(); localStorage.setItem("planning-mar-cloud","off")}); await p.reload();
  await p.fill("#gateCode","c2026"); await p.click("#gate button"); await p.waitForTimeout(300);
  // équipe de test (noms fictifs) : roulement réa / endo + 2 MAR d'endoscopie + secteurs
  await p.evaluate(()=>{const v=svc(), T=(n,q,sec)=>({name:n,rate:100,sectors:sec||[q],specs:[],q:[q,q,q,q]});
    v.team=v.team.filter(m=>[1,2,3,4,5].some(j=>svKey(nm(j))===svKey(m.name)));
    v.team.push(T("E1","endo"),T("E2","endo"),T("V1","visc"),T("V2","visc"),T("V3","visc"),T("V4","visc"),T("O1","ortho"),T("O2","ortho"),T("L1","orl"),T("L2","orl"),T("C1","radio"),T("M1","mater"),T("W1","vol",["visc","ortho"]),T("W2","vol",["visc"]));
    state.lib=[]; svc(); save()});

  await test("Présence : le planning retient le MAR qui a le moins de patients à donner",async()=>{
    const r=await p.evaluate(()=>{const mer="2027-04-14", bloc="2027-04-20", who=()=>svPlan(parse("2027-04-12"),1)[0].days[2].cons.c_endo[0];
      const w0=who(); svc().ind.push({who:w0,from:bloc,to:bloc,motif:"Congé"}); state.lib.push({id:"t1",sect:"c_endo",consult:mer,slot:"mer",bloc,nb:3,info:"",donneA:[]});
      const w1=who(), E=state.lib.filter(e=>e.id==="t1"); return {w0,w1,tg0:libToGive(w0,E),tg1:libToGive(w1,E)}});
    assert.ok(r.w0,"consultation attribuée"); assert.notStrictEqual(r.w1,r.w0,"le MAR absent au bloc ne doit plus être retenu");
    assert.strictEqual(r.tg0,3); assert.strictEqual(r.tg1,0)},p);

  await test("Règles du mardi et du jeudi C1 prioritaires (titulaire, pas les deux la même semaine, bloc lundi / mardi suivant)",async()=>{
    const v=await p.evaluate(()=>{const out=[]; const ws=svPlan(parse("2027-04-05"),12), by={}; ws.forEach(w=>w.days.forEach(d=>by[iso(d.date)]=d));
      const t=x=>{const m=svc().team.find(y=>y.name===x); return m&&!m.last&&(m.q||[])[Math.floor(parse("2027-05-01").getMonth()/3)]!=="vol"};
      ws.forEach(w=>{const tu=w.days[1], th=w.days[3], lt=(tu.libC||[])[0], lj=(th.libC||[])[0];
        if(lt&&!t(lt)) out.push("mardi non titulaire "+lt); if(lj&&!t(lj)) out.push("jeudi non titulaire "+lj);
        if(lt&&lt===lj) out.push("même MAR mardi et jeudi "+lt+" "+iso(w.monday));
        const nm1=by[iso(addDays(w.monday,7))], nt1=by[iso(addDays(w.monday,8))];
        if(lt&&nm1&&!nm1.holiday&&!nm1.absent.some(a=>a.name===lt)&&!(nm1.blocLib||[]).includes(lt)) out.push("bloc lundi suivant absent "+lt);
        if(lj&&nt1&&!nt1.holiday&&!nt1.absent.some(a=>a.name===lj)&&!(nt1.blocLib||[]).includes(lj)) out.push("bloc mardi suivant absent "+lj);
        w.days.forEach(d=>{const c=Object.entries(d.cons).filter(([k])=>k!=="__bloc").flatMap(([,l])=>l); if(new Set(c).size!==c.length) out.push("2 consultations le même après-midi "+iso(d.date))})});
      return out});
    assert.deepStrictEqual(v,[])},p);

  await test("MAR autonome : jamais retenu s'il serait absent d'un jour de bloc",async()=>{
    const r=await p.evaluate(()=>{const e=state.lib.find(x=>x.id==="t1"), others=svc().team.filter(m=>["E1","E2"].includes(m.name)||svIsRot(m));
      // tous les MAR possibles absents au bloc, sauf aucun : l'autonome ne doit pas être retenu
      others.forEach(m=>{if(!svc().ind.some(i=>i.who===m.name&&i.from===e.bloc)) svc().ind.push({who:m.name,from:e.bloc,to:e.bloc,motif:"Congé",t:1})});
      const w=svPlan(parse("2027-04-12"),1)[0].days[2].cons.c_endo[0]; const m=svc().team.find(x=>x.name===w); m.auto=true;
      const w2=svPlan(parse("2027-04-12"),1)[0].days[2].cons.c_endo[0]; delete m.auto; svc().ind=svc().ind.filter(i=>!i.t); return {w,w2}});
    assert.notStrictEqual(r.w2,r.w,"l'autonome absent au bloc ne doit pas être retenu")},p);

  await test("Don de patients : à donner, receveur présent obligatoire, reprise",async()=>{
    const r=await p.evaluate(()=>{svGenerate(parse("2027-05-03"),1); libDayCache={}; const e={id:"t2",sect:"c_endo",consult:"2027-05-05",slot:"mer",bloc:"2027-05-11",nb:4,info:"",donneA:[]}; state.lib.push(e);
      const c=libPlanned(e); window.__c=c; const o=c==="E2"?"E1":"E2";
      svc().ind.push({who:c,from:"2027-05-11",to:"2027-05-11",motif:"Formation"}); svc().ind.push({who:o,from:"2027-05-11",to:"2027-05-11",motif:"Congé"}); libDayCache={};
      const okO=presentOn(o,e.bloc);
      const s0=libStatus(e); const okE2=okO, okV1=presentOn("V1",e.consult)&&presentOn("V1",e.bloc);
      e.donneA.push({mar:"V1",nb:3}); const s1=libStatus(e); e.donneA.push({mar:o,nb:1}); const s2=libStatus(e); e.donneA=[{mar:"V1",nb:3}]; e.donneA.splice(0,1); const s3=libStatus(e);
      return {s0:s0.k,g0:s0.give,okE2,okV1,s1:[s1.k,s1.ok,s1.give],s2:s2.k,s3:[s3.k,s3.give]}});
    assert.strictEqual(r.s0,"give"); assert.strictEqual(r.g0,4); assert.strictEqual(r.okE2,false); assert.strictEqual(r.okV1,true);
    assert.deepStrictEqual(r.s1,["give",3,1]); assert.strictEqual(r.s2,"warn","receveur absent au bloc → à vérifier"); assert.deepStrictEqual(r.s3,["give",4])},p);

  await test("Décompte par praticien (vus, opérés, donnés, reçus, à donner)",async()=>{
    const R=await p.evaluate(()=>{const e=state.lib.find(x=>x.id==="t2"); e.donneA=[{mar:"V1",nb:3}]; libDayCache={}; const c=libCount("2027-05-01","2027-05-31"); c.__c=c[window.__c]; return c});
    assert.deepStrictEqual(R.__c,{vus:4,op:0,donnes:3,recus:0,adonner:1}); assert.deepStrictEqual(R.V1,{vus:0,op:3,donnes:0,recus:3,adonner:0})},p);

  await test("Mardi férié : la consultation C1 du lundi compte comme le mardi, bloc le lundi suivant",async()=>{
    const r=await p.evaluate(()=>{const ws=svPlan(parse("2026-12-07"),2), mo=ws[0].days[0], tu=ws[0].days[1], nx=ws[1].days[0];
      return {h:isHoliday("2026-12-08"),tuCons:Object.values(tu.cons).flat().length,lib:(mo.libC||[])[0],c1:mo.cons.c_endo[0],bloc:nx.blocLib||[]}});
    assert.strictEqual(r.h,true); assert.strictEqual(r.tuCons,0,"pas de consultation un jour férié"); assert.strictEqual(r.lib,r.c1); assert.ok(r.bloc.includes(r.c1),"bloc le lundi suivant")},p);

  await test("Semaine reprise du planning réa / endo : consultant échangé contre le MAR d'endoscopie qui a le moins de patients à donner",async()=>{
    const r=await p.evaluate(()=>{const di="2026-12-09", bloc="2026-12-16", day=()=>svPlan(parse("2026-12-07"),1)[0].days[2];
      const d0=day(), c0=d0.cons.c_endo[0], alts=d0.assign.endo.filter(n=>n!==c0&&!d0.cons.c_endo.includes(n)&&!(d0.blocLib||[]).includes(n));
      svc().ind.push({who:c0,from:bloc,to:bloc,motif:"Congé",t2:1}); state.lib.push({id:"t3",sect:"c_endo",consult:di,slot:"mer",bloc,nb:2,info:"",donneA:[]});
      const c1=day().cons.c_endo[0]; state.lib=state.lib.filter(e=>e.id!=="t3"); svc().ind=svc().ind.filter(i=>!i.t2); return {c0,c1,alts}});
    if(!r.alts.length) return; assert.notStrictEqual(r.c1,r.c0); assert.ok(r.alts.includes(r.c1))},p);

  await test("Journées passées figées (plus recalculées)",async()=>{
    const r=await p.evaluate(()=>{const mo=iso(mondayOf(addDays(new Date(),-21))); delete (state.svGen||{weeks:{}}).weeks[mo];
      const a=JSON.stringify(svWeeks(parse(mo),1)[0].days.map(d=>d.assign)); const frozen=!!state.svGen.weeks[mo];
      svc().team.forEach(m=>{if(m.name==="V1") m.q=["ortho","ortho","ortho","ortho"]});
      const b2=JSON.stringify(svWeeks(parse(mo),1)[0].days.map(d=>d.assign)); svc().team.forEach(m=>{if(m.name==="V1") m.q=["visc","visc","visc","visc"]}); return {frozen,same:a===b2}});
    assert.strictEqual(r.frozen,true); assert.strictEqual(r.same,true)},p);

  await test("Affichage : onglet Consult. libérales sans erreur",async()=>{
    await p.click("header nav button[data-tab=planning]"); await p.click("#subnav button[data-sub=lib]"); await p.waitForTimeout(200);
    const t=await p.textContent("#lbCnt"); assert.ok(/Patients/.test(t)); assert.deepStrictEqual(errs,[])},p);

  console.log(`\n${ok} réussi(s), ${ko} échoué(s)`); await b.close(); process.exit(ko?1:0);
})();
