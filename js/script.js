const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

// Shared navigation and gentle Web Audio music
const menuButton=$('.menu-button'), navLinks=$('.nav-links');
if(menuButton)menuButton.onclick=()=>navLinks.classList.toggle('open');
let audioCtx=null, musicTimer=null, musicOn=false;
function toggleMusic(){
 if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
 musicOn=!musicOn;
 $('#musicToggle').textContent=musicOn?'♪':'♫';
 $('#musicToggle').classList.toggle('playing',musicOn);
 if(musicOn){ playTone(); musicTimer=setInterval(playTone,1800); }else clearInterval(musicTimer);
}
function playTone(){if(!musicOn||!audioCtx)return;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=[261.6,329.6,392,523.2][Math.floor(Math.random()*4)];g.gain.setValueAtTime(.025,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.8);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.8)}
const musicToggle=$('#musicToggle');if(musicToggle)musicToggle.onclick=toggleMusic;

function speak(text,rate=.85){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=rate;u.pitch=1.15;speechSynthesis.speak(u)}

const page=document.body.dataset.page;

if(page==='coloring'){
 const canvas=$('#colorCanvas'),ctx=canvas.getContext('2d');let drawing=false,color='#ff6685',eraser=false;
 function drawPicture(type){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.lineWidth=5;ctx.lineCap='round';ctx.strokeStyle='#26324a';ctx.fillStyle='#fff';
  ctx.beginPath();ctx.rect(0,0,650,430);ctx.fill();ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=6;
  if(type==='cat'){ctx.beginPath();ctx.arc(325,230,125,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.move(235,145);ctx.lineTo(220,55);ctx.lineTo(290,110);ctx.move(415,145);ctx.lineTo(430,55);ctx.lineTo(360,110);ctx.stroke();ctx.beginPath();ctx.arc(280,220,12,0,Math.PI*2);ctx.move(370,220);ctx.arc(370,220,12,0,Math.PI*2);ctx.move(325,250);ctx.lineTo(305,275);ctx.lineTo(345,275);ctx.stroke();}
  if(type==='car'){ctx.beginPath();ctx.move(85,280);ctx.lineTo(565,280);ctx.quadraticCurveTo(590,280,590,310);ctx.lineTo(590,350);ctx.lineTo(60,350);ctx.lineTo(60,310);ctx.quadraticCurveTo(60,280,85,280);ctx.move(145,280);ctx.lineTo(215,180);ctx.lineTo(430,180);ctx.lineTo(500,280);ctx.stroke();ctx.beginPath();ctx.arc(175,350,48,0,Math.PI*2);ctx.move(475,350);ctx.arc(475,350,48,0,Math.PI*2);ctx.stroke();}
  if(type==='flower'){ctx.beginPath();ctx.move(325,220);for(let i=0;i<10;i++){const a=i*Math.PI*2/10,r=i%2?80:130;ctx.lineTo(325+Math.cos(a)*r,220+Math.sin(a)*r)}ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(325,220,45,0,Math.PI*2);ctx.move(325,265);ctx.lineTo(325,390);ctx.stroke();ctx.beginPath();ctx.ellipse(290,330,60,25,-.5,0,Math.PI*2);ctx.stroke();}
  if(type==='fruit'){ctx.beginPath();ctx.arc(240,250,100,0,Math.PI*2);ctx.move(430,250);ctx.arc(430,250,100,0,Math.PI*2);ctx.move(335,155);ctx.lineTo(335,90);ctx.move(335,110);ctx.quadraticCurveTo(400,55,440,120);ctx.stroke();ctx.beginPath();ctx.arc(240,250,7,0,Math.PI*2);ctx.move(430,250);ctx.arc(430,250,7,0,Math.PI*2);ctx.stroke();}
 }
 drawPicture('cat');
 function point(e){const r=canvas.getBoundingRect?canvas.getBoundingRect():canvas.getBoundingClientRect();const touch=e.touches?e.touches[0]:e;return{x:(touch.clientX-r.left)*canvas.width/r.width,y:(touch.clientY-r.top)*canvas.height/r.height}}
 canvas.onpointerdown=e=>{drawing=true;const p=point(e);ctx.beginPath();ctx.moveTo(p.x,p.y)};canvas.onpointermove=e=>{if(!drawing)return;const p=point(e);ctx.lineWidth=eraser?28:18;ctx.lineCap='round';ctx.strokeStyle=eraser?'#fff':color;ctx.lineTo(p.x,p.y);ctx.stroke()};canvas.onpointerup=()=>drawing=false;canvas.onpointerleave=()=>drawing=false;
 $$('#palette button').forEach(b=>b.onclick=()=>{eraser=false;color=b.dataset.color;$$('#palette button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')});$('#palette button').classList.add('selected');$('#eraser').onclick=()=>eraser=true;$('#clearCanvas').onclick=()=>drawPicture($('#pictureTabs .selected').dataset.picture);$$('#pictureTabs button').forEach(b=>b.onclick=()=>{$$('#pictureTabs button').forAll?.();$$('#pictureTabs button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');drawPicture(b.dataset.picture)});
}

if(page==='alphabet'){
 const letters=[['A','🍎','Apple'],['B','🐻','Bear'],['C','🐱','Cat'],['D','🐶','Dog'],['E','🐘','Elephant'],['F','🐟','Fish'],['G','🦒','Giraffe'],['H','🏠','House'],['I','🍦','Ice cream'],['J','🫙','Jar'],['K','🪁','Kite'],['L','🦁','Lion'],['M','🐒','Monkey'],['N','🥜','Nut'],['O','🦉','Owl'],['P','🐧','Penguin'],['Q','👑','Queen'],['R','🌈','Rainbow'],['S','⭐','Star'],['T','🐯','Tiger'],['U','☂️','Umbrella'],['V','🚐','Van'],['W','🐳','Whale'],['X','🎹','Xylophone'],['Y','🪀','Yo-yo'],['Z','🦓','Zebra']];
 function show(i){const [l,e,w]=letters[i];$('#bigLetter').textContent=l;$('#letterEmoji').textContent=e;$('#letterWord').textContent=w;$$('#letterWheel button').forEach(x=>x.classList.toggle('selected',x.dataset.i==i))}
 letters.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x[0];b.dataset.i=i;b.onclick=()=>show(i);$('#letterWheel').appendChild(b)});show(0);
 $('#pronounceLetter').onclick=()=>speak($('#bigLetter').textContent+' is for '+$('#letterWord').textContent);
 function quiz(){const i=Math.floor(Math.random()*letters.length);const [l,e,w]=letters[i];$('#quizLetter').textContent=l;$('#letterFeedback').textContent='';let opts=[i];while(opts.length<3){let n=Math.floor(Math.random()*letters.length);if(!opts.includes(n))opts.push(n)}opts.sort(()=>Math.random()-0.5);$('#letterAnswers').innerHTML='';opts.forEach(n=>{const b=document.createElement('button');b.textContent=letters[n][1];b.onclick=()=>{if(n===i){$('#letterFeedback').textContent='🎉 Great job! '+l+' is for '+w;speak('Great job')}else{$('#letterFeedback').textContent='Try again!';speak('Try again')}};$('#letterAnswers').appendChild(b)});}
 quiz();
}

