const bodySection = document.getElementById("bodySection");
const guide = document.getElementById("guide");

function toggleBody(method) {
  bodySection.style.display = method === "POST" ? "block" : "none";
}

function updateGuide(steps) {
  guide.innerHTML = "";
  steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    guide.appendChild(li);
  });
}

function colorStatus(el, status) {
  el.className = "";
  if (status >= 200 && status < 300) el.classList.add("success");
  else if (status >= 400 && status < 500) el.classList.add("warning");
  else if (status >= 500) el.classList.add("error");
}
