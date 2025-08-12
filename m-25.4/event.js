console.log('Event module loaded m-25.4');

// option-1
function handleClick() {
    const handler = document.getElementById('handler-status');
    handler.innerText = 'it is a journey. And you are messed up RAHAT';
    console.log('Button-1 pushed');
}

// option-2
const option2 = document.getElementById('seewhy');
option2.addEventListener('click', handleClick2);
function handleClick2() {
    const handler = document.getElementById('handler-status2');
    handler.innerText = 'you are lazy as dumb fuck. wake up and work hard ';
    console.log('Button-2 pushed');
}

// option-3
const option3 = document.getElementById('seehow');
option3.addEventListener('click', function()
{
    const handler = document.getElementById('handler-status3');
    handler.innerText = "make a flow in life";  
    console.log("Button-3 pushed");
})

