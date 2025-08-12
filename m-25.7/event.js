console.log("Event module loaded m-25.7");
document.getElementById("li2").addEventListener('click',function()
{
    event.stopImmediatePropagation();
    console.log("li2 is clicked");
});
document.getElementById("Li-items").addEventListener("click",function()
{
    // event.stopPropagation();
    console.log("ul is clicked");
});
document.getElementById("main").addEventListener("click",function()
{
    console.log("main is clicked");
});