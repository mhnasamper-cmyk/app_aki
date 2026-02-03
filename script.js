const btnA = document.getElementById("btnA");
const btnB = document.getElementById("btnB");
const overlay = document.getElementById("overlay");

btnA.onclick = () => {
  overlay.style.display = "flex";
};

btnB.onmouseover = () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);

  btnB.style.left = x + "px";
  btnB.style.top = y + "px";
};
