// Login → Dashboard
function goToDashboard(event) {
  event.preventDefault();
  window.location.href = "dashboard.html";
}

// Save skin type → Result page
function saveSkin() {
  let skin = document.getElementById("skinType").value;
  localStorage.setItem("skin", skin);
  window.location.href = "result.html";
}

// Show result
function showResult() {
  let skinType = localStorage.getItem("skin");

  let routine = {
    oily: "Cleanser → Toner → Oil-free Moisturizer → Sunscreen",
    dry: "Hydrating Cleanser → Serum → Heavy Moisturizer → Sunscreen",
    normal: "Cleanser → Moisturizer → Sunscreen",
  };

  if (skinType && routine[skinType]) {
    document.getElementById("result").innerHTML = routine[skinType];
  } else {
    document.getElementById("result").innerHTML =
      "Please select skin type first!";
  }
}

// Capture image → Result page
function capture() {
  let canvas = document.getElementById("canvas");
  let video = document.getElementById("video");

  canvas.getContext("2d").drawImage(video, 0, 0);

  // Temporary AI logic
  localStorage.setItem("skin", "oily");

  window.location.href = "result.html";
}
