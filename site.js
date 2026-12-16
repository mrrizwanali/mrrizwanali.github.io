(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:0,rootMargin:'0px 0px 160px 0px'});els.forEach(function(e){io.observe(e)});}
  var c=document.getElementById('net'),x=c.getContext('2d'),W,H,P=[],dpr=Math.min(window.devicePixelRatio||1,2);
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.min(70,Math.floor(W*H/22000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.6});}
  function draw(){x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;}
      x.fillStyle='rgba(34,211,238,.5)';x.fillRect(p.x,p.y,p.r,p.r);
      for(var j=i+1;j<P.length;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<16000){x.strokeStyle='rgba(99,102,241,'+(0.1*(1-d/16000))+')';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();}}}
    if(!still)requestAnimationFrame(draw);}
  addEventListener('resize',size);size();draw();
})();
/* ---- Quick-answer assistant (runs in the browser, no AI service) ---- */
(function(){
  var UP='https://www.upwork.com/freelancers/~017e7a6874fda18a09', LI='https://www.linkedin.com/in/mrrizwanali', FV='https://www.fiverr.com/rizwan_ali';
  var hire='<a href="'+UP+'" target="_blank" rel="noopener">Upwork</a>, <a href="'+FV+'" target="_blank" rel="noopener">Fiverr</a>, <a href="'+LI+'" target="_blank" rel="noopener">LinkedIn</a> or email <a href="mailto:contact@rizwanali.dev">contact@rizwanali.dev</a>';
  var K=[
    {k:['hi','hello','hey','salam','assalam','aoa','good morning','good evening'],a:'Hi! 👋 I can tell you what Rizwan builds, show his projects and reviews, or help you get in touch. What are you working on?'},
    {k:['service','services','what do you','what can','help with','offer','build for','do you do'],a:'Rizwan helps teams with:<ul><li><b>AI agents &amp; automation</b>: MCP, RAG, voice agents, n8n / Make / Zapier</li><li><b>Billing &amp; payments</b>: Stripe subscriptions, plan limits, team seats, gateways</li><li><b>CRM &amp; integrations</b>: QuickBooks Online, HubSpot, OAuth</li><li><b>Multi-tenant SaaS</b> on Laravel, Node.js, React and Next.js</li></ul><a href="/#services">See all services →</a>'},
    {k:['ai','agent','agents','llm','gpt','openai','claude','gemini','chatbot','mcp','rag','langchain','langgraph','vector','voice','vapi','retell','elevenlabs','automation','n8n','make.com','zapier','workflow'],a:'Rizwan builds AI agents that do real work inside products: tools with guardrails, MCP servers, RAG assistants, voice agents (VAPI, Retell, ElevenLabs) and n8n / Make / Zapier automations. At Studio98 he built secure OAuth credential linking for an "AI employees" platform. <a href="/#ai">See how an agent fits your business →</a>'},
    {k:['stripe','billing','subscription','subscriptions','payment','payments','gateway','checkout','invoice','quickbooks','hubspot','seats','plan limits','authorize.net','cardconnect','interac'],a:'Billing and payments are a core strength. On a live real-estate SaaS he added Stripe subscriptions (5 tiers + an add-on, 15 webhook event types), a plan-limits engine and seat-based teams. He has also built QuickBooks Online and HubSpot sync, and Stripe, CardConnect and Interac payments. <a href="/blog-stripe-billing-for-saas-plan-limits-seats-webhooks">Read how he approaches billing →</a>'},
    {k:['saas','multi-tenant','multitenant','tenant','laravel','php','react','next','nextjs','node','typescript','rails'],a:'He has 10+ years on live SaaS platforms: database-per-tenant CRMs, multi-tenant commerce, team accounts and safe migrations, built on Laravel, Node.js, React and Next.js. <a href="/#work">See case studies →</a>'},
    {k:['lovable','bolt','replit','prototype','mvp','vibe','no-code','ai-built'],a:'Yes, he takes AI-built prototypes (Lovable, Bolt, Replit, Claude Code) to production: real auth, billing, multi-tenancy, tests and deployment. <a href="/blog-ai-prototype-to-production">See the checklist →</a>'},
    {k:['project','projects','case','portfolio','example','examples','work','grandcentral','rave','violerts','makh'],a:'Selected work: <b>GrandCentral</b> (multi-tenant CRM with QuickBooks &amp; payments), <b>Rave Retailer</b> (multi-tenant commerce), <b>Violerts</b> (Stripe billing &amp; teams) and <b>MAKH</b> (business-management SaaS). <a href="/#work">Open the case studies →</a>'},
    {k:['review','reviews','rating','feedback','clients','testimonial','trust','reliable'],a:'Clients rate him <b>5.0 on Fiverr (107 reviews)</b> and <b>100% Job Success on Upwork</b> (12 jobs, 976 hours). <a href="/#reviews">Read the reviews →</a>'},
    {k:['hire','contact','email','reach','talk','call','meeting','start','available','availability','quote','price','pricing','rate','rates','cost','budget','how much'],a:'The quickest way is a message on '+hire+'. Share your stack and your goal, and he will reply with an approach, the scope and a quote. He is currently available for AI and SaaS projects.'},
    {k:['timezone','time zone','hours','when','schedule','overlap','est','eastern'],a:'He works US Eastern (New York) business hours, so there is real-time overlap with US teams.'},
    {k:['stack','tech','technology','technologies','tools','skills'],a:'AI: OpenAI, Claude, Gemini, MCP, LangChain, LangGraph, Pinecone, Weaviate. Backend: Laravel, PHP, Node.js, Express, Rails. Frontend: React, Next.js, TypeScript, React Native. Data and cloud: MySQL, PostgreSQL, Redis, AWS, Google Cloud, Docker, Terraform. <a href="/#tech">Full list →</a>'},
    {k:['who','about','rizwan','background','experience','education','degree','studio98','years'],a:'Rizwan Ali is a SaaS &amp; AI agent developer with 10+ years on production platforms, at Studio98 and freelance. He holds an MS in Software Engineering from GCU Faisalabad. <a href="/#experience">See experience →</a>'},
    {k:['blog','article','articles','read','posts'],a:'There are 38 practical articles on AI agents, SaaS, Claude Code and tech comparisons. <a href="/blog">Open the blog →</a>'},
    {k:['thanks','thank you','thx','great','awesome'],a:'You are welcome! When you are ready, message Rizwan on '+hire+'.'}
  ];
  var CHIPS=['What do you build?','AI agents','Stripe billing','Case studies','Reviews','How do I hire you?'];
  function answer(q){
    var s=' '+q.toLowerCase().replace(/[^a-z0-9.\- ]/g,' ')+' ', best=null, score=0;
    K.forEach(function(it){var n=0;it.k.forEach(function(w){if(s.indexOf(' '+w+' ')>-1||(w.length>4&&s.indexOf(w)>-1))n++;});if(n>score){score=n;best=it;}});
    return best?best.a:'I am a quick-answer assistant, so I may not know that one. Rizwan can answer it directly: message him on '+hire+'.';
  }
  var css=document.createElement('style');css.textContent='';document.head.appendChild(css);
  var btn=document.createElement('button');btn.className='qa-btn';btn.setAttribute('aria-label','Open chat assistant');
  btn.innerHTML='<img src="rizwan-ali-dark.jpg" alt=""><span class="qa-dot"></span>';
  var box=document.createElement('div');box.className='qa-box';box.setAttribute('role','dialog');box.setAttribute('aria-label','Chat assistant');box.hidden=true;
  box.innerHTML='<div class="qa-head"><img src="rizwan-ali-dark.jpg" alt=""><div><b>Ask about Rizwan</b><small>Quick answers · usually replies instantly</small></div><button class="qa-x" aria-label="Close">×</button></div><div class="qa-log" aria-live="polite"></div><div class="qa-chips"></div><form class="qa-form"><input type="text" placeholder="Ask about services, AI, billing…" aria-label="Your question" maxlength="200"><button type="submit" aria-label="Send">➤</button></form><div class="qa-foot">Automated quick answers from this site, not a live chat.</div>';
  document.body.appendChild(btn);document.body.appendChild(box);
  var log=box.querySelector('.qa-log'),chips=box.querySelector('.qa-chips'),form=box.querySelector('form'),inp=form.querySelector('input');
  function add(html,who){var d=document.createElement('div');d.className='qa-msg '+who;if(who==='me'){d.textContent=html;}else{d.innerHTML=html;}log.appendChild(d);log.scrollTop=log.scrollHeight;}
  function ask(q){if(!q.trim())return;add(q,'me');var t=document.createElement('div');t.className='qa-msg bot qa-typing';t.innerHTML='<i></i><i></i><i></i>';log.appendChild(t);log.scrollTop=log.scrollHeight;setTimeout(function(){t.remove();add(answer(q),'bot');},550);}
  CHIPS.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=function(){ask(c)};chips.appendChild(b);});
  var started=false;
  function open(){box.hidden=false;btn.classList.add('on');if(!started){started=true;add('Hi! 👋 I am Rizwan\'s assistant. Ask me what he builds, see his projects, or find out how to hire him.','bot');}setTimeout(function(){inp.focus()},50);}
  function close(){box.hidden=true;btn.classList.remove('on');btn.focus();}
  btn.onclick=function(){box.hidden?open():close()};
  box.querySelector('.qa-x').onclick=close;
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)close();});
  form.onsubmit=function(e){e.preventDefault();var q=inp.value;inp.value='';ask(q);};
})();
