// ---------- LOGIN ----------
function login() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  if (user === "" || pass === "") return alert("Enter both username & password!");
  document.getElementById("login-page").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
}

function logout() {
  document.getElementById("app").classList.add("hidden");
  document.getElementById("login-page").classList.remove("hidden");
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

// ---------- TRANSLATION ----------
async function translateText() {
  const text = document.getElementById("text").value.trim();
  const from = document.getElementById("langFrom").value;
  const to = document.getElementById("langTo").value;
  if (text === "") return alert("Please enter text.");

  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`
    );
    const data = await res.json();
    document.getElementById("translated").innerText = data.responseData.translatedText;
  } catch {
    alert("Translation failed. Try again later.");
  }
}

// ---------- SPEECH SYNTHESIS ----------
function speakText() {
  const text = document.getElementById("translated").innerText.trim();
  if (!text) return alert("Translate something first!");
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = document.getElementById("langTo").value;
  speechSynthesis.speak(utterance);
}
