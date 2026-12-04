const pages=[...document.querySelectorAll('.page')];
let current=0;
const prev=document.getElementById('prev'), next=document.getElementById('next'), counter=document.getElementById('counter');
function update(){
  pages.forEach((page,i)=>{
    page.classList.toggle('flipped',i<current);
    page.style.zIndex=String(i<current?i+1:pages.length-i);
  });
  prev.disabled=current===0;
  next.disabled=current===pages.length;
  counter.textContent=current===0?`Capa · 1/${pages.length}`:current===pages.length?`Final · ${pages.length}/${pages.length}`:`Página ${current+1} · ${pages.length}`;
}
next.addEventListener('click',()=>{if(current<pages.length){current++;update();}});
prev.addEventListener('click',()=>{if(current>0){current--;update();}});
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'&&current<pages.length){current++;update();}
  if(e.key==='ArrowLeft'&&current>0){current--;update();}
});
const correctPassword='none e tina';
const lockScreen=document.getElementById('lockScreen');
const bookContent=document.getElementById('bookContent');
const passwordInput=document.getElementById('passwordInput');
const passwordError=document.getElementById('passwordError');
function unlockBook(e){
  if(e) e.preventDefault();
  const typed=(passwordInput.value || '').trim().toLowerCase();
  if(typed === correctPassword){
    lockScreen.style.display='none';
    lockScreen.hidden=true;
    bookContent.hidden=false;
    bookContent.style.display='block';
    passwordError.textContent='';
    document.getElementById('musicStatus').textContent='Toque em ▶ para ouvir “Eu Juro”, de Armandinho. ♡';
    update();
  }else{
    passwordError.textContent='Senha incorreta. Confira se digitou: none e tina';
    passwordInput.value='';
    passwordInput.focus();
  }
}
document.getElementById('unlockForm').addEventListener('submit',unlockBook);

const bookAudio=document.getElementById('bookAudio');
const playPauseBtn=document.getElementById('playPauseBtn');
function startMusic(){
  bookAudio.play().then(()=>{
    playPauseBtn.textContent='Ⅱ Pausar música';
    document.getElementById('musicStatus').textContent='Tocando: Eu Juro — Armandinho ♫';
  }).catch(()=>{
    document.getElementById('musicStatus').textContent='Toque no botão para ouvir “Eu Juro”, de Armandinho. ♡';
    playPauseBtn.textContent='▶ Tocar “Eu Juro” ♫';
  });
}
playPauseBtn.addEventListener('click',()=>{
  if(bookAudio.paused){
    startMusic();
  }else{
    bookAudio.pause();
    playPauseBtn.textContent='▶ Continuar música';
    document.getElementById('musicStatus').textContent='Música pausada.';
  }
});
update();
