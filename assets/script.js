const modal=document.getElementById('modal'),form=document.getElementById('expenseForm'),message=document.getElementById('message'),toast=document.getElementById('toast');
function notify(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2400)}
document.getElementById('addExpense').addEventListener('click',()=>{modal.hidden=false;document.getElementById('name').focus()});
function close(){modal.hidden=true}
document.getElementById('close').addEventListener('click',close);
modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
form.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('name').value.trim(),a=Number(document.getElementById('amount').value),c=document.getElementById('category').value;if(!n||!Number.isFinite(a)||a<=0){message.textContent='Enter a valid expense name and amount.';return}message.textContent=`${n} · ₹${a.toLocaleString('en-IN')} · ${c} saved in this demo.`;notify('Expense saved in this prototype.');form.reset();setTimeout(close,900)});
document.getElementById('tips').addEventListener('click',()=>notify('Tip: review your highest-spend category each week.'));
document.getElementById('viewAll').addEventListener('click',e=>{e.preventDefault();notify('These are sample recent transactions.')});