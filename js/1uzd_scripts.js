launchBtn.addEventListener('click', function() {
    const b64 = "cHJvZ3JhbcSTdA==";
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const secret = new TextDecoder('utf-8').decode(bytes);
    document.getElementById('result').innerHTML = secret;
    console.log('🚀 Pirmais vārds atklāts!');
});