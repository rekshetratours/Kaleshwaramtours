/* Language selector: తెలుగు (default) / English / हिन्दी.
   Telugu = this site. English and Hindi = the same page opened through Google Translate. */
(function(){
  if(window.rtLang||/updates-admin/.test(location.pathname))return;
  window.rtLang=true;
  var SITE='https://rekshetratours.com';
  var LANGS=[['te','తెలుగు'],['en','English'],['hi','हिन्दी']];
  var proxied=/\.translate\.goog$/.test(location.hostname);
  var q=new URLSearchParams(location.search);
  var lang=proxied?(q.get('_x_tr_tl')||'en'):'te';

  /* Telugu text for the English menu, buttons and headings */
  var TE={
    'Kaleshwaram యాత్ర':'కాళేశ్వరం యాత్ర','Enquiry':'విచారణ','Nearby Temples':'సమీప ఆలయాలు','Book Now':'బుక్ చేయండి','Distance Table':'దూరాల పట్టిక','Distance':'దూరం','FAQ':'ప్రశ్నలు','Gallery':'గ్యాలరీ','About Us':'మా గురించి','Privacy Policy':'గోప్యతా విధానం','Terms & Conditions':'నిబంధనలు','Kaleshwaram Tourism':'కాళేశ్వరం పర్యాటకం','Kaleshwaram Yatra':'కాళేశ్వరం యాత్ర','Tourism':'పర్యాటకం','Yatra':'యాత్ర','QUICK LINKS':'త్వరిత లింకులు','CONTACT US':'సంప్రదించండి','FOLLOW US':'మమ్మల్ని అనుసరించండి','Follow us:':'అనుసరించండి:','Tour Packages':'యాత్ర ప్యాకేజీలు','Packages & custom tours':'ప్యాకేజీలు & ప్రత్యేక యాత్రలు','Two-Day Pilgrimage':'రెండు రోజుల యాత్ర','Panchakrosa Parikrama':'పంచక్రోశ పరిక్రమణ','🪔 Plan Your Yatra':'🪔 మీ యాత్ర ప్లాన్ చేయండి','Plan Your Yatra':'మీ యాత్ర ప్లాన్ చేయండి','Temple Darshan • Triveni Sangamam • Local Sightseeing':'ఆలయ దర్శనం • త్రివేణి సంగమం • స్థానిక సందర్శన','Temple Visit • Nearby Temples • Local Sightseeing • Stay Assistance':'ఆలయ దర్శనం • సమీప ఆలయాలు • స్థానిక సందర్శన • వసతి సహాయం','Explore Kaleshwaram and nearby spiritual destinations':'కాళేశ్వరం, సమీప పుణ్యక్షేత్రాలు దర్శించండి','Temple Visit':'ఆలయ దర్శనం','Local Sightseeing':'స్థానిక సందర్శన','Travel Assistance':'ప్రయాణ సహాయం','Stay Assistance':'వసతి సహాయం','Nearby Destinations':'సమీప ప్రదేశాలు','Multiple Temples':'అనేక ఆలయాలు','Flexible Itinerary':'అనుకూల ప్రణాళిక','Group Travel':'బృంద యాత్ర','1 Day':'1 రోజు','2 Days':'2 రోజులు','Custom':'మీ ఇష్టం','Daily pujas':'రోజువారీ పూజలు','Permanent pujas':'శాశ్వత సేవలు','Special pujas':'విశేష పూజలు','➤ Get Directions':'➤ దారి చూడండి','Nearby Places by Distance':'దూరం ప్రకారం సమీప ప్రదేశాలు','Customized Yatra Plans':'మీకు అనుకూలమైన యాత్ర ప్రణాళికలు','Temple Tourism Specialists':'ఆలయ పర్యాటక నిపుణులు','Family & Group Tours':'కుటుంబ & బృంద యాత్రలు','Accommodation Support':'వసతి సహాయం','Local Transport Support':'స్థానిక రవాణా సహాయం','Reliable & Personalized Service':'నమ్మకమైన వ్యక్తిగత సేవ',
    'Home':'హోమ్','Travel Guide':'యాత్ర గైడ్','Tours':'యాత్రలు','Plan Your Trip':'మీ యాత్ర ప్లాన్','Contact':'సంప్రదించండి',
    '📅 Book Now':'📅 బుక్ చేయండి','50 KM Circuit':'50 కి.మీ. యాత్ర','📍 Directions':'📍 దారి',
    'DISCOVER THE SACRED JOURNEY OF':'పవిత్ర యాత్రను తెలుసుకోండి',
    'Kaleshwaram Temple Tours & Yatra':'కాళేశ్వరం ఆలయ యాత్ర',
    'Darshan, Pujas & Pilgrimage Tour Packages':'దర్శనం, పూజలు & యాత్ర ప్యాకేజీలు',
    'Explore temples, sacred rivers, heritage sites and spiritual destinations around Kaleshwaram with customized tour packages.':'కాళేశ్వరం చుట్టుపక్కల ఆలయాలు, పవిత్ర నదులు, చారిత్రక ప్రదేశాలను మీకు అనుకూలమైన యాత్ర ప్యాకేజీలతో దర్శించండి.',
    '🪔 Book Your Yatra →':'🪔 మీ యాత్ర బుక్ చేయండి →','Explore Tours →':'యాత్రలు చూడండి →','View Details →':'వివరాలు చూడండి →','📅 Book Now →':'📅 బుక్ చేయండి →',
    'Popular Pilgrimage Tours':'ప్రసిద్ధ యాత్రలు',
    'Choose a package or get a customized plan for your Kaleshwaram Yatra.':'మీ కాళేశ్వరం యాత్రకు ప్యాకేజీ ఎంచుకోండి లేదా ప్రత్యేక ప్లాన్ పొందండి.',
    'Kaleshwaram One-Day Tour':'కాళేశ్వరం ఒక రోజు యాత్ర','Kaleshwaram Two-Day Pilgrimage':'కాళేశ్వరం రెండు రోజుల యాత్ర','Kaleshwaram Temple Circuit':'కాళేశ్వరం క్షేత్ర యాత్ర',
    'Why Travel With Rekshetra Tours?':'రీక్షేత్ర టూర్స్‌తో ఎందుకు?'
  };
  function teluguLabels(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode())){
      var key=n.nodeValue.replace(/\s+/g,' ').trim();
      if(Object.prototype.hasOwnProperty.call(TE,key))n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),TE[key]);
    }
  }

  function target(code){
    var keep=new URLSearchParams(location.search);
    Array.from(keep.keys()).forEach(function(k){if(k.indexOf('_x_tr_')===0)keep.delete(k);});
    var s=keep.toString();
    var url=SITE+location.pathname+(s?'?'+s:'')+location.hash;
    return code==='te'?url:'https://translate.google.com/translate?sl=auto&tl='+code+'&u='+encodeURIComponent(url);
  }

  function start(){
    var st=document.createElement('style');
    st.textContent='#rt-lang{display:flex;justify-content:flex-end;gap:6px;padding:5px 12px;background:#382117;font:600 14px/1.4 sans-serif}'+
      '#rt-lang a{border:1px solid #d47b18;color:#fff;border-radius:16px;padding:3px 12px;text-decoration:none}'+
      '#rt-lang a[aria-current=true]{background:#d47b18}';
    document.head.appendChild(st);
    if(lang==='te')teluguLabels();
    var bar=document.createElement('div');
    bar.id='rt-lang';bar.className='notranslate';bar.setAttribute('translate','no');
    LANGS.forEach(function(l){
      var a=document.createElement('a');
      a.textContent=l[1];a.lang=l[0];a.href=target(l[0]);a.target='_top';
      if(l[0]===lang)a.setAttribute('aria-current','true');
      bar.appendChild(a);
    });
    document.body.insertBefore(bar,document.body.firstChild);
  }
  if(document.readyState!=='loading')start();else document.addEventListener('DOMContentLoaded',start);
})();
