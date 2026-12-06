// DEV.140 · Week 8 · Lecture 16 · START. Type every line with the class.
const input = document.querySelector("#new-item");
const addButton = document.querySelector("#add");
const list = document.querySelector("#list");

addButton.addEventListener("click", function () {
  const text = input.value.trim();
  if (text === "") {
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.type = "button";
  deleteButton.classList.add("delete");
  deleteButton.setAttribute("aria-label", "Delete " + text);
  deleteButton.addEventListener("click", function () {
    li.remove();
  });
  li.appendChild(deleteButton);
  // ...then snap it onto the page.
  list.appendChild(li);
  input.value = "";
  input.focus();
});
