console.log('Event module loaded m-25.3');

// makeGreen
const makeGreen = document.getElementById('green');
makeGreen.addEventListener('click', greenColor);
function greenColor() {
    console.log('Green button clicked');
  document.body.style.backgroundColor = 'green';
}
// makePink
const makePink = document.getElementById('pink');
makePink.addEventListener("click",function()
{
    console.log("Pink button clicked");
    document.body.style.backgroundColor = 'pink';
})
// makeOrange
// We will use it a lot for our event listeners
document.getElementById('orange').addEventListener('click', function() {
    console.log('Orange button clicked');
    document.body.style.backgroundColor = 'orange';
});