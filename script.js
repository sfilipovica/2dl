// 1. Atlasām elementus no HTML
const vardaLauks = document.getElementById('lietotajaVards');
const sveicienaTeksts = document.getElementById('sveiciens');
const stilaPoga = document.getElementById('mainitStiluBtn');
const sekcija = document.getElementById('interaktivitate');

// 2. Pievienojam notikumu "input" (reaģē uz rakstīšanu)
vardaLauks.addEventListener('input', function() {
    // Iegūstam ievadīto vērtību
    const vards = vardaLauks.value;
    
    if (vards.length > 0) {
        sveicienaTeksts.textContent = `Sveiki, ${vards}! Prieks tevi redzēt.`;
        sveicienaTeksts.style.color = 'green'; // Teksta stila maiņa
    } else {
        sveicienaTeksts.textContent = 'Sveiciens parādīsies šeit...';
        sveicienaTeksts.style.color = 'gray';
    }
});

// 3. Pievienojam notikumu "click" (reaģē uz klikšķi)
stilaPoga.addEventListener('click', function() {
    // Mainām sekcijas fona krāsu uz nejaušu vai konkrētu toni
    if (sekcija.style.backgroundColor === 'lightblue') {
        sekcija.style.backgroundColor = 'transparent';
        stilaPoga.textContent = 'Ieslēgt krāsu';
    } else {
        sekcija.style.backgroundColor = 'lightblue';
        stilaPoga.textContent = 'Izslēgt krāsu';
    }
});