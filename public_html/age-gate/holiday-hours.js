document.addEventListener('DOMContentLoaded', function () {
    const end = Date.parse('2027-01-12T00:00:00+03:00');
    const key = 'garden-holiday-hours-2027';
    function mount() {
        if (Date.now() >= end) return;
        const tab = document.createElement('button');
        tab.className = 'gl-hours-tab';
        tab.textContent = 'График работы';
        tab.setAttribute('aria-haspopup', 'dialog');
        const dialog = document.createElement('dialog');
        dialog.className = 'gl-hours';
        dialog.setAttribute('aria-labelledby', 'gl-hours-title');
        dialog.innerHTML = `
            <button class="gl-hours-close" aria-label="Закрыть">×</button>
            <img class="gl-hours-logo" src="/img/logo-gl.webp" alt="Garden Lounge" width="56" height="52">
            <h2 id="gl-hours-title">График работы<br>в праздничные дни</h2>
            <dl>
                <div><dt>31 декабря</dt><dd>Выходной</dd></div>
                <div><dt>1 января</dt><dd>18:00 — 03:00</dd></div>
                <div><dt>2 января</dt><dd>15:00 — 03:00</dd></div>
                <div><dt>3–7 января</dt><dd>15:00 — 02:00</dd></div>
                <div><dt>8–9 января</dt><dd>15:00 — 03:00</dd></div>
                <div><dt>10 января</dt><dd>15:00 — 01:00</dd></div>
            </dl>`;
        document.body.append(tab, dialog);
        function open() {
            if (Date.now() >= end) return;
            tab.hidden = true;
            dialog.showModal();
            try { localStorage.setItem(key, '1'); } catch (_) {}
        }
        tab.onclick = open;
        dialog.querySelector('button').onclick = () => dialog.close();
        dialog.addEventListener('click', event => {
            if (event.target !== dialog) return;
            const rect = dialog.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
        });
        dialog.addEventListener('close', () => {
            tab.hidden = false;
            tab.focus({preventScroll: true});
        });
        let seen = false;
        try { seen = localStorage.getItem(key) === '1'; } catch (_) {}
        if (!seen) open();
        function expire() {
            const remaining = end - Date.now();
            if (remaining > 0) {
                setTimeout(expire, Math.min(remaining, 2147483647));
                return;
            }
            dialog.remove();
            tab.remove();
        }
        expire();
    }
    const gate = document.getElementById('gl-age-gate');
    if (gate) {
        gate.querySelector('#gl-age-gate-yes').addEventListener('click', mount, {once: true});
    } else {
        mount();
    }
});
