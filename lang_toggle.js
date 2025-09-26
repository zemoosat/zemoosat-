document.getElementById("langToggle").addEventListener("click", () => {
  if(document.documentElement.lang === "ar"){
    window.location.href = "index-en.html";
  } else {
    window.location.href = "index.html";
  }
});