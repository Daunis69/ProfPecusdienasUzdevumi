function handleFunClick() {
    // KĻŪDA šeit - nepareizs elements
    const b64 = "Zm9yxaFp";
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const secret = new TextDecoder('utf-8').decode(bytes);
    document.getElementById('cool').innerHTML = secret;  // shows "forši"

    console.log('🌈 Trešais vārds atklāts!');
}