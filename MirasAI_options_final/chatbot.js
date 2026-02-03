// Chatbot module — sadece seçenekli, sessiz soru-cevap
const Chatbot = (function () {
 const messagesEl = document.getElementById("chatMessages");
const optionsEl = document.getElementById("chatOptions");
const clearBtn = document.getElementById("clearChatBtn");

let currentSymbol = null;          // Son taranan sembol
let lastSymbolAnnounced = null;    // Chatte en son anlatılan sembol

  // Mesaj yazdır (kullanıcı / bot)
  function pushMessage(text, who = "bot") {
    const div = document.createElement("div");
    div.className = "message " + (who === "user" ? "user" : "bot");
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = text;
    div.appendChild(bubble);
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  // ------------------- SOHBET TEMİZLE -------------------
  function clearChat() {
  messagesEl.innerHTML = "";
  optionsEl.innerHTML = "";
  currentSymbol = null;
  lastSymbolAnnounced = null;  // ✅ Aynı sembolü tekrar anlatabilsin

  pushMessage(
    "Sohbet temizlendi. Yeni bir sembol tarayabilir veya görsel yükleyebilirsiniz.",
    "bot"
  );
}

  if (clearBtn) {
    clearBtn.addEventListener("click", clearChat);
  }

  // ---------- SEÇENEK BUTONLARI ----------
  function renderOptions(symbol) {
    optionsEl.innerHTML = "";
    if (!symbol) return;

    const options = [
      { key: "anlam", label: "Anlamı" },
      { key: "koken", label: "Kökeni" },
      { key: "eser", label: "Hangi eserlerde var?" },
      { key: "kullanim", label: "Kullanım amacı" },
      { key: "ozet", label: "Kısa özet" },
    ];

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.textContent = opt.label;
      btn.dataset.type = opt.key;
      btn.addEventListener("click", () => handleOptionClick(opt.key));
      optionsEl.appendChild(btn);
    });
  }

  function handleOptionClick(type) {
    if (!currentSymbol) {
      pushMessage(
        "Önce kameradan ya da görsel yükleyerek bir sembol tarayın."
      );
      return;
    }

    const info = symbolData[currentSymbol];
    if (!info) {
      pushMessage("Bu sembol veri tabanında kayıtlı değil.");
      return;
    }

    let questionText = "";
    let answerText = "";

    switch (type) {
      case "anlam":
        questionText = currentSymbol + " anlamı nedir?";
        answerText =
          "<b>" + currentSymbol + " — Anlam:</b> " + info.anlam;
        break;

      case "koken":
        questionText = currentSymbol + " kökeni nedir?";
        answerText =
          "<b>" + currentSymbol + " — Köken:</b> " + info.koken;
        break;

      case "eser":
        questionText =
          currentSymbol + " hangi eserlerde / nerelerde görülür?";
        answerText =
          "<b>" +
          currentSymbol +
          " — Anadolu örnekleri:</b> " +
          info.anadolu;
        break;

      case "kullanim":
        questionText =
          currentSymbol + " hangi amaçla kullanılmıştır?";
        answerText =
          "<b>" + currentSymbol + " — Kullanımı:</b> " + info.kullanim;
        break;

      case "ozet":
      default:
        questionText =
          currentSymbol + " hakkında kısa bir özet verir misin?";
        answerText =
          "<b>" +
          currentSymbol +
          " — Özet:</b> " +
          info.anlam +
          "<br>" +
          "<i>Köken:</i> " +
          info.koken +
          "<br>" +
          "<i>Örnek:</i> " +
          info.anadolu;
        break;
    }

    // Kullanıcı sormuş gibi göster ve cevabı yaz
    pushMessage(questionText, "user");
    pushMessage(answerText, "bot");
  }

  // ---------- MODEL TANIMA ENTEGRASYONU ----------
  // app.js burayı çağırıyor: Chatbot.onRecognize(...)
  function onRecognize(symbolName, confidence) {
  // ✅ Aynı sembol için ikinci kez mesaj yazma
  if (symbolName === lastSymbolAnnounced) {
    return;
  }

  lastSymbolAnnounced = symbolName;
  currentSymbol = symbolName;

  const pct = (confidence * 100).toFixed(1);

  pushMessage(
    "<b>Taranan sembol:</b> " + symbolName + " — Güven: %" + pct
  );

  pushMessage(
    symbolName +
      " hakkında ne bilmek istiyorsunuz? Aşağıdaki seçeneklerden birini seçebilirsiniz."
  );

  renderOptions(symbolName);
}

  // dışarı aç
  window.Chatbot = { pushMessage, onRecognize };
  return window.Chatbot;
})();
