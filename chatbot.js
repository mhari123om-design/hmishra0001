(function(){
  const CFG = Object.assign({
    botName: 'H.MISHRA0001 Assistant',
    subtitle: 'Private website assistant',
    whatsapp: '917050014928',
    email: 'hmishra0001officials@gmail.com',
    builderUrl: '/#builder',
    mainSiteUrl: 'https://mhari123om-design.github.io/hmishra0001/',
    mode: (location.hostname.includes('github.io') ? 'main_site' : 'builder')
  }, window.HM_CHATBOT_CONFIG||{});

  const state = {open:false, lead:{name:'', contact:'', need:''}, step:null};

  function el(tag, attrs={}, kids=[]){
    const n=document.createElement(tag);
    Object.entries(attrs).forEach(([k,v])=>{ if(k==='class') n.className=v; else if(k==='text') n.textContent=v; else if(k.startsWith('on')) n.addEventListener(k.slice(2),v); else n.setAttribute(k,v); });
    kids.forEach(k=>n.appendChild(typeof k==='string'?document.createTextNode(k):k)); return n;
  }
  function addMsg(role, text){
    const body=document.getElementById('hm-chat-body');
    const m=el('div',{class:'hm-msg '+(role==='user'?'user':'bot')}); m.textContent=text; body.appendChild(m); body.scrollTop=body.scrollHeight;
  }
  function addBot(text){ addMsg('bot', text); }
  function addUser(text){ addMsg('user', text); }

  const QUICK = [
    ['Build a website demo','build'],
    ['Pricing','pricing'],
    ['Website types','type'],
    ['Upgrade / Audit','upgrade'],
    ['How it works','process'],
    ['Services','services'],
    ['Contact / WhatsApp','human']
  ];

  function setChips(items){
    const wrap=document.getElementById('hm-chips'); wrap.innerHTML='';
    items.forEach(([label,val])=>{ wrap.appendChild(el('button',{class:'hm-chip',type:'button',text:label,onclick:()=>handle(val,label)})); });
  }

  function openBuilder(pref){
    const url = CFG.mode==='main_site' ? (CFG.mainSiteUrl.replace(/\/$/,'') + '/#contact') : (CFG.builderUrl || '/#builder');
    // For builder mode go to builder; for main site, send to builder app if configured
    const target = (CFG.mode==='main_site' && CFG.builderAppUrl) ? CFG.builderAppUrl : url;
    window.open(target, '_blank');
  }

  function waLink(text){
    const num=(CFG.whatsapp||'').replace(/[^0-9]/g,'');
    return 'https://wa.me/'+num+'?text='+encodeURIComponent(text||'Hello H.MISHRA0001, I need help with a website.');
  }

  function detectIntent(t){
    const s=t.toLowerCase();
    if(/price|pricing|cost|plan|₹|\$/.test(s)) return 'pricing';
    if(/upgrade|audit|improve|existing website|redesign/.test(s)) return 'upgrade';
    if(/build|demo|website|start|generate/.test(s)) return 'build';
    if(/service|what do you offer|offerings/.test(s)) return 'services';
    if(/type|which website|recommend|business|booking|ecom|portfolio|saas/.test(s)) return 'type';
    if(/checklist|missing|contact details|accuracy/.test(s)) return 'checklist';
    if(/zip|download|payment|pay|unlock|preview lock|60/.test(s)) return 'payment';
    if(/human|whatsapp|call|contact|support/.test(s)) return 'human';
    if(/process|how it works|steps|workflow/.test(s)) return 'process';
    if(/contact|email|whatsapp|call|support|human/.test(s)) return 'human';
    if(/hello|hi|hey|namaste/.test(s)) return 'hello';
    return 'unknown';
  }

  async function submitLead(){
    const msg = `Lead from chatbot (${CFG.mode})\nName: ${state.lead.name}\nContact: ${state.lead.contact}\nNeed: ${state.lead.need}`;
    // Try backend lead API on builder; fallback to WhatsApp
    try{
      if(CFG.mode!=='main_site'){
        const r=await fetch('/api/leads/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:state.lead.name,email:state.lead.contact.includes('@')?state.lead.contact:'',message:msg,source:'chatbot'})});
        if(r.ok){ addBot('Thank you. Your details have been received. We will respond with the right next step.'); state.step=null; return; }
      }
    }catch(e){}
    addBot('Thank you. Please tap WhatsApp to send your details directly.');
    window.open(waLink(msg),'_blank');
    state.step=null;
  }

  function handle(val, label){
    if(label) addUser(label);
    if(state.step==='lead_name'){
      state.lead.name=val; state.step='lead_contact'; addBot('Thank you. Please share your phone/WhatsApp or email.'); return;
    }
    if(state.step==='lead_contact'){
      state.lead.contact=val; state.step='lead_need'; addBot('What do you need? (new website / upgrade / pricing / demo)'); return;
    }
    if(state.step==='lead_need'){
      state.lead.need=val; submitLead(); return;
    }

    const intent = ['build','upgrade','pricing','type','human','checklist','payment','hello'].includes(val) ? val : detectIntent(val);

    if(intent==='hello'){
      addBot('Welcome to H.MISHRA0001.\nI can help you with website demos, pricing, website type selection, upgrade/audit, process, and support.');
      setChips(QUICK); return;
    }
    if(intent==='pricing'){
      addBot('Pricing (current):\n• Starter Demo — $999 (1 project demo)\n• Business Website — $2,999\n• Premium / Growth — $5,999+\n• Monthly support — $199/mo\n• Yearly support — $1,999/yr\n\nIncludes (based on plan): design, demo/website setup, responsive layout, contact/CTA setup, and support as per plan.\nFinal quote depends on pages, features, integrations, and custom work.');
      setChips([['Build a website demo','build'],['How it works','process'],['Talk to human','human']]); return;
    }
    if(intent==='type'){
      addBot('Website types available:\n• Business / Corporate\n• Landing Page / Microsite\n• E-commerce / Marketplace\n• Portfolio / Personal\n• Booking / Appointment / Service\n• Blog / News / Media\n• Education / LMS\n• SaaS / Web App\n• Real Estate / Property\n• Restaurant / Cafe\n• Events / Entertainment\n• Community / Directory / Forum\n• Nonprofit / NGO / Government\n• Wiki / Documentation\n\nTell me your business + goal and I’ll recommend the best type and pages.');
      setChips([['Build a website demo','build'],['Upgrade / Audit','upgrade'],['Pricing','pricing']]); return;
    }
    if(intent==='build' || intent==='start'){
      addBot('To create an accurate demo, share:\n1) Business name\n2) Website type\n3) City/market\n4) Main goal (leads/bookings/sales/portfolio)\n5) Phone/WhatsApp or email\n6) Map link / logo / photos / testimonial (optional)\n\nProcess: Generate → Preview → Edit/Save versions → Payment confirmation → ZIP download.');
      setChips([['Open Builder','open_builder'],['How it works','process'],['Share my details','lead']]); return;
    }
    if(intent==='open_builder'){
      addBot('Opening the builder...');
      if(CFG.mode==='builder'){
        const el=document.querySelector('#builder'); if(el){ el.scrollIntoView({behavior:'smooth'}); }
        else { window.location.href = CFG.builderUrl || '/#builder'; }
      } else {
        const target = CFG.builderAppUrl || CFG.mainSiteUrl || CFG.builderUrl;
        window.open(target,'_blank');
      }
      setChips(QUICK); return;
    }
    if(intent==='upgrade'){
      addBot('Upgrade / Audit help:\nShare your existing website URL + main issues (design, mobile, speed, SEO, leads, content).\nWe can review and suggest the right improvement plan and a new demo direction.\n\nYou can also select “Upgrade existing website / Audit” in the builder form.');
      setChips([['Open Builder','open_builder'],['Share my details','lead'],['Talk to human','human']]); return;
    }
    if(intent==='checklist'){
      addBot('If checklist shows “Contact details present” missing: fill Contact phone/WhatsApp or Email in the builder form, then generate again.\nIf sections are missing: select the right pages/type for your business.\nManual checks: mobile layout, buttons, form, map, and content accuracy.');
      setChips([['Open Builder','open_builder'],['Talk to human','human']]); return;
    }
    if(intent==='payment'){
      addBot('Preview / Payment / ZIP:\n• Preview is available before payment.\n• Full preview opens for 60 seconds, then payment is required to continue.\n• ZIP download unlocks only after server-verified payment confirmation.\n• I can’t confirm payment/unlock without backend status.');
      setChips([['Pricing','pricing'],['How it works','process'],['Talk to human','human']]); return;
    }
    if(intent==='human' || intent==='contact'){
      addBot('Contact H.MISHRA0001:\n• WhatsApp: +' + CFG.whatsapp + '\n• Email: ' + CFG.email + '\n• Main website: ' + CFG.mainSiteUrl + '\n\nYou can also share your details here and we’ll follow up.');
      setChips([['WhatsApp','whatsapp'],['Share my details','lead'],['Open Builder','open_builder']]); return;
    }
    if(intent==='process'){
      addBot('How it works:
1) Share requirements (business, type, goal, contact, map/logo)
2) Generate demo
3) Preview and review (full preview 60s)
4) Edit/save versions (scoped AI rewrite available)
5) Payment confirmation
6) Download ZIP

