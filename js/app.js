// Basic interactive behaviors and a small savings projection demo
(function(){
  const amountEl = document.getElementById('amount');
  const monthsEl = document.getElementById('months');
  const riskEl = document.getElementById('risk');
  const projEl = document.getElementById('proj');
  const yearEl = document.getElementById('year');
  const startBtn = document.getElementById('startBtn');

  // set current year
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  function projectedSavings(monthly, months, risk){
    // simple model: base annual return depends on risk slider
    // low risk -> conservative return, high risk -> higher expected return
    const annualReturn = 0.02 + (risk / 100) * 0.10; // 2% to 12%
    const monthlyRate = Math.pow(1 + annualReturn, 1/12) - 1;
    let total = 0;
    for(let i=0;i<months;i++){
      total = (total + monthly) * (1 + monthlyRate);
    }
    return total;
  }

  function formatCurrency(n){
    return n.toLocaleString(undefined, {style:'currency', currency:'USD', maximumFractionDigits:0});
  }

  // tiny debounce for performance on inputs
  function debounce(fn, wait=150){
    let t;
    return (...args)=>{ clearTimeout(t); t=setTimeout(()=>fn(...args), wait); };
  }

  function updateProjection(){
    const monthly = Math.max(0, Number(amountEl.value));
    const months = Math.max(1, Number(monthsEl.value));
    const risk = Math.max(0, Math.min(100, Number(riskEl.value)));
    const val = projectedSavings(monthly, months, risk);
    projEl.textContent = `Projected: ${formatCurrency(Math.round(val))}`;
  }

  const debouncedUpdate = debounce(updateProjection, 120);

  [amountEl, monthsEl, riskEl].forEach(el => el && el.addEventListener('input', debouncedUpdate));

  // initial run
  updateProjection();

  // Start button navigates to calculator and focus for keyboard users
  if(startBtn){
    startBtn.addEventListener('click', ()=>{
      document.getElementById('amount').focus();
      location.hash = '#calculator';
    });
  }

  // Expose small API for progressive enhancement and tests
  window.moneytalls = {
    projectedSavings, formatCurrency
  };
})();
