(function(){
 function init(){document.querySelectorAll('.mfpp-medical .mfpp-facility-select').forEach(function(select){
 var label=select.closest('.mfpp-facility-label'), warning=label.previousElementSibling, form=select.closest('form');
 if(!warning||!warning.classList.contains('mfpp-facility-warning'))return;
 if(form)form.insertBefore(warning,form.firstChild);
 function refresh(){var option=select.options[select.selectedIndex], inactive=!!option&&option.dataset.inactive==='1';select.classList.toggle('is-inactive',inactive);warning.hidden=!inactive;}
 select.addEventListener('change',refresh);window.addEventListener('pageshow',refresh);refresh();
 });}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
