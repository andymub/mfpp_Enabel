(function () {
    'use strict';

    function init() {
        document.querySelectorAll('.mfpp-medical .mfpp-facility-select').forEach(function (select) {
            var label = select.closest('.mfpp-facility-label');
            var warning = label && label.previousElementSibling;
            var form = select.closest('form');
            if (!warning || !warning.classList.contains('mfpp-facility-warning') || !form) return;
            var ticket = form.querySelector('[name="kind_table"][value="medical_tickets"]');
            var id = form.querySelector('[name="id"]');
            var original = select.value;
            var heading = form.previousElementSibling;
            if (ticket && heading && heading.classList.contains('mfpp-ticket-heading')) heading.appendChild(warning);
            else form.insertBefore(warning, form.firstChild);

            function inactive() {
                var option = select.options[select.selectedIndex];
                return !!option && option.dataset.inactive === '1';
            }

            function name() {
                var option = select.options[select.selectedIndex];
                return option ? (option.dataset.name || option.textContent) : '';
            }

            function blocked() {
                return ticket && inactive() && (!id || !Number(id.value) || select.value !== original);
            }

            function refresh() {
                select.classList.toggle('is-inactive', inactive());
                warning.hidden = !inactive();
                warning.textContent = '⚠️ ' + name() + ' : structure sanitaire inactive.';
            }

            var popup, timer;
            function alertUser(message, success) {
                if (popup) popup.remove();
                clearTimeout(timer);
                popup = document.createElement('div');
                popup.className = 'mfpp-inactive-popup';
                popup.setAttribute('role', 'alert');
                var panel = document.createElement('div');
                panel.className = 'mfpp-inactive-popup-message';
                panel.textContent = message || ('⚠️ La structure « ' + name() + ' » est inactive. Enregistrement du ticket impossible.');
                if (success) panel.classList.add('mfpp-ticket-success');
                popup.appendChild(panel);
                document.body.appendChild(popup);
                timer = setTimeout(function () {
                    popup.remove();
                    popup = null;
                }, 2500);
            }

            form.addEventListener('click', function (e) {
                var b = e.target.closest('button,input[type=submit]');
                if (b && b.type === 'submit' && blocked()) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    alertUser();
                }
            }, true);

            // Le champ WordPress name="action" masque form.action :
            // utiliser exclusivement l'URL fournie par PHP, jamais cette propriété DOM.
            function localUrl(path) {
                if (!path) throw new Error('URL manquante');
                var url = new URL(path, window.location.href);
                if (url.origin !== window.location.origin) throw new Error('URL externe');
                return url.href;
            }

            var busy = false;
            form.addEventListener('submit', async function (e) {
                if (!ticket) return;
                e.preventDefault();
                e.stopImmediatePropagation();
                if (busy) return;
                if (blocked()) { alertUser(); return; }

                var data = new FormData(form);
                if (!Number(data.get('member_id'))) { alertUser('⚠️ Veuillez sélectionner un adhérent.'); return; }
                if (!Number(data.get('facility_id'))) { alertUser('⚠️ Veuillez sélectionner une structure sanitaire.'); return; }
                if (!String(data.get('reason') || '').trim()) { alertUser('⚠️ Veuillez renseigner le motif de la prise en charge.'); return; }

                var endpoint, listUrl;
                try {
                    endpoint = localUrl(form.dataset.mfppAjaxUrl);
                    listUrl = localUrl(form.dataset.mfppListUrl);
                } catch (err) {
                    alertUser('⚠️ Adresse du formulaire indisponible. Actualisez la page du plugin.');
                    return;
                }

                data.set('action', 'mfpp_med_save');
                busy = true;
                var buttons = Array.from(form.querySelectorAll('button[type=submit],button:not([type]),input[type=submit]')).filter(function (b) { return !b.disabled; });
                buttons.forEach(function (b) { b.disabled = true; });
                var success = false;
                try {
                    var response = await fetch(endpoint, {
                        method: 'POST',
                        body: data,
                        credentials: 'same-origin',
                        headers: { Accept: 'application/json' },
                        cache: 'no-store'
                    });
                    var body = await response.text();
                    var result;
                    try { result = JSON.parse(body); } catch (err) { result = null; }

                    if (result && result.success === false) {
                        var msg = typeof result.data === 'string' ? result.data : (result.data && result.data.message);
                        alertUser('⚠️ ' + (msg || 'Impossible d’enregistrer le ticket. Vérifiez les champs renseignés.'));
                        return;
                    }
                    if (response.ok && result && result.success === true) {
                        success = true;
                        alertUser('✅ ' + ((result.data && result.data.message) || 'Ticket médical enregistré avec succès.'), true);
                        setTimeout(function () { window.location.assign(listUrl); }, 2500);
                        return;
                    }
                    if (response.status === 401 || response.status === 403 || body.trim() === '-1' || (response.redirected && /wp-login\.php/i.test(response.url))) {
                        alertUser('⚠️ Session expirée ou accès interdit. Actualisez la page et reconnectez-vous si nécessaire.');
                    } else if (body.trim() === '0' || response.status === 404) {
                        alertUser('⚠️ Service d’enregistrement introuvable. Actualisez la page ou vérifiez votre connexion WordPress.');
                    } else {
                        alertUser('❌ Réponse inattendue du serveur. Vérifiez la liste des tickets avant de réessayer.');
                    }
                } catch (err) {
                    alertUser('❌ Connexion interrompue. Vérifiez la liste des tickets avant de réessayer.');
                } finally {
                    if (!success) {
                        busy = false;
                        buttons.forEach(function (b) { b.disabled = false; });
                    }
                }
            }, true);

            select.addEventListener('change', refresh);
            window.addEventListener('pageshow', refresh);
            refresh();
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
