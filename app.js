// ===== Showroom data + dynamic grid =====
const MODELS = [
  { src: "models/koenigsegg.glb", name: "Koenigsegg", tag: "Automóvil" },
  { src: "models/skyward-robot.glb", name: "Skyward Robot", tag: "Personaje" },
  { src: "models/chatbot-helper.glb", name: "ChatBot Helper", tag: "Personaje" },
  { src: "models/example.glb", name: "Example", tag: "Demo" },
];

function buildCard({ src, name, tag }) {
  const card = document.createElement("article");
  card.className = "model-card";
  card.innerHTML = `
    <model-viewer
      src="${src}"
      alt="Modelo 3D: ${name}"
      camera-controls
      auto-rotate
      auto-rotate-delay="1200"
      rotation-per-second="14deg"
      shadow-intensity="0.9"
      exposure="1.0"
      environment-image="neutral"
      camera-orbit="35deg 78deg 105%"
      interaction-prompt="none"
      loading="lazy"
      reveal="interaction">
      <div class="viewer-loader" slot="progress-bar"></div>
    </model-viewer>
    <div class="card-body">
      <h3>${name}</h3>
      <span>${tag}</span>
    </div>`;
  return card;
}

const grid = document.getElementById("model-grid");
if (grid) {
  MODELS.forEach((m) => grid.appendChild(buildCard(m)));
}
