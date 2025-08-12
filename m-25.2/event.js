console.log('Event module loaded-25.2');
function makeRed()
{
    console.log('makeRed called');
    document.body.style.backgroundColor = 'red';
}

// makeBlue
const makeBlue = document.getElementById("blue");
makeBlue.onclick = blumake;
function blumake() {
    console.log('makeBlue called');
    document.body.style.backgroundColor = 'blue';
}
// makePurple
const makePurple = document.getElementById("purple");
makePurple.onclick = function prupleMAKE () {
    console.log('makePurple called');
    document.body.style.backgroundColor = 'purple';
}
