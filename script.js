const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "+", "~", "`", "|", "}", "{", "[", "]", ":", ";", "?", ">", "<", ",", ".", "/", "-"];


function createPassword(passwordLength) {
    let password = "";
    for (let i = 0; i < passwordLength; i++) {
        password += characters[Math.floor(Math.random() * characters.length)];
    }
    return password;
}

function generatePassword() {
    let passwordLength = Number(document.getElementById("password-length").value);
    let newPassword = document.getElementsByClassName("password");

    if (passwordLength === 0 || passwordLength < 4 || passwordLength > 30) {
        alert("Password length must be between 4 and 30");
        return;
    }
    else {
        newPassword[0].textContent = createPassword(passwordLength);
        newPassword[1].textContent = createPassword(passwordLength);
    }


}



