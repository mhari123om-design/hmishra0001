
(function(){
  const WA = "https://wa.me/917050014928?text=";
  const BUILDER = "https://hmishra0001-demo-studio.onrender.com";
  const CONTACT = (location.pathname.endsWith('index.html') || location.pathname === '/' || location.pathname.endsWith('/hmishra0001/')) ? "#contact" : "index.html#contact";
  const PRICES = {
    project: "$299",
    store: "$799",
    monthly: "$699/month"
  };

  function el(tag, cls, text){
    const e = document.createElement(tag);
    if(cls) e.className = cls;
    if(text) e.textContent = text;
    return e;
  }

  const launcher = el('button','hm-chat-launcher','Chat');
  launcher.type = 'button';
  launcher.setAttribute('aria-label','Open chat assistant');

  const panel = el('div','hm-chat-panel');
  panel.innerHTML = `
    <div class="hm-chat-head">
      <div>
        <h3 class="hm-chat-title">H.MISHRA0001 Assistant</h3>
        <div class="hm-chat-sub">Private website assistant</div>
      </div>
      <button type="button" class="hm-chat-close" aria-label="Close chat">?</button>
    </div>
    <div class="hm-chat-body" id="hmChatBody"></div>
    <div class="hm-chat-chips" id="hmChatChips"></div>
    <div class="hm-chat-actions">
      <a href="${BUILDER}" target="_blank" rel="noopener">Open Builder</a>
      <a href="${WA + encodeURIComponent('Hi H.MISHRA0001, I need help with a website/project.')}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="${CONTACT}">Contact Form</a>
    </div>
    <div class="hm-chat-note">No fake promises. For final quote, share your requirement.</div>
    <form class="hm-chat-input" id="hmChatForm">
      <input id="hmChatInput" type="text" placeholder="Type your question..." autocomplete="off" />
      <button type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  const body = panel.querySelector('#hmChatBody');
  const chips = panel.querySelector('#hmChatChips');
  const form = panel.querySelector('#hmChatForm');
  const input = panel.querySelector('#hmChatInput');
  const close = panel.querySelector('.hm-chat-close');

  function addMsg(text, who){
    const m = el('div','hm-msg ' + (who||'bot'));
    m.textContent = text;
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
  }

  function setChips(items){
    chips.innerHTML = '';
    items.forEach(it=>{
      const b = el('button','hm-chip',it.label);
      b.type='button';
      b.addEventListener('click', ()=>handle(it.value || it.label));
      chips.appendChild(b);
    });
  }

  function openPanel(){
    panel.classList.add('open');
    if(!panel.dataset.started){
      panel.dataset.started='1';
      addMsg("Welcome to H.MISHRA0001. How may I help you today?", 'bot');
      addMsg("I can help with pricing, website type, demo, or connecting you on WhatsApp.", 'bot');
      setChips([
        {label:'Build a website demo', value:'build demo'},
        {label:'Pricing', value:'pricing'},
        {label:'Upgrade my website', value:'upgrade'},
        {label:'Which website type?', value:'website type'},
        {label:'Talk to human', value:'human'}
      ]);
    }
    setTimeout(()=>input.focus(), 100);
  }

  launcher.addEventListener('click', ()=>{
    if(panel.classList.contains('open')) panel.classList.remove('open');
    else openPanel();
  });
  close.addEventListener('click', ()=>panel.classList.remove('open'));

  function reply(text, chipItems){
    addMsg(text,'bot');
    if(chipItems) setChips(chipItems);
  }

  function handle(raw){
    const text = (raw||'').trim();
    if(!text) return;
    addMsg(text,'user');
    const t = text.toLowerCase();

    if(/price|pricing|cost|charge|plan|package/.test(t)){
      reply(`Our pricing: Project package starts from ${PRICES.project}. E-commerce/App MVP starts from ${PRICES.store}. Monthly support starts from ${PRICES.monthly}. Deployment, hosting, and domain charges are separate when required. For an exact quote, share your requirement.`, [
        {label:'Get free audit', value:'free audit'},
        {label:'Open Builder', value:'build demo'},
        {label:'WhatsApp', value:'human'}
      ]);
      return;
    }

    if(/demo|build|website|app|start/.test(t) && !/upgrade|improve/.test(t)){
      reply("You can start with a free audit/sample. For a quick demo, open the Builder and share your business name, services, city, contact details, and goal. I recommend starting simple: Home, Services, About, Contact.", [
        {label:'Open Builder', value:'open builder'},
        {label:'Pricing', value:'pricing'},
        {label:'Talk to human', value:'human'}
      ]);
      if(/open builder|build demo/.test(t)) window.open(BUILDER,'_blank','noopener');
      return;
    }

    if(/upgrade|improve|redesign|existing|audit/.test(t)){
      reply("For an existing website, share your website URL, main problem (design, speed, mobile, leads, SEO), and goal. We can suggest an upgrade/audit plan before full work.", [
        {label:'Get free audit', value:'free audit'},
        {label:'WhatsApp', value:'human'},
        {label:'Pricing', value:'pricing'}
      ]);
      return;
    }

    if(/type|which website|recommend|business|restaurant|gym|salon|clinic|portfolio|store|ecommerce|e-commerce/.test(t)){
      reply("Tell me your business type and goal (leads, bookings, sales, or portfolio). Common picks: Business website (leads), Booking website (appointments), E-commerce (product sales), Portfolio (personal brand).", [
        {label:'E-commerce', value:'I need ecommerce website'},
        {label:'Booking site', value:'I need booking website'},
        {label:'Portfolio', value:'I need portfolio website'},
        {label:'WhatsApp', value:'human'}
      ]);
      return;
    }

    if(/ecommerce|e-commerce|store|sell|product|flipkart/.test(t)){
      reply(`For selling products online, an E-commerce/App MVP is the right fit. It can include product listing, cart/checkout flow, admin setup, and mobile-friendly PWA. Starting from ${PRICES.store} (custom quote).`, [
        {label:'Open Builder', value:'open builder'},
        {label:'WhatsApp', value:'human'},
        {label:'Pricing', value:'pricing'}
      ]);
      return;
    }

    if(/booking|appointment/.test(t)){
      reply("For bookings, a service website with WhatsApp/call CTA, services, location/map, and inquiry form works best. Starting from " + PRICES.project + ".", [
        {label:'Open Builder', value:'open builder'},
        {label:'WhatsApp', value:'human'}
      ]);
      return;
    }

    if(/portfolio|personal brand|creator/.test(t)){
      reply("For creators/personal brands, a portfolio website with work showcase, services, testimonials, and contact/WhatsApp CTA works best. Starting from " + PRICES.project + ".", [
        {label:'Open Builder', value:'open builder'},
        {label:'WhatsApp', value:'human'}
      ]);
      return;
    }

    if(/human|whatsapp|contact|call|talk|support/.test(t)){
      reply("You can contact H.MISHRA0001 directly on WhatsApp or use the contact form. Please share your name, business, and requirement for a faster response.", [
        {label:'Open WhatsApp', value:'open whatsapp'},
        {label:'Contact Form', value:'open contact'}
      ]);
      if(/open whatsapp/.test(t)) window.open(WA + encodeURIComponent(text.includes('Hi')?text:'Hi H.MISHRA0001, I need help with a website/project.'),'_blank','noopener');
      if(/open contact/.test(t)) window.location.href = CONTACT;
      return;
    }

    if(/free audit|audit|sample/.test(t)){
      reply("Free audit/sample is available. Share your business name, website (if any), and goal. You can use the contact form or WhatsApp for quick follow-up.", [
        {label:'Contact Form', value:'open contact'},
        {label:'WhatsApp', value:'human'}
      ]);
      return;
    }

    if(/payment|zip|preview|unlock/.test(t)){
      reply("Demo preview is available first. ZIP/download or full delivery depends on project/payment terms. For exact status, please contact support with your request details.", [
        {label:'WhatsApp', value:'human'},
        {label:'Contact Form', value:'open contact'}
      ]);
      return;
    }

    reply("I can help with website demos, pricing, upgrades, or choosing the right website type. Please share your business type and goal.", [
      {label:'Pricing', value:'pricing'},
      {label:'Build a website demo', value:'build demo'},
      {label:'WhatsApp', value:'human'}
    ]);
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const v = input.value;
    input.value = '';
    handle(v);
  });
})();
