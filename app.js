const MODEL_PATH = "./model/"; // model klasöründeki model.json & metadata.json

let model;
let webcamStream = null;
let lastSymbolForChat = null; // Kameradan son gönderilen sembol

const videoEl = document.getElementById("cameraView");
const uploadImgEl = document.getElementById("uploadedImage");
const statusEl = document.getElementById("modelStatus");
const predictionEl = document.getElementById("predictionText");

const startBtn = document.getElementById("startCamera");
const stopBtn = document.getElementById("stopCamera");
const uploadInput = document.getElementById("imageUpload");

const THRESHOLD = 0.8;
const CHAT_THRESHOLD = 0.8;  // sohbet için minimum güven
const COOLDOWN_MS = 2000;
let lastRecognized = { name: null, time: 0 };

// --------- MODEL YÜKLEME ---------
async function loadModel() {
  try {
    statusEl.textContent = "Model yükleniyor...";
    const modelURL = MODEL_PATH + "model.json";
    const metadataURL = MODEL_PATH + "metadata.json";
    model = await tmImage.load(modelURL, metadataURL);
    statusEl.textContent = "✅ Model yüklendi — hazır.";
  } catch (err) {
    console.error("Model yükleme hatası:", err);
    statusEl.textContent =
      "Model yüklenemedi. model/ içeriğini kontrol edin.";
  }
}

// --------- KAMERA BAŞLAT ---------
startBtn.addEventListener("click", async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Tarayıcınız kamera erişimini desteklemiyor.");
    return;
  }
  try {
    videoEl.setAttribute("playsinline", "");
    videoEl.setAttribute("autoplay", "");
    videoEl.setAttribute("muted", "");

    webcamStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" } },
      audio: false,
    });

    videoEl.srcObject = webcamStream;
    uploadImgEl.style.display = "none";
    statusEl.textContent = "Kamera aktif — semboller taranıyor...";

    await videoEl.play();
    requestAnimationFrame(loopPredict);
  } catch (err) {
    console.error("Kamera başlatılamadı:", err);
    statusEl.textContent =
      "Kamera erişimi reddedildi veya bulunamadı.";
  }
});

// --------- KAMERA DURDUR ---------
stopBtn.addEventListener("click", () => {
  if (webcamStream) {
    webcamStream.getTracks().forEach((track) => track.stop());
    webcamStream = null;
  }
  videoEl.srcObject = null;
  statusEl.textContent = "Kamera kapatıldı.";
  lastSymbolForChat = null; // ✅ yeni kamera açılışında sembolü tekrar anlatabilsin
});

// --------- GÖRSEL YÜKLE ---------
uploadInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (!model) {
    alert("Model henüz yüklenmedi.");
    return;
  }

  const url = URL.createObjectURL(file);
  uploadImgEl.src = url;
  uploadImgEl.style.display = "block";
  statusEl.textContent = "Görsel analiz ediliyor...";

  const img = new Image();
  img.src = url;
  img.onload = async () => {
    try {
      const predictions = await model.predict(img);
      handlePredictions(predictions, false);
    } catch (err) {
      console.error("Görsel tahmin hatası:", err);
    } finally {
      URL.revokeObjectURL(url);
    }
  };
});

// --------- TAHMİN DÖNGÜSÜ (KAMERA) ---------
async function loopPredict() {
  if (!model || !videoEl || videoEl.readyState < 2) {
    requestAnimationFrame(loopPredict);
    return;
  }

  if (!webcamStream) return; // Kamera kapatılmışsa dur

  try {
    const predictions = await model.predict(videoEl);
    handlePredictions(predictions, true);
  } catch (err) {
    console.error("Kamera tahmin hatası:", err);
  }

  requestAnimationFrame(loopPredict);
}

// --------- TAHMİN SONUÇLARINI YORUMLAMA ---------
function handlePredictions(predictions, fromCamera) {
  if (!predictions || !predictions.length) return;

  // En yüksek olasılıklı sınıfı seç
  let best = predictions[0];
  for (let i = 1; i < predictions.length; i++) {
    if (predictions[i].probability > best.probability) {
      best = predictions[i];
    }
  }

  const conf = best.probability;
  const pct = (conf * 100).toFixed(1);

  // Küçük alt metin
  predictionEl.textContent = best.className + " — %" + pct;

  // Genel durum metni
  if (conf >= THRESHOLD) {
    statusEl.textContent =
      "Bulunan sembol: " +
      best.className +
      " (Güven: %" +
      pct +
      ")";
  } else {
    statusEl.textContent =
      "Algılama zayıf — daha net bir açı veya yeni bir görsel deneyin.";
  }

  // CHATBOT EŞİĞİ (%80 üstünde çalışır)
  if (conf >= CHAT_THRESHOLD) {
    if (
      window.Chatbot &&
      typeof window.Chatbot.onRecognize === "function"
    ) {
      window.Chatbot.onRecognize(best.className, conf);
    }
  }
}


// Sayfa yüklenince modeli başlat
window.addEventListener("DOMContentLoaded", loadModel);
