"use strict";

const box = document.getElementById('event-box');

// jeśli brakuje elementu, nic nie rób
if (!box) {
    console.warn('Brak elementu #event-box na stronie — zadanie4.js pominięte.');
} else {

    // --- utwórz panel informacyjny dynamicznie (nie trzeba zmieniać HTML) ---
    let info = document.getElementById('event-info');
    if (!info) {
        info = document.createElement('div');
        info.id = 'event-info';
        info.style.marginTop = '8px';
        info.style.fontFamily = 'monospace';
        info.style.fontSize = '0.95rem';
        info.style.color = '#222';
        // wstaw panel zaraz po box (insertBefore + parentNode pokazane)
        const parent = box.parentNode;
        parent.insertBefore(info, box.nextSibling);
    }

    // Pomocnicza funkcja do wypisywania
    function showInfo(text) {
        info.textContent = text;
    }

    // MOUSEMOVE: clientX/clientY + screenX/screenY
    box.addEventListener('mousemove', e => {
        showInfo(
            `clientX: ${e.clientX}, clientY: ${e.clientY} | ` +
            `screenX: ${e.screenX}, screenY: ${e.screenY}`
        );
    });

    // MOUSEDOWN: pokazuje modyfikatory w alert (ctrl, alt, shift)
    box.addEventListener('mousedown', e => {
        alert(`Kliknięto w box!\nctrlKey: ${e.ctrlKey}\naltKey: ${e.altKey}\nshiftKey: ${e.shiftKey}`);
    });

    // MOUSEOVER / MOUSEOUT: zmiana stylu i zapis czasu
    box.addEventListener('mouseover', e => {
        box.style.backgroundColor = '#f0f8ff';
        box.style.borderColor = '#0066cc';
        showInfo('mouse over - pochwycono kursor nad polem');
    });

    box.addEventListener('mouseout', e => {
        box.style.backgroundColor = '';
        box.style.borderColor = '';
        showInfo('mouse out - kursor opuścił pole');
    });

    // dodatkowo: mouseenter/mouseleave mogą być użyte zamiast over/out gdy nie chcemy
    // aby eventy wywoływały się dla potomków elementu

    // KEYDOWN: pokazanie keyCode / code i modyfikatorów
    document.addEventListener('keydown', e => {
        // keyCode jest przestarzałe, ale zadanie wymaga pokazania go — użyjemy obu
        const keyCode = e.keyCode || e.which;
        showInfo(
            `key pressed -> key: ${e.key}, code: ${e.code}, keyCode: ${keyCode} | ` +
            `ctrl:${e.ctrlKey}, alt:${e.altKey}, shift:${e.shiftKey}`
        );
    });

    // Opcjonalnie: pokaż instrukcję użytkownikowi
    const hint = document.createElement('div');
    hint.style.fontSize = '0.9rem';
    hint.style.color = '#555';
    hint.style.marginTop = '6px';
    hint.textContent = 'Instrukcja: porusz myszką w polu (mousemove), najedź (mouseover), kliknij (mousedown). Naciśnij klawisz, aby zobaczyć keyCode.';
    info.parentNode.insertBefore(hint, info.nextSibling);
}
