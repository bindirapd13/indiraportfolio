const text = ["Software Engineer", "Web Developer"];
let i = 0, j = 0;
let currentText = "", isDeleting = false;

function type() {
  currentText = text[i];

  document.getElementById("typing").innerHTML =
    currentText.substring(0, j);

  if (!isDeleting) j++;
  else j--;

  if (j === currentText.length) {
    isDeleting = true;
    setTimeout(type, 1000);
    return;
  }

  if (j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();

AOS.init({ duration: 1000, once: true });