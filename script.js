const reports = JSON.parse(localStorage.getItem("reports") || "[]").map(r => ({...r, type: r.type.trim().replace(/^found/i, "Found")}));
const form = document.querySelector("form");
const list = document.getElementById("list");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = form.querySelectorAll('input[type="text"]');
    reports.push({
      type: document.querySelector("h1").textContent,
      name: text[0].value,
      description: form.querySelector("textarea").value,
      date: form.querySelector('input[type="date"]').value,
      location: text[1].value,
      category: form.querySelector("select").value,
      status: "Open"
    });
    localStorage.setItem("reports", JSON.stringify(reports));
    alert("Report saved!");
    form.reset();
  });
}

if (list) {
  reports.forEach(function (r) {
    const p = document.createElement("p");
    p.textContent = r.type + " | " + r.name + " | " + r.description + " | " +
      r.category + " | " + r.location + " | " + r.date + " | " + r.status;
    list.appendChild(p);
  });
}
if (document.getElementById("lost")) {
  document.getElementById("lost").textContent =
    reports.filter(r => r.type === "Lost Item").length;
  document.getElementById("found").textContent =
    reports.filter(r => r.type === "Found Item").length;
}const latest = document.getElementById("latest");
if (latest && reports.length) {
  latest.textContent = "";
  reports.slice(-3).reverse().forEach(r => {
    const p = document.createElement("p");
    p.textContent = r.type + ": " + r.name + " (" + r.location + ")";
    latest.appendChild(p);
  });
}
const search = document.getElementById("search");
const filter = document.getElementById("filter");

function showMatches() {
  const word = search.value.toLowerCase();
  list.querySelectorAll("p").forEach(p => {
    const text = p.textContent;
    const ok = text.toLowerCase().includes(word) &&
      text.startsWith(filter.value);
    p.style.display = ok ? "" : "none";
  });
}

if (search) {
  search.addEventListener("input", showMatches);
  filter.addEventListener("change", showMatches);
}
if (list) {
  list.querySelectorAll("p").forEach((p, i) => {
    if (reports[i].status === "Returned") return;
    const b = document.createElement("button");
    b.textContent = "Mark as Returned";
    b.onclick = () => {
      if (!confirm("Ownership verify kar li?")) return;
      reports[i].status = "Returned";
      localStorage.setItem("reports", JSON.stringify(reports));
      location.reload();
    };
    p.appendChild(b);
  });
}