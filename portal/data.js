/* Sample wedding. Every name here is invented. Everything stays in this browser. */
'use strict';
const KEY='sd-portal-1',WORDS={
 invitation:['Invitation','[PERSONAL LINE]\n\nWe’re getting married, and we’d love you to be there. This is your own invitation. Best with the sound on.\n\n[THEIR LINK]\n\nWith love,\nSimi and Dipen'],
 savedate:['Save the date','Hello [FAMILY], we’re getting married. Please keep [THEIR DATES] free. Your invitation will follow.\n\nWith love,\nSimi and Dipen'],
 reminder:['Reminder','Hello [FAMILY], we’re giving our caterer final numbers soon. Could you let us know by 1 July?\n\n[THEIR LINK]\n\nThank you, Simi and Dipen'],
 change:['Change of plan','Hello [FAMILY], one small change. [WHAT CHANGED] Your invitation is up to date, but please change it in your calendar.\n\n[THEIR LINK]'],
 newlink:['New link','Hello [FAMILY], here’s a fresh link to your invitation. The old one no longer works. Your reply is safe.\n\n[THEIR LINK]'],
 email:['Invitation by email','We’re getting married, and we’d love you to be there. Your invitation is waiting.\n\n[THEIR LINK]\n\nWith love,\nSimi and Dipen']};
const token=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
function sample(){
 const ev=(id,name,date,start,end,venue,line,wear,times,cap,art)=>({id,name,date,start,end,venue,addr:'',line,wear,times,cap,art});
 const events=[
  ev(1,'Mehndi','2027-08-19','16:00','21:00','The Walled Garden','Henna, good food and an easy evening in the garden.','Something bright, and flat shoes for the grass',[['16:00','Arrivals and henna'],['18:30','Supper'],['21:00','Ends']],110,0),
  ev(2,'Sangeet','2027-08-20','18:30','00:00','The Glass Barn','A night of music and dancing. Our families perform first, then the floor is yours.','Colour, sparkle and shoes you can dance in',[['18:30','Arrivals and drinks'],['19:30','Performances'],['20:30','Dinner, then dancing'],['00:00','Ends']],200,1),
  ev(3,'Wedding','2027-08-21','09:30','15:00','Long Meadow House','The ceremony lasts about two and a half hours. You don’t need to know the customs.','Indian outfits or smart formal, whichever you like',[['09:30','Arrivals and breakfast'],['10:30','Ceremony begins'],['13:00','Lunch'],['15:00','Free until the reception']],200,2),
  ev(4,'Reception','2027-08-21','18:00','00:30','Long Meadow House','Dinner, a few speeches and one last dance.','Black tie or evening dress',[['18:00','Arrivals and drinks'],['19:00','Dinner'],['20:30','Speeches and first dance'],['00:30','Ends']],220,3)];
 let pid=0,hid=0;const now=Date.now(),D=864e5,S='Simi’s side',P='Dipen’s side',F='Friends';
 /* name, side, people (* = child), invited to, state (n not sent, s sent, o opened, r replied), personal line, not coming, diet */
 const H=(name,side,people,inv,st,personal='',out=[],diet='',note='')=>{const ps=people.map(n=>({id:++pid,n:n.replace('*',''),c:n.endsWith('*')})),h={id:++hid,name,side,people:ps,contact:ps[0].n,phone:'07700 900'+String(100+hid*7).slice(-3),email:'',personal,inv,sent:{},opened:0,replied:0,rep:{},diet,note,st:'ok',why:'',token:token()};
  if(st!=='n')h.sent.invitation={by:side===P?'Dipen':'Simi',at:now-6*D};if('or'.includes(st))h.opened=now-4*D;if(st==='r'){h.replied=now-(hid%4)*D;for(const e of inv)h.rep[e]=ps.filter((p,i)=>!out.includes(e+':'+i)).map(p=>p.id)}return h};
 const families=[
  H('Patel family',S,['Nisha','Arun','Dev*','Leela*'],[1,2,3,4],'r','Nisha, we can’t wait to see you all.',[],'Nisha and Leela: vegan','So happy for you both!'),
  H('Mehta family',S,['Asha','Ravi','Maya*'],[1,2,3,4],'s','Asha, it wouldn’t be the same without you.'),
  H('Joshi family',P,['Hema','Raj','Neel*','Tara*'],[2,3,4],'r','Hema, we can’t wait to dance with you.',['4:2','4:3'],'Neel: no nuts'),
  H('Desai family',P,['Kirit','Bhavna','Jay'],[2,3,4],'o'),
  H('Amin family',P,['Kiran','Sonal'],[1,2,3,4],'r'),
  H('Kapoor family',S,['Anil','Sunita','Rohan','Isha*'],[1,2,3,4],'r','',['1:2'],'Rohan: no dairy'),
  H('Solanki family',P,['Meera','Vijay'],[3,4],'r'),
  H('Priya Nair',F,['Priya'],[3,4],'o','Priya, save me a dance.'),
  H('Farah Khan',F,['Farah'],[2,3,4],'r','',['2:0','3:0','4:0'],'','I’m away that week. Thinking of you both.'),
  H('Mistry family',S,['Lata','Suresh','Anjali'],[2,3,4],'s'),
  H('Oliver and Jess',F,['Oliver','Jess'],[2,4],'r','',[],'Jess: vegetarian'),
  H('Tom and Ellie',F,['Tom','Ellie'],[2,3,4],'n','Tom, bring your dancing shoes.'),
  H('Nina and Sam',F,['Nina','Sam'],[3,4],'n'),
  H('Lakhani family',P,['Dilip','Rekha','Kavya*'],[1,2,3,4],'n'),
  H('Trivedi family',P,['Manish','Jaya','Om*','Ria*'],[2,4],'n'),
  H('Bhatt family',P,['Usha','Naresh'],[2,4],'n')];
 families.slice(-2).forEach(h=>{h.st='waiting';h.by='Hansa'});
 const q=(id,h,t,a='')=>({id,h,q:t,a,at:now-id*D/3});
 return{v:1,next:1000,events,families,words:Object.fromEntries(Object.entries(WORDS).map(([k,v])=>[k,v[1]])),
  questions:[q(1,1,'Can we bring a pushchair to the garden?'),q(2,7,'Is there a dress code for the wedding?'),q(3,8,'Can I park overnight on Saturday?')],
  tables:[1,2,3,4].map(i=>({id:i,ev:2,name:'Table '+i,seats:i===1?10:8})),seat:{},here:{},changes:[],
  people:[{id:1,name:'Simi and Dipen',email:'',role:'full'},{id:2,name:'Hansa',email:'',role:'helper'},{id:3,name:'Jay',email:'',role:'door'}],who:'Simi',seatMore:0}}
let S;const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.v===1)return x}catch{}return null};
S=load()||sample();let canSave=true;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));canSave=true}catch{canSave=false}}
save();addEventListener('storage',e=>{if(e.key===KEY){S=load()||S;window.draw&&draw()}});
