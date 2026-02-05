const MODEL_PATH = "./model/"; 
let model;
let analysisInterval; 

// 1. MODELİ YÜKLE
async function loadModel() {
    const statusEl = document.getElementById("modelStatus");
    try {
        if (statusEl) statusEl.textContent = "Yapay Zeka Hazırlanıyor...";
        if (window.tf) await tf.ready();
        model = await tmImage.load(MODEL_PATH + "model.json", MODEL_PATH + "metadata.json");
        if (statusEl) statusEl.textContent = "✅ Miras AI Hazır.";
    } catch (err) {
        if (statusEl) statusEl.textContent = "Yükleme Hatası!";
    }
}

// 2. ANALİZ MOTORU (Gelişmiş Filtreleme)
async function runAnalysis(source) {
    if (!model) return;
    try {
        const predictions = await model.predict(source);
        
        // Tahminleri yüksekten düşüğe sırala
        predictions.sort((a, b) => b.probability - a.probability);
        
        let best = predictions[0]; // En yüksek ihtimal
        let secondBest = predictions[1]; // İkinci en yüksek ihtimal

        const statusEl = document.getElementById("modelStatus");
        const predictionEl = document.getElementById("predictionText");

        if (statusEl) {
            const pct = (best.probability * 100).toFixed(0);
            
            // --- GELİŞMİŞ FİLTRE: Boşluğu Ejderha Sanmasını Engellemek İçin ---
            // Şart 1: En yüksek ihtimal %95'ten büyük olmalı (Eşiği çok yukarı çektik)
            // Şart 2: En iyi tahmin, ikinci tahminden en az %40 daha önde olmalı (Belirgin fark)
            
            if (best.probability > 0.95 && (best.probability - secondBest.probability) > 0.40) {
                statusEl.textContent = `Sembol: ${best.className} (%${pct})`;
                if (predictionEl) predictionEl.textContent = best.className;
                
                if (window.Chatbot) window.Chatbot.onRecognize(best.className, best.probability);

            } else if (best.probability > 0.70) {
                // Şüpheli bölge: Oran yüksek ama sistem tam emin değil veya diğer sembollerle karıştırıyor
                statusEl.textContent = `Netleştiriliyor... (%${pct})`;
                if (predictionEl) predictionEl.textContent = "Odaklanın...";
            } else {
                // Boşluk veya el durumu: Hiçbir sembolü onaylama
                statusEl.textContent = "Sembol Aranıyor...";
                if (predictionEl) predictionEl.textContent = "---";
            }
        }
    } catch (e) { console.log("Analiz hatası"); }
}

// 3. GÖRSEL YÜKLEME
document.getElementById("imageUpload").addEventListener("change", (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (f) => {
        const img = new Image();
        img.src = f.target.result;
        document.getElementById("uploadedImage").src = img.src;
        document.getElementById("uploadedImage").style.display = "block";
        document.getElementById("cameraView").style.display = "none";
        img.onload = () => runAnalysis(img);
    };
    reader.readAsDataURL(file);
});

// 4. KAMERA BAŞLAT
document.getElementById("startCamera").addEventListener("click", async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        const video = document.getElementById("cameraView");
        video.srcObject = stream;
        video.style.display = "block";
        document.getElementById("uploadedImage").style.display = "none";
        await video.play();
        
        if (analysisInterval) clearInterval(analysisInterval);
        analysisInterval = setInterval(() => {
            if (!video.paused) runAnalysis(video);
        }, 200); 
    } catch (err) { alert("Kamera açılmadı"); }
});

// 5. KAMERAYI KAPAT
document.getElementById("stopCamera").addEventListener("click", () => {
    const video = document.getElementById("cameraView");
    if (video && video.srcObject) {
        video.srcObject.getTracks().forEach(track => track.stop());
        if (analysisInterval) clearInterval(analysisInterval); 
    }
});

window.addEventListener("DOMContentLoaded", loadModel);