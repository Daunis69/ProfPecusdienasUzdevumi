checkButton.addEventListener('click', function() {
    var age = document.getElementById('ageInput').value;

    if (age) {
        const secret = atob("aXI=");
        document.getElementById('result').innerHTML = secret;
        console.log('🧑 Otrais vārds atklāts!');
    }
});