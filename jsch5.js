var video  = document.getElementById("video");
var audio  = document.getElementById("audio");
var gambar = document.getElementById("gambar");

video.addEventListener("click", function video() {
  alert("This is Leon S. Kennedy — Official Mission Trailer");
});

audio.addEventListener("click", function audio() {
  alert("This is Leon S. Kennedy — Encrypted Field Audio Transmission");
});

gambar.addEventListener("click", function gambar() {
  alert("This is Leon S. Kennedy — Classified Personnel Image");
});

// Hero button scroll to trailer
var btnTrailer = document.getElementById("btn-trailer");
if (btnTrailer) {
  btnTrailer.addEventListener("click", function () {
    document.querySelector("#video-section").scrollIntoView({ behavior: "smooth" });
  });
}

// Staggered fade-in on load
window.addEventListener("load", function () {
  var els = document.querySelectorAll(".media-list li, .pstat");
  els.forEach(function (el, i) {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    setTimeout(function () {
      el.style.transition = "opacity .6s ease, transform .6s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 100 + i * 140);
  });
});