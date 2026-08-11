let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    btn.classList.toggle("active");

    if (btn.innerText === "Bos meni") {
        btn.innerText = "Bosildi!";
    } else {
        btn.innerText = "Bos meni";
    }
});