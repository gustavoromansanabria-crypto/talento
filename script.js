const chat = document.getElementById("chat");
const input = document.getElementById("userInput");

// Base de conocimiento comercial
let salesKB = JSON.parse(localStorage.getItem("salesKB")) || {
  sofa: {
    answer: "Tenemos sofás modernos, clásicos y reclinables. ¿Buscas 2 o 3 plazas?",
    score: 1
  },
  mesa: {
    answer: "Contamos con mesas de comedor, centro y escritorio en madera y vidrio.",
    score: 1
  },
  silla: {
    answer: "Tenemos sillas ergonómicas, de comedor y decorativas.",
    score: 1
  },
  precio: {
    answer: "Nuestros precios varían según el modelo y material. ¿Tienes un presupuesto estimado?",
    score: 1
  },
  envio: {
    answer: "Realizamos envíos a todo el país con entrega entre 3 y 7 días hábiles.",
    score: 1
  },
  garantia: {
    answer: "Todos nuestros muebles incluyen garantía de 12 meses.",
    score: 1
  },
  material: {
    answer: "Trabajamos con madera maciza, MDF, metal y tapizados premium.",
    score: 1
  }
};

let userPreferences = JSON.parse(localStorage.getItem("preferences")) || {};

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  const response = generateSalesResponse(text.toLowerCase());
  addMessage(response, "bot");

  saveData();
}

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = `message ${type}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

/**
 * IA de ventas: keywords + preferencias + refuerzo
 */
function generateSalesResponse(question) {
  let bestMatch = null;
  let highestScore = 0;

  for (const key in salesKB) {
    if (question.includes(key)) {
      salesKB[key].score++;
      highestScore = salesKB[key].score;
      bestMatch = salesKB[key].answer;
      savePreference(key);
    }
  }

  if (!bestMatch) {
    learnNewInterest(question);
    return "Perfecto 😊 Cuéntame qué tipo de mueble necesitas y para qué espacio.";
  }

  return personalizeResponse(bestMatch);
}

function savePreference(keyword) {
  userPreferences[keyword] = (userPreferences[keyword] || 0) + 1;
}

function personalizeResponse(text) {
  if (userPreferences.sofa > 1) {
    return text + " Veo que te interesan los sofás, puedo recomendarte uno según tu espacio 🛋️";
  }
  if (userPreferences.mesa > 1) {
    return text + " También tenemos mesas ideales para hogares modernos 🍽️";
  }
  return text;
}

function learnNewInterest(question) {
  const keyword = question.split(" ")[0];
  if (!salesKB[keyword]) {
    salesKB[keyword] = {
      answer: `Estoy tomando nota de tu interés en ${keyword}.`,
      score: 1
    };
  }
}

function saveData() {
  localStorage.setItem("salesKB", JSON.stringify(salesKB));
  localStorage.setItem("preferences", JSON.stringify(userPreferences));
}