if(page==='numbers'){
 const grid=$('#numberGrid');for(let i=1;i<=100;i++){const b=document.createElement('button');b.textContent=i;b.onclick=()=>speak(String(i));grid.appendChild(b)}
 let answer=0;function newMath(){const add=Math.random()<.65,a=Math.floor(Math.random()*10)+1,b=Math.floor(Math.random()*10)+1;if(add){answer=a+b;$('#equation').textContent=`${a} + ${b} = ?`}else{const x=Math.max(a,b),y=Math.min(a,b);answer=x-y;$('#equation').textContent=`${x} − ${y} = ?`}const vals=new Set([answer]);while(vals.size<3)vals.add(answer+Math.floor(Math.random()*7)-3);$('#mathOptions').innerHTML='';[...vals].sort(()=>Math.random()-0.5).forEach(v=>{const b=document.createElement('button');b.textContent=v;b.onclick=()=>{if(v===answer){$('#mathFeedback').textContent='🌟 Excellent!';speak('Excellent!');setTimeout(newMath,900)}else{$('#mathFeedback').textContent='Almost! Try again.';speak('Try again')}};$('#mathOptions').appendChild(b)})}
 newMath();$('#sayMath').onclick=()=>speak($('#equation').textContent.replace('=', 'equals'));
}

if(page==='rhymes'){
 const rhymes=[['Twinkle, Twinkle','🌙 ⭐','Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.'],['Baa Baa Black Sheep','🐑 ☁️','Baa, baa, black sheep,\nHave you any wool?\nYes sir, yes sir,\nThree bags full!'],['Five Little Ducks','🦆 💧','Five little ducks went out one day,\nOver the hill and far away.\nMother duck said, “Quack, quack, quack, quack,”\nBut only four little ducks came back.'],['The Wheels on the Bus','🚌 🎶','The wheels on the bus go round and round,\nRound and round, round and round.\nThe wheels on the bus go round and round,\nAll through the town.']];let selected=0;
 rhymes.forEach((r,i)=>{const b=document.createElement('button');b.textContent=r[0];b.onclick=()=>select(i);$('#rhymeList').appendChild(b)});function select(i){selected=i;$$('#rhymeList button').forEach((b,n)=>b.classList.toggle('selected',n===i));$('#rhymeIllustration').textContent=rhymes[i][1];$('#rhymeTitle').textContent=rhymes[i][0];$('#rhymeLyrics').textContent=rhymes[i][2]}select(0);
 $('#playRhyme').onclick=()=>{speechSynthesis.cancel();speak(rhymes[selected][2].replace(/,/g,'.'),.72)};$('#pauseRhyme').onclick=()=>speechSynthesis.cancel();
}

