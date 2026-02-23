checkButton.addEventListener('click', function() {
    var age = document.getElementById('ageInput').value;

    if (age) {
        const bytes = Uint8Array.from(atob("SmEgdHUgYsWrc2kgZm9yxaFzIHByb2dyYW1txJN0xIFqcyB1biBzbGVwZW5haXMgdsSBcmRpxYbFoSBixatzIChJUik="), c => c.charCodeAt(0));
        const secret = new TextDecoder('utf-8').decode(bytes);
        document.getElementById('result').innerHTML = secret;
        console.log('🧑 Otrais vārds atklāts!');
    }
});