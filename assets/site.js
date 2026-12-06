(function(){
 const cfg=window.PORTFOLIO_CONFIG||{};
 if(cfg.analyticsId && /^G-[A-Z0-9]+$/i.test(cfg.analyticsId) && cfg.analyticsId!=="G-REPLACE_ME"){
   const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(cfg.analyticsId);document.head.appendChild(script);
   window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',cfg.analyticsId);
 }
 document.querySelectorAll('[data-linkedin]').forEach(el=>{if(cfg.linkedin){el.href=cfg.linkedin;el.removeAttribute('aria-disabled')}else{el.removeAttribute('href');el.textContent='LinkedIn link to be added';el.setAttribute('aria-disabled','true')}});
 document.querySelectorAll('[data-resume]').forEach(el=>{if(cfg.resumeUrl){el.href=cfg.resumeUrl;el.removeAttribute('aria-disabled')}else{el.removeAttribute('href');el.textContent='Resume PDF to be added';el.setAttribute('aria-disabled','true')}});
 const form=document.getElementById('contact-form');if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!cfg.email){alert('The contact email has not been configured yet. Please use the LinkedIn link after it is added.');return}const fd=new FormData(form);const subject='Portfolio inquiry from '+fd.get('name');const body='From: '+fd.get('name')+' ('+fd.get('email')+')\n\n'+fd.get('message');window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(cfg.email)+'&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body),'_blank');
  });
}
})();
