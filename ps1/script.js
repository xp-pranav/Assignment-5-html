const buttons = document.querySelectorAll(".buy-btn");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    const card = this.closest(".card");
    const productName = card.querySelector(".title").textContent;
    alert("You clicked Buy Now for: " + productName);
  });
}
