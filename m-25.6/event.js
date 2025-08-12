console.log("Event module loaded M-25.6");

// 1
// document.getElementById("inputText").addEventListener("focus", function(){
//     console.log("Input field triggered");
// });
// document.getElementById("inputText").addEventListener("blur", function(){
//     console.log("Input blur triggered");
// });
// document.getElementById("submit").addEventListener("mousedown", function(){
//     console.log("Submit button triggered");
// });

// 2
document.getElementById("inputText").addEventListener("keyup", function(event){
    console.log(event.target.value);
});