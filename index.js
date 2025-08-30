function generatePassword() {
    const length = parseInt(document.getElementById("length").value) || 12;
    const useUpper = document.getElementById("uppercase").checked;
    const useLower = document.getElementById("lowercase").checked;
    const useNumber = document.getElementById("numbers").checked;
    const useSymbol = document.getElementById("symbols").checked;        


    let char = '';
    if (useUpper)
        char += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useLower)
        char += "abcdefghijklmnopqrstuvwxyz";
    if (useNumber)
        char += "0123456789";
    if (useSymbol)
        char += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    if (!char) {
        return '';
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        password += char.charAt(Math.floor(Math.random() * char.length));
    }

    return password;
}
 const btn = document.getElementById('generate')
const newPass = document.getElementById('password')
btn.addEventListener('click', () => {
    newPass.value = generatePassword();
})