console.log('Event module loaded m-25.6/github_delete.js');

// delete button functionality 1
document.getElementById("btn").addEventListener("click", function(){
    const delete_Input = document.getElementById("di")

    if(delete_Input.value === "delete")
    {
        document.getElementById("deleteh1").style.display= 'none';
    }
    else
    {
        alert ("please type delete");
    }
    console.log ("delete done");

});

// Delete button functionality 2 

document.getElementById("deleteLove").addEventListener("keyup",function(event)
{
    const text = event.target.value;
    if(text === "Love")
    {
        document.getElementById("loveBtn").removeAttribute("disabled");
        document.getElementById("loveBtn").addEventListener("click",function()
    {
        const delt_life = document.getElementById("deleteLife");
        delt_life.innerText = "Love is gone";
    })
    
    }
    else{
        document.getElementById("loveBtn").setAttribute("disabled",true)
    }
    
})

// Delete button functionality 3 

document.getElementById("begood").addEventListener('keyup',function(event)
{
    const be_good = event.target.value;
    const be_goodbtn = document.getElementById("begoodbtn")
    if(be_good==="BeGood")
    {
        be_goodbtn.removeAttribute("disabled");
        be_goodbtn.addEventListener("click",function()
    {
        const deletebad = document.getElementById("delete-bad");
        deletebad.innerText = "Deleted Rahat, just you work hard 4 months and pray to the almighty "
        console.log("deleted");
    });
    }
    else
    {
        be_goodbtn.setAttribute("disabled");
    }
    
});

