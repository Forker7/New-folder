var form = document.getElementById("form");
var input = document.getElementById("input");
var item = document.getElementById("item");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  createitem(input.value);
});

function createitem(inputitem) {
  var items = `<li>${inputitem}
    <button onclick="deleteelement(this)">Delete</button> </li>`;

  item.insertAdjacentHTML("beforeend", items);
  input.value = "";
  input.focus();
}

function deleteelement(elementtodelete) {
  elementtodelete.parentElement.remove();
}
