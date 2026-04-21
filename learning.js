function goHome() {
    window.location.href = "index.html";
}
function goBack() {
    window.history.back();
}
window.onload = function() {
    let msg = document.getElementById("startMessage");

    // show
    msg.classList.add("show");

    // hide after 2 sec
    setTimeout(() => {
        msg.classList.remove("show");
    }, 2000);
};
function program() {
    window.location.href = "array.html";
}