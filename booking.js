(()=>{'use strict';
 const form=document.querySelector('#booking-form');
 if(!form)return;
 const lang=document.documentElement.lang;
 const words=lang==='ary'?{intro:'السلام عليكم، بغيت ناخد موعد فالعيادة.',subject:'طلب موعد — ',phone:'عافاكم دخلوا رقم هاتف صحيح.',status:'الرسالة واجدة فالإيميل ديالكم. خاصكم تصيفطوها باش توصل للعيادة؛ الموعد كيتأكد من بعد اتصال العيادة.',close:'شكراً. كنستنى اتصالكم باش نأكدو الموعد.'}:lang==='ar'?{intro:'السلام عليكم، أرغب في حجز موعد بالعيادة.',subject:'طلب موعد — ',phone:'يرجى إدخال رقم هاتف صحيح.',status:'تم إعداد مسودة الرسالة في بريدكم الإلكتروني. أرسلوها ليصل الطلب إلى العيادة؛ لا يتأكد الموعد إلا بعد اتصال العيادة.',close:'شكراً. أنتظر اتصالكم لتأكيد الموعد.'}:{intro:'Bonjour, je souhaite prendre rendez-vous au cabinet.',subject:'Demande de rendez-vous — ',phone:'Indiquez un numéro de téléphone valide.',status:'Votre brouillon est prêt dans votre messagerie. Envoyez-le pour transmettre la demande au cabinet. Le rendez-vous reste à confirmer par le cabinet.',close:'Merci de me contacter pour confirmer le rendez-vous.'};
 const extra=document.querySelector('#booking-extra'),insurance=document.querySelector('#booking-insurance'),otherWrap=document.querySelector('#booking-other-wrap'),phone=document.querySelector('#booking-phone'),day=document.querySelector('#booking-day');
 const today=new Date();day.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
 phone.removeAttribute('pattern');
 function update(){
  const returning=form.elements['patient-kind'].value==='returning';
  extra.hidden=returning;extra.disabled=returning;
  otherWrap.hidden=insurance.value!=='other';
  document.querySelector('#booking-other').disabled=returning||insurance.value!=='other';
 }
 form.querySelectorAll('[name=patient-kind]').forEach(input=>input.addEventListener('change',update));
 insurance.addEventListener('change',update);
 phone.addEventListener('input',()=>phone.setCustomValidity(''));
 form.addEventListener('input',()=>{document.querySelector('#booking-status').textContent=''});
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const number=phone.value.trim();
  phone.setCustomValidity(/^[+0-9() .-]{6,25}$/.test(number)&&number.replace(/\D/g,'').length>=6?'':words.phone);
  if(!form.reportValidity())return;
  const returning=form.elements['patient-kind'].value==='returning';
  const selected=form.querySelector('[name=patient-kind]:checked');
  const lines=[words.intro,'',selected.parentElement.textContent.trim()];
  const ids=['lastname','name','phone','reason','day','period',...(!returning?['address','cin','insurance','other','message']:[])];
  ids.forEach(id=>{
   const input=document.querySelector('#booking-'+id);
   if(input.disabled||!input.value.trim()||(id==='period'&&input.value==='0'))return;
   const label=form.querySelector('label[for="booking-'+id+'"]').textContent.replace(/\s*\*$/,'').trim();
   const value=input.tagName==='SELECT'?input.selectedOptions[0].textContent:input.value.trim();
   lines.push(label+' : '+value);
  });
  lines.push('',words.close);
  const subject=words.subject+document.querySelector('#booking-reason').value;
  window.location.href='mailto:Cabinetdrselloumyassir@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));
  document.querySelector('#booking-status').textContent=words.status;
 });
 update();
})();
