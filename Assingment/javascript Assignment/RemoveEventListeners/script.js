
let showBtn = document.getElementById("showBtn");
let stopBtn = document.getElementById("stopBtn");
let message = document.getElementById("message");



function showNotification() {
    message.innerHTML = "You have received a new notification!";
}
showBtn.addEventListener("click", showNotification);

stopBtn.addEventListener("click", function() {

    
    showBtn.removeEventListener("click", showNotification);

    
    message.innerHTML = "Notifications have been stopped!";

});

// second Assinment


let showBtn2 = document.getElementById("showBtn2");
let disableBtn2 = document.getElementById("disableBtn");
let message2 = document.getElementById("message2");



function showCourseMessage() {
    message.innerHTML = "Welcome to the RICR course portal!";
}



showBtn.addEventListener("click", showCourseMessage);



disableBtn.addEventListener("click", function() {

    showBtn.removeEventListener("click", showCourseMessage);

    message.innerHTML = "Course message has been disabled!";

});

