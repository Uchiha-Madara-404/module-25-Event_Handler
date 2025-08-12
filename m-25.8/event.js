console.log("Event module loaded m-25.8");

// Functionality - 01
// const items = document.getElementsByClassName("item");
// for(const itemnumber of items )
// {
//     // console.log(itemnumber);
//     itemnumber.addEventListener("click",function()
// {
//     console.log("item-clicked");
// });
// }
// document.getElementById('list_container').addEventListener('click',function(event)
// {
//      event.target.parentNode.removeChild(event.target);
// });

// Functionality - 02
document.getElementById('list_container').addEventListener('click', function(event){
    event.target.parentNode.removeChild(event.target);
});
document.getElementById('newItem').addEventListener('click', function(event)
{
    document.getElementById('itemBtn').addEventListener('click',function()
{
    const newli = document.createElement('li');
    newli.innerText = event.target.value;
    newli.classList.add('item');
    list_container.appendChild(newli);
    document.getElementById('newItem').value="";
    
});
},{ once: true });


