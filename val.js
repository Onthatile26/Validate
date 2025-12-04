function validateAge(age) {
    return age >= 18;
}

let ageInput = Number(prompt("Enter your age:"));

document.getElementById("output").innerHTML =
    "Adult? " + validateAge(ageInput);
