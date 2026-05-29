function searchProduct() {
  let input = document.getElementById("searchInput").value.toLowerCase();

  let cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    let title = card.querySelector("h3").innerText.toLowerCase();

    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

let buttons = document.querySelectorAll(".product-card button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Product Added to Cart!");
  });
});