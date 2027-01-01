document.querySelectorAll('[data-copy11]').forEach(button=>{
 let timer;
 button.addEventListener('click',async()=>{
  clearTimeout(timer);
  const original=button.getAttribute('aria-label');
  try{
   await navigator.clipboard.writeText(button.dataset.copy11);
   button.textContent='已复制';
  }catch{
   const range=document.createRange(),sel=window.getSelection();
   range.selectNodeContents(button.previousElementSibling);sel.removeAllRanges();sel.addRange(range);
   button.textContent='请手动复制';
  }
  button.setAttribute('aria-label',button.textContent);
  timer=setTimeout(()=>{button.textContent='复制群号';button.setAttribute('aria-label',original)},2200)
 })
});