if(page==='animals'){
 const items=[['animal','🐶','Dog'],['animal','🐱','Cat'],['animal','🦁','Lion'],['animal','🐘','Elephant'],['animal','🐼','Panda'],['animal','🐰','Rabbit'],['animal','🦋','Butterfly'],['animal','🐢','Turtle'],['fruit','🍎','Apple'],['fruit','🍌','Banana'],['fruit','🍇','Grapes'],['fruit','🍓','Strawberry'],['fruit','🍊','Orange'],['fruit','🍉','Watermelon'],['fruit','🥭','Mango'],['fruit','🍍','Pineapple']];
 function render(filter='all'){$('#discoveryGrid').innerHTML='';items.filter(x=>filter==='all'||x[0]===filter).forEach(x=>{const b=document.createElement('button');b.className='discovery-card';b.innerHTML=`<div class="emoji">${x[1]}</div><h3>${x[2]}</h3>`;b.onclick=()=>speak(x[2]);$('#discoveryGrid').appendChild(b)})}render();$$('.filter-buttons button').forEach(b=>b.onclick=()=>{$$('.filter-buttons button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');render(b.dataset.filter)});
}

if(page==='games'){
 const board=$('#gameBoard');function memory(){board.innerHTML='<div class="memory-grid"></div>';const emojis=['🐼','🦊','🐸','🐵','🐼','🦊','🐸','🐵','🐱','🐶','🐱','🐶'].sort(()=>Math.random()-0.5),grid=$('.memory-grid',board);let open=[],locked=false,matches=0;emojis.forEach((e,i)=>{const b=document.createElement('button');b.className='memory-card hidden';b.textContent=e;b.onclick=()=>{if(locked||open.includes(b)||b.dataset.done)return;b.classList.remove('hidden');open.push(b);if(open.length===2){locked=true;if(open[0].textContent===open[1].textContent){open.forEach(x=>x.dataset.done='1');open=[];locked=false;matches++;if(matches===6)setTimeout(()=>board.insertAdjacentHTML('beforeend','<h3 style="text-align:center">🎉 You matched everything!</h3>'),100)}else setTimeout(()=>{open.forEach(x=>x.classList.add('hidden'));open=[];locked=false},700)}};grid.appendChild(b)})}
 function alphabet(){const letters=['A','B','C','D','E','F'],target=letters[Math.floor(Math.random()*letters.length)];board.innerHTML=`<div class="guess-area"><h2>Find the letter ${target}</h2><div class="answer-grid"></div><p class="feedback"></p></div>`;letters.sort(()=>Math.random()-0.5).forEach(l=>{const b=document.createElement('button');b.textContent=l;b.onclick=()=>{const f=$('.feedback',board);if(l===target){f.textContent='🎉 Correct!';setTimeout(alphabet,800)}else f.textContent='Try again!'};$('.answer-grid',board).appendChild(b)})}
 function guess(){const answer=Math.floor(Math.random()*10)+1;board.innerHTML='<div class="guess-area"><h2>I am thinking of 1 to 10</h2><input type="number" min="1" max="10" id="guessInput"><button id="guessButton">Guess</button><p class="feedback"></p></div>';$('#guessButton').onclick=()=>{const v=Number($('#guessInput').value),f=$('.feedback',board);if(!v)return;f.textContent=v===answer?'🎉 You found it!':v<answer?'Go higher! ↑':'Go lower! ↓'}}
 function puzzle(){const nums=['1','2','3','4','5','6','7','8',''];board.innerHTML='<div class="puzzle-area"><h2>Put the numbers in order</h2><div class="puzzle-grid"></div><p class="feedback"></p></div>';let data=[...nums].sort(()=>Math.random()-0.5);function render(){const g=$('.puzzle-grid',board);g.innerHTML='';data.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{const empty=data.indexOf('');if([empty-1,empty+1,empty-3,empty+3].includes(i)&&!(empty%3===0&&i===empty-1)&&!(empty%3===2&&i===empty+1)){[data[empty],data[i]]=[data[i],data[empty]];render();if(data.join(',')==='1,2,3,4,5,6,7,8,' )$('.feedback',board).textContent='🧩 Puzzle complete!'}};g.appendChild(b)})}render()}
 const actions={memory,alphabet,guess,puzzle};memory();$$('.game-tabs button').forEach(b=>b.onclick=()=>{$$('.game-tabs button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');actions[b.dataset.game]()});
}
