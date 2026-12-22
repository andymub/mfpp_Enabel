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
 function alertUser(){if(popup)popup.remove();clearTimeout(timer);popup=document.createElement('div');popup.className='mfpp-inactive-popup';popup.setAttribute('role','alert');var panel=document.createElement('div');panel.className='mfpp-inactive-popup-message';panel.textContent='⚠️ La structure « '+name()+' » est inactive. Enregistrement du ticket impossible.';popup.appendChild(panel);document.body.appendChild(popup);timer=setTimeout(function(){popup.remove();popup=null;},2500);}
 form.addEventListener('click',function(e){var b=e.target.closest('button,input[type=submit]');if(b&&b.type==='submit'&&blocked()){e.preventDefault();e.stopImmediatePropagation();alertUser();}},true);
 form.addEventListener('submit',function(e){if(blocked()){e.preventDefault();e.stopImmediatePropagation();alertUser();}},true);
 select.addEventListener('change',refresh);window.addEventListener('pageshow',refresh);refresh();
 });}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
