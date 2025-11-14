function londonFunction() {
  document.getElementById("tab1-content").classList.remove("tab-content");
  document.getElementById("tab2-content").classList.add("tab-content");
  document.getElementById("tab3-content").classList.add("tab-content");
}

function parisFunction() {
  document.getElementById("tab2-content").classList.remove("tab-content");
  document.getElementById("tab1-content").classList.add("tab-content");
  document.getElementById("tab3-content").classList.add("tab-content");
}

function tokyoFunction() {
  document.getElementById("tab3-content").classList.remove("tab-content");
  document.getElementById("tab1-content").classList.add("tab-content");
  document.getElementById("tab2-content").classList.add("tab-content");
}