For existing websites: choose Upgrade/Audit and share your URL.');
      setChips([['Build a website demo','build'],['Pricing','pricing'],['Upgrade / Audit','upgrade']]); return;
    }
    if(intent==='services'){
      addBot('Services:
• Website demo generation (multiple website types)
• Business website design/setup
• Upgrade/Audit for existing websites
• UI/UX and premium redesign
• Support plans (monthly/yearly)

Share your goal and I’ll recommend the best option.');
      setChips([['Build a website demo','build'],['Pricing','pricing'],['Talk to human','human']]); return;
    }
    if(intent==='whatsapp'){
      window.open(waLink('Hello H.MISHRA0001, I need help with a website.'),'_blank'); return;
    }
    if(intent==='lead'){
      state.step='lead_name'; state.lead={name:'',contact:'',need:''};
      addBot('Sure. What is your name?'); return;
    }

    addBot('I can help with website demos, pricing, website types, upgrade/audit, process, checklist, and payment/ZIP questions. Choose an option below.');
    setChips(QUICK);
  }

  function mount(){
    if(document.getElementById('hm-chat-btn')) return;
    const btn=el('button',{id:'hm-chat-btn',type:'button',text:'Chat'});
    const panel=el('div',{id:'hm-chat'});
    const head=el('div',{class:'hm-chat-head'});
    head.appendChild(el('button',{class:'hm-chat-close',type:'button',text:'×',onclick:()=>{panel.classList.remove('open');}}));
    head.appendChild(el('h3',{class:'hm-chat-title',text:CFG.botName}));
    head.appendChild(el('p',{class:'hm-chat-sub',text:CFG.subtitle}));
    const body=el('div',{id:'hm-chat-body',class:'hm-chat-body'});
    const chips=el('div',{id:'hm-chips',class:'hm-chips'});
    const foot=el('div',{class:'hm-chat-foot'});
    const row=el('div',{class:'hm-row'});
    const input=el('input',{id:'hm-input',type:'text',placeholder:'Type your question...'});
    const send=el('button',{id:'hm-send',type:'button',text:'Send'});
    const note=el('div',{class:'hm-note',text:'Preview is free. ZIP download unlocks after payment confirmation.'});
    row.appendChild(input); row.appendChild(send); foot.appendChild(row); foot.appendChild(note);
    panel.appendChild(head); panel.appendChild(body); panel.appendChild(chips); panel.appendChild(foot);
    document.body.appendChild(btn); document.body.appendChild(panel);

    btn.addEventListener('click', ()=>{
      panel.classList.toggle('open');
      if(panel.classList.contains('open') && !body.dataset.init){
        body.dataset.init='1';
        addBot('How may I help you today?\n\nI can help with:\n• Website demos & pricing\n• Website type recommendation\n• Upgrade / audit for existing sites\n• Process, preview, payment & ZIP rules\n• Contact / WhatsApp support');
        setChips(QUICK);
      }
    });
    async function askServer(v){
      try{
        const r=await fetch(CFG.apiUrl || '/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:v, mode:CFG.mode, page:location.pathname+location.hash})});
        const d=await r.json().catch(()=>null);
        if(r.ok && d && d.reply) return d;
      }catch(e){}
      return null;
    }
    async function sendMsg(){
      const v=input.value.trim(); if(!v) return; input.value='';
      if(state.step){ handle(v,''); return; }
      addUser(v);
      const d = await askServer(v);
      if(d && d.reply){ addBot(d.reply); if(Array.isArray(d.chips) && d.chips.length){ setChips(d.chips.map(c=>[c, c.toLowerCase()])); } return; }
      handle(v,'');
    }
    send.addEventListener('click', sendMsg);
    input.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ e.preventDefault(); sendMsg(); } });
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
