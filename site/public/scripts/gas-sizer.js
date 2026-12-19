(() => {
  const root = document.getElementById('gas-sizer');
  if (!root) return;
  root.innerHTML = `
  <style>
  #gas-sizer{background:#f3f6f9;border:1px solid #d4dde6;border-radius:12px;overflow:hidden;margin:26px 0;color:#25364b;font:16px/1.45 Arial,sans-serif}
  #gas-sizer header{background:#324158;color:white;padding:20px 5%;font-size:clamp(21px,4vw,28px);font-weight:bold;line-height:1.2}
  #gas-sizer small{display:block;color:#ffcf48;font:bold 11px Arial;letter-spacing:2px;margin-bottom:8px}
  #gas-sizer form{padding:4% 5%}
  #gas-sizer label{display:block;font-weight:bold;margin:0 0 17px}
  #gas-sizer select{border:1px solid #98a8ba;border-radius:6px;color:#25364b;background:white;width:100%;padding:12px 7px;font:16px Arial;margin-top:6px}
  #gas-sizer label:has(input){display:flex;align-items:center;gap:10px;font-weight:400;margin:12px 0;cursor:pointer}
  #gas-sizer input{width:20px;height:20px;flex:none;accent-color:#324158;margin:0}
  #gas-sizer button,#gas-sizer a{border:none;border-radius:6px;cursor:pointer;font:bold 16px Arial;background:#fbca46;color:#25364b;padding:15px;display:inline-block;text-decoration:none}
  #gas-sizer button{width:100%;margin:10px 0 5px}
  #gas-sizer section{background:white;padding:22px 5%;border-top:4px solid #fbca46;scroll-margin:20px}
  #gas-sizer strong{font-size:25px;line-height:1.2;display:block}
  #gas-sizer p{font:16px/1.5 Arial;margin:12px 0 18px}
  </style>
  <header><small>GAS TANK WATER HEATERS</small>Find your tank size</header>
  <form>
  <label>Does your current tank keep up?
  <select name="usage" required>
  <option value="">Choose one</option>
  <option value="fine">Yes, we have enough hot water</option>
  <option value="less">Yes, but we want to downsize</option>
  <option value="recent">It used to, but now we run out</option>
  <option value="short">We’ve always run short</option>
  <option value="new">New home or changing needs</option></select></label>
  <label>Current gas tank size<select name="tank"><option value="0">Unsure or no tank yet</option><option value="40">40 gallons</option><option value="50">50 gallons</option><option value="75">75 gallons</option></select></label>
  <label>How many people use hot water here?<select required name="people"><option value="">Choose household size</option><option value="40">1–2 people</option><option value="50">3–5 people</option><option value="75">6 or more people</option></select></label>
  <label><input type="checkbox" name="tub">We regularly fill a Jacuzzi or large soaking tub.</label>
  <label><input type="checkbox" name="long">Someone takes long showers.</label>
  <label><input type="checkbox" name="busy">Several showers or appliances run at once.</label>
  <button>See my recommendation →</button>
  <div style="text-align:center;font-size:13px">No email or phone number needed</div>
  </form>
  <section hidden tabindex="-1" aria-live="polite"><strong></strong><p></p><p hidden data-savings><b>An added benefit:</b> Downsizing may also lower your annual water heating costs.</p><a href="#estimate">Get an installation estimate →</a></section>`;
  const form=root.querySelector('form'), result=root.querySelector('section');
  form.oninput=()=>result.hidden=true;
  form.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(form), current=Number(data.get('tank')), usage=data.get('usage');
    const tub=data.has('tub'), long=data.has('long'), busy=data.has('busy');
    const base=Math.max(Number(data.get('people')),tub?75:long?50:0);
    let size=base, title='', reason=tub?'Filling a large tub regularly is one of the main reasons we recommend a 75, even for two people.':long&&base===50?'Long showers make 50 gallons a useful starting point.':'This is where we’d start for your household size.';
    if(usage==='recent'||(usage==='short'&&current>=50)){
      title='We’d check the heater first';
      reason=usage==='recent'?'Your tank used to keep up. If your routine hasn’t changed, the heater itself may be the problem.':'We’d look at how well your heater is working and when you run short before recommending a larger tank.';
      reason+=' For comparison, your usage suggests a starting point of '+base+' gallons.';
    }else if(usage==='fine'&&current){
      size=current;title='Keep your '+size+'-gallon size';
      reason='You already know this size works. With the same routine, we’d replace like for like.';
      if(base>size) reason+=' If your needs change, compare a '+base+'-gallon model.';
    }else if(usage==='less'&&current===75&&base<75){
      size=50;reason='A 50 may be enough for your household now. The price difference between a 50 and a 75 is over $1,000. We’ll account for any plumbing changes in your estimate.';
    }else if(usage==='less'&&current&&base>=current){
      size=current;title='Check before downsizing';
      reason='Your answers suggest '+base+' gallons as a starting point. We’d keep your current size if it meets your needs.';
    }else if(usage==='short'&&current===40&&base<75){
      size=50;reason='Your 40 has always fallen short. A 50 gives you extra capacity for $100 more at our base installation prices.';
    }
    if(busy) reason+=' When showers and appliances run together, hot water can run out sooner.';
    result.querySelector('strong').textContent=title||'Consider a '+size+'-gallon gas tank';
    result.querySelector('p').textContent=reason;
    result.querySelector('[data-savings]').hidden = Boolean(title) || current <= size;
    result.hidden=false;result.focus();
  };
  root.hidden=false;
})();
