(function(){
function init(){document.querySelectorAll('.mfpp-medical .mfpp-facility-select').forEach(function(select){
 var label=select.closest('.mfpp-facility-label'), warning=label.previousElementSibling, form=select.closest('form');
 if(!warning||!warning.classList.contains('mfpp-facility-warning')||!form)return;
 var ticket=form.querySelector('[name="kind_table"][value="medical_tickets"]'), id=form.querySelector('[name="id"]'), original=select.value;
 var heading=form.previousElementSibling;
 if(ticket&&heading&&heading.classList.contains('mfpp-ticket-heading'))heading.appendChild(warning);else form.insertBefore(warning,form.firstChild);
 function inactive(){var o=select.options[select.selectedIndex];return !!o&&o.dataset.inactive==='1';}
 function name(){var o=select.options[select.selectedIndex];return o?(o.dataset.name||o.textContent):'';}
 function blocked(){return ticket&&inactive()&&(!id||id.value==='0'||select.value!==original);}
 function refresh(){select.classList.toggle('is-inactive',inactive());warning.hidden=!inactive();warning.textContent='⚠️ '+name()+' : structure sanitaire inactive.';}
 var popup,timer;
 function alertUser(message,success){if(popup)popup.remove();clearTimeout(timer);popup=document.createElement('div');popup.className='mfpp-inactive-popup';popup.setAttribute('role','alert');var panel=document.createElement('div');panel.className='mfpp-inactive-popup-message';panel.textContent=message||( '⚠️ La structure « '+name()+' » est inactive. Enregistrement du ticket impossible.');if(success)panel.classList.add('mfpp-ticket-success');popup.appendChild(panel);document.body.appendChild(popup);timer=setTimeout(function(){popup.remove();popup=null;},2500);}
 form.addEventListener('click',function(e){var b=e.target.closest('button,input[type=submit]');if(b&&b.type==='submit'&&blocked()){e.preventDefault();e.stopImmediatePropagation();alertUser();}},true);
 var busy=false;
 form.addEventListener('submit',async function(e){if(!ticket)return;e.preventDefault();e.stopImmediatePropagation();if(busy)return;if(blocked()){alertUser();return;}var data=new FormData(form);if(!Number(data.get('member_id'))){alertUser('⚠️ Veuillez sélectionner un adhérent.');return;}if(!Number(data.get('facility_id'))){alertUser('⚠️ Veuillez sélectionner une structure sanitaire.');return;}if(!String(data.get('reason')||'').trim()){alertUser('⚠️ Veuillez renseigner le motif de la prise en charge.');return;}busy=true;var buttons=Array.from(form.querySelectorAll('button[type=submit],button:not([type]),input[type=submit]')).filter(b=>!b.disabled);buttons.forEach(b=>b.disabled=true);var success=false;try{var response=await fetch(form.action.replace(/admin-post\.php(?:\?.*)?$/,'admin-ajax.php'),{method:'POST',body:data,credentials:'same-origin'});var result=await response.json();if(!result.success){alertUser('⚠️ '+(result.data&&result.data.message||'Impossible d’enregistrer le ticket.'));return;}success=true;alertUser('✅ '+result.data.message,true);setTimeout(()=>window.location.assign(result.data.redirect),2500);}catch(err){alertUser('❌ Réponse du serveur indisponible. Vérifiez la liste des tickets avant de réessayer.');}finally{if(!success){busy=false;buttons.forEach(b=>b.disabled=false);}}},true);
 select.addEventListener('change',refresh);window.addEventListener('pageshow',refresh);refresh();
 });}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
