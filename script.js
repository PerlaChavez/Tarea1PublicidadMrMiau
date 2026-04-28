// ============================================================
// MR. MIAU PROMO - Generador de Imágenes Promocionales
// ============================================================

const CAT_IMAGES = {
  naranja: [
    "assets/cat_naranja_1.jpg",
    "assets/cat_naranja_2.jpg",
    "assets/cat_naranja_3.jpg",
  ],
  blanco: [
    "assets/cat_blanco_1.jpg",
    "assets/cat_blanco_2.jpg",
    "assets/cat_blanco_3.jpg",
  ],
  gris: [
    "assets/cat_gris_1.jpg",
  ],
  negro: [
    "assets/cat_black_1.jpg",
    "assets/cat_black_2.jpg",
  ],
  tricolor: [
    "assets/cat_tricolor_1.jpg",
    "assets/cat_tricolor_2.jpg",
  ],
  atigrado: [
    "assets/cat_atigrado_1.jpg",
    "assets/cat_atigrado_2.jpg",
    "assets/cat_atigrado_3.jpg",
  ],
};

const monthsData = [
  {
    id: 0,
    name: "Enero",
    festival: "Nuevo Año",
    description: "Comienza el año con tu gatito más limpio.",
    defaultSlogan: "¡Año nuevo, gato nuevo!",
    colors: { bg: "#4CAF50", accent: "#81C784" },
  },
  {
    id: 1,
    name: "Febrero",
    festival: "Día del Amor",
    description: "Demuestra tu amor con la arenita más ecológica.",
    defaultSlogan: "¡Te amo gatito!",
    colors: { bg: "#F48FB1", accent: "#F69CB4" },
  },
  {
    id: 2,
    name: "Marzo",
    festival: "Primavera",
    description: "Primavera: temporada de flores y gatos limpios.",
    defaultSlogan: "¡Primavera gatuna!",
    colors: { bg: "#66BB6A", accent: "#81C784" },
  },
  {
    id: 3,
    name: "Abril",
    festival: "Abril",
    description: "Abril trae consigo diversión para tu gatito.",
    defaultSlogan: "¡Abril es para gatos felices!",
    colors: { bg: "#4CAF50", accent: "#81C784" },
  },
  {
    id: 4,
    name: "Mayo",
    festival: "Día de Madres",
    description: "¡No dejes plantada a mamá! Dale arenita Mr. Miau!",
    defaultSlogan: "¡No dejes plantada a mamá! ¡Dale arenita Mr. Miau!",
    colors: { bg: "#FF69B4", accent: "#F48FB1" },
  },
  {
    id: 5,
    name: "Junio",
    festival: "Día del Padre",
    description: "El rey del hogar merece su trono limpio.",
    defaultSlogan: "El rey del hogar merece su trono limpio.",
    colors: { bg: "#1E88E5", accent: "#42A5F5" },
  },
  {
    id: 6,
    name: "Julio",
    festival: "Verano",
    description: "Julio es calor, playas y gatos refrescados.",
    defaultSlogan: "¡Verano gatuno!",
    colors: { bg: "#FFB300", accent: "#FFC107" },
  },
  {
    id: 7,
    name: "Agosto",
    festival: "Agosto",
    description: "Verano continúa con tu felino más limpio.",
    defaultSlogan: "¡Agosto es para gatos de verano!",
    colors: { bg: "#FF9800", accent: "#FFB74D" },
  },
  {
    id: 8,
    name: "Septiembre",
    festival: "Mes Patrio",
    description: "¡Gatito patriota! Conquistando corazones.",
    defaultSlogan: "¡Gatito patriota! Conquistando corazones!",
    colors: { bg: "#E53935", accent: "#EF5350" },
  },
  {
    id: 9,
    name: "Octubre",
    festival: "Día de Muertos",
    description: "Aunque los gatos tengan 9 vidas, merecen la mejor arenita.",
    defaultSlogan: "¡Gato de Día de Muertos!",
    colors: { bg: "#FDD835", accent: "#FFF176" },
  },
  {
    id: 10,
    name: "Noviembre",
    festival: "Black Friday",
    description: "¡Ofertas especiales para tu gatito!",
    defaultSlogan: "¡Ofertas especiales para tu gatito!",
    colors: { bg: "#424242", accent: "#616161" },
  },
  {
    id: 11,
    name: "Diciembre",
    festival: "Navidad",
    description: "Navidad: época de gatos, amor y arenita compostable.",
    defaultSlogan: "¡Navidad gatuna!",
    colors: { bg: "#C41C3B", accent: "#E53935" },
  },
];

const StorageManager = {
  FAVORITES_KEY: "mrMiauFavorites",
  CURRENT_MONTH_KEY: "mrMiauCurrentMonth",

  saveFavorite(slogan, tipoGato, ambiente) {
    const favorites = this.getFavorites();
    const newFavorite = { id: Date.now(), slogan, tipoGato, ambiente };
    if (
      !favorites.some(
        (fav) =>
          fav.slogan === slogan &&
          fav.tipoGato === tipoGato &&
          fav.ambiente === ambiente
      )
    ) {
      favorites.push(newFavorite);
      localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
      return true;
    }
    return false;
  },

  getFavorites() {
    const data = localStorage.getItem(this.FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  },

  deleteFavorite(id) {
    const favorites = this.getFavorites().filter((fav) => fav.id !== id);
    localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
  },

  setCurrentMonth(monthId) {
    localStorage.setItem(this.CURRENT_MONTH_KEY, monthId.toString());
  },

  getCurrentMonth() {
    const data = localStorage.getItem(this.CURRENT_MONTH_KEY);
    return data ? parseInt(data, 10) : 0;
  },
};

class PromoImageGenerator {
  constructor(width = 1080, height = 1350) {
    this.width = width;
    this.height = height;
    this.lastCatX = 0;
    this.lastCatY = 0;
    this.lastCatSize = 0;
  }

  async generateImage(monthData, slogan, tipoGato, ambiente) {
    const canvas = document.createElement("canvas");
    canvas.width = this.width;
    canvas.height = this.height;
    const ctx = canvas.getContext("2d");

    // Fondo temático según mes
    this.drawThemedBackground(ctx, monthData.id);

    // Decoraciones de fondo (banderas de fondo, etc)
    this.drawBackgroundDecorations(ctx, monthData.id, ambiente);

    // Confeti y elementos flotantes
    this.drawConfetti(ctx, monthData.id);

    try {
      await this.drawCatImage(ctx, tipoGato);
      // Dibujar accesorios sobre el gato
      this.drawCatAccessories(ctx, ambiente, monthData.id);
    } catch (error) {
      console.error("Error cargando imagen del gato:", error);
      ctx.fillStyle = "#EEEEEE";
      ctx.fillRect(this.width * 0.15, this.height * 0.2, this.width * 0.7, this.height * 0.5);
    }

    // Slogan en tarjeta prominente
    this.drawSloganCard(ctx, slogan);

    // Footer con mensaje
    this.drawFooter(ctx);

    return canvas;
  }

  drawThemedBackground(ctx, monthId) {
    const backgrounds = {
      0: { colors: ["#1a472a", "#2a6b3f", "#3d8f54"] },
      1: { colors: ["#c2185b", "#e91e63", "#f48fb1"] },
      2: { colors: ["#7cb342", "#9ccc65", "#c5e1a5"] },
      3: { colors: ["#4caf50", "#81c784", "#a5d6a7"] },
      4: { colors: ["#ff6b9d", "#ec407a", "#f48fb1"] },
      5: { colors: ["#1976d2", "#42a5f5", "#64b5f6"] },
      6: { colors: ["#ff7043", "#ff8a65", "#ffab91"] },
      7: { colors: ["#ff8a65", "#ffa726", "#ffb74d"] },
      8: { colors: ["#1a3a5c", "#2a5a8c", "#3a7aac"] }, // Azul USA
      9: { colors: ["#ffd54f", "#ffca28", "#fbc02d"] },
      10: { colors: ["#424242", "#616161", "#757575"] },
      11: { colors: ["#c41c3b", "#2e7d32", "#ffd700"] },
    };
    
    const bg = backgrounds[monthId] || backgrounds[0];
    const gradient = ctx.createLinearGradient(0, 0, this.width, this.height);
    gradient.addColorStop(0, bg.colors[0]);
    gradient.addColorStop(0.5, bg.colors[1]);
    gradient.addColorStop(1, bg.colors[2]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fillRect(0, 0, this.width, this.height);
  }

  drawBackgroundDecorations(ctx, monthId, ambiente) {
    const env = (ambiente || "").toLowerCase();
    if (env.includes("bandera") || env.includes("usa") || env.includes("estados unidos") || env.includes("america") || env.includes("méxico") || env.includes("mexico")) {
      this.drawFlagBackground(ctx, env);
    }
    if (monthId === 8) { // Septiembre
      this.drawFireworks(ctx);
    } else if (monthId === 11) { // Navidad
      this.drawChristmasBackground(ctx);
    } else if (monthId === 4) { // Mayo
      this.drawFlowerBackground(ctx);
    }
  }

  drawFlagBackground(ctx, env) {
    if (/usa|estados unidos|america|americano/.test(env)) {
      this.drawUSAFlagBackground(ctx);
    } else if (/m[eé]xico|mx/.test(env)) {
      this.drawMexicoFlagBackground(ctx);
    }
  }

  drawUSAFlagBackground(ctx) {
    ctx.globalAlpha = 0.25;
    
    // Stripes
    const stripeHeight = this.height / 13;
    const colors = ["#B22234", "#FFFFFF"];
    for (let i = 0; i < 13; i++) {
      ctx.fillStyle = colors[i % 2];
      ctx.fillRect(0, i * stripeHeight, this.width, stripeHeight);
    }
    
    // Stars area
    ctx.fillStyle = "#3C3B6B";
    ctx.fillRect(0, 0, this.width * 0.4, stripeHeight * 7);
    
    // Draw stars
    ctx.fillStyle = "#FFFFFF";
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 9; col++) {
        const x = (col + 1) * (this.width * 0.4 / 10);
        const y = (row + 1) * (stripeHeight * 7 / 7);
        this.drawStar(ctx, x, y, 12, 10);
      }
    }
    
    ctx.globalAlpha = 1;
  }

  drawMexicoFlagBackground(ctx) {
    ctx.globalAlpha = 0.2;
    const bandWidth = this.width / 3;
    ctx.fillStyle = "#2D5016";
    ctx.fillRect(0, 0, bandWidth, this.height);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(bandWidth, 0, bandWidth, this.height);
    ctx.fillStyle = "#CE1126";
    ctx.fillRect(bandWidth * 2, 0, bandWidth, this.height);
    ctx.globalAlpha = 1;
  }

  drawStar(ctx, x, y, points, size) {
    let rot = Math.PI / 2 * 3;
    let step = Math.PI / points;
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    for (let i = 0; i < points; i++) {
      ctx.lineTo(x + Math.cos(rot) * size, y + Math.sin(rot) * size);
      rot += step;
      ctx.lineTo(x + Math.cos(rot) * (size / 2), y + Math.sin(rot) * (size / 2));
      rot += step;
    }
    ctx.lineTo(x, y - size);
    ctx.closePath();
    ctx.fill();
  }

  drawFireworks(ctx) {
    ctx.globalAlpha = 0.7;
    const fireworks = [
      { x: this.width * 0.2, y: this.height * 0.15 },
      { x: this.width * 0.8, y: this.height * 0.2 },
      { x: this.width * 0.5, y: this.height * 0.1 },
    ];
    
    fireworks.forEach((fw) => {
      ctx.fillStyle = "#FF6B9D";
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const dist = 40;
        const px = fw.x + Math.cos(angle) * dist;
        const py = fw.y + Math.sin(angle) * dist;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
  }

  drawChristmasBackground(ctx) {
    ctx.globalAlpha = 0.3;
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * this.width;
      const y = Math.random() * this.height;
      ctx.fillStyle = i % 2 === 0 ? "#C41C3B" : "#2E7D32";
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 15 + 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  drawFlowerBackground(ctx) {
    ctx.globalAlpha = 0.2;
    for (let i = 0; i < 8; i++) {
      const x = Math.random() * this.width;
      const y = Math.random() * this.height;
      ctx.fillStyle = "#FFB6C1";
      for (let j = 0; j < 5; j++) {
        const angle = (j / 5) * Math.PI * 2;
        const px = x + Math.cos(angle) * 30;
        const py = y + Math.sin(angle) * 30;
        ctx.beginPath();
        ctx.ellipse(px, py, 15, 25, angle, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  drawConfetti(ctx, monthId) {
    ctx.globalAlpha = 0.75;
    const confettiCount = monthId === 8 ? 40 : 25; // Más confeti en septiembre
    for (let i = 0; i < confettiCount; i++) {
      const x = Math.random() * this.width;
      const y = Math.random() * this.height;
      const size = Math.random() * 8 + 3;
      const colors = ["#FF6B9D", "#FFD700", "#4CAF50", "#42A5F5", "#FF8A65"];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.globalAlpha = Math.random() * 0.6 + 0.3;
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
  }

  drawCatAccessories(ctx, ambiente, monthId) {
    const catX = this.lastCatX || this.width / 2 - this.width * 0.2;
    const catY = this.lastCatY || this.height * 0.18;
    const catSize = this.lastCatSize || this.width * 0.4;
    const hatY = catY + catSize * 0.14;
    const bowtieY = catY + catSize * 0.62;
    const env = (ambiente || "").toLowerCase();

    if (/usa|estados unidos|america|americano/.test(env)) {
      this.drawPatriotHat(ctx, catX + catSize * 0.5, hatY, catSize * 0.28);
      this.drawBowTie(ctx, catX + catSize * 0.5, bowtieY, catSize * 0.16, "#D32F2F");
    } else if (/m[eé]xico|mx/.test(env)) {
      this.drawMexicanHat(ctx, catX + catSize * 0.5, hatY, catSize * 0.3);
      this.drawBowTie(ctx, catX + catSize * 0.5, bowtieY, catSize * 0.16, "#B22234");
    } else if (monthId === 4) { // Mayo - Madre
      this.drawFlowerHat(ctx, catX + catSize * 0.5, hatY, catSize * 0.28);
      this.drawBowTie(ctx, catX + catSize * 0.5, bowtieY, catSize * 0.16, "#FF69B4");
    } else if (monthId === 5) { // Junio - Padre
      this.drawCrownHat(ctx, catX + catSize * 0.5, hatY, catSize * 0.28);
      this.drawBowTie(ctx, catX + catSize * 0.5, bowtieY, catSize * 0.18, "#FFD700");
    } else if (monthId === 11) { // Diciembre - Navidad
      this.drawSantaHat(ctx, catX + catSize * 0.5, hatY, catSize * 0.3);
      this.drawBowTie(ctx, catX + catSize * 0.5, bowtieY, catSize * 0.16, "#C41C3B");
    }
  }

  drawPatriotHat(ctx, x, y, size) {
    const brimHeight = size * 0.18;
    const capHeight = size * 0.35;

    // Ala inferior
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(x, y + brimHeight * 1.3, size * 1.15, brimHeight, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo del sombrero con ligero volumen
    const gradient = ctx.createLinearGradient(x, y - capHeight, x, y + brimHeight);
    gradient.addColorStop(0, "#FFFFFF");
    gradient.addColorStop(1, "#F0F0F0");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.7, y + brimHeight * 1.1);
    ctx.quadraticCurveTo(x - size * 0.5, y - capHeight * 0.3, x, y - capHeight);
    ctx.quadraticCurveTo(x + size * 0.5, y - capHeight * 0.3, x + size * 0.7, y + brimHeight * 1.1);
    ctx.closePath();
    ctx.fill();

    // Banda azul con estrellas
    ctx.fillStyle = "#3C3B6B";
    ctx.beginPath();
    ctx.moveTo(x - size * 0.75, y + brimHeight * 0.8);
    ctx.lineTo(x + size * 0.75, y + brimHeight * 0.8);
    ctx.lineTo(x + size * 0.75, y + brimHeight * 1.1);
    ctx.lineTo(x - size * 0.75, y + brimHeight * 1.1);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    for (let i = 0; i < 4; i++) {
      this.drawStar(ctx, x - size * 0.5 + i * size * 0.33, y + brimHeight * 0.95, 5, 5);
    }

    // Detalles de rayas rojas en la copa
    ctx.fillStyle = "#B22234";
    for (let i = 0; i < 3; i++) {
      const lineY = y + brimHeight * 0.2 + i * brimHeight * 0.25;
      ctx.fillRect(x - size * 0.65, lineY, size * 1.3, brimHeight * 0.1);
    }

    // Sombra suave en brim
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.ellipse(x, y + brimHeight * 1.5, size * 1.05, brimHeight * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  drawMexicanHat(ctx, x, y, size) {
    // Ala ancha
    ctx.fillStyle = "#8B4513";
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.2, size * 1.3, size * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Corona
    ctx.fillStyle = "#A0522D";
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.3);
    ctx.lineTo(x + size * 0.6, y + size * 0.1);
    ctx.lineTo(x + size * 0.3, y + size * 0.3);
    ctx.lineTo(x, y + size * 0.4);
    ctx.lineTo(x - size * 0.3, y + size * 0.3);
    ctx.lineTo(x - size * 0.6, y + size * 0.1);
    ctx.closePath();
    ctx.fill();

    // Decoración
    ctx.strokeStyle = "#FFD700";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.2, size * 1.3, size * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawFlowerHat(ctx, x, y, size) {
    // Pétalos
    ctx.fillStyle = "#FF69B4";
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const px = x + Math.cos(angle) * size;
      const py = y + Math.sin(angle) * size;
      ctx.beginPath();
      ctx.ellipse(px, py, size * 0.6, size * 1.2, angle, 0, Math.PI * 2);
      ctx.fill();
    }

    // Centro amarillo
    ctx.fillStyle = "#FFD700";
    ctx.beginPath();
    ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  drawCrownHat(ctx, x, y, size) {
    ctx.fillStyle = "#FFD700";
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x - size * 0.5, y - size * 1.2);
    ctx.lineTo(x, y - size * 0.8);
    ctx.lineTo(x + size * 0.5, y - size * 1.2);
    ctx.lineTo(x + size, y);
    ctx.quadraticCurveTo(x, y + size * 0.4, x - size, y);
    ctx.fill();

    // Gemas
    ctx.fillStyle = "#FF0000";
    const gems = [
      { x: x - size * 0.5, y: y - size * 0.8 },
      { x: x + size * 0.5, y: y - size * 0.8 },
      { x: x, y: y - size * 1.1 },
    ];
    gems.forEach((gem) => {
      ctx.beginPath();
      ctx.arc(gem.x, gem.y, size * 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  drawSantaHat(ctx, x, y, size) {
    // Parte roja
    ctx.fillStyle = "#C41C3B";
    ctx.beginPath();
    ctx.moveTo(x - size * 0.9, y + size * 0.3);
    ctx.lineTo(x + size * 0.9, y + size * 0.3);
    ctx.lineTo(x + size * 0.5, y - size * 0.9);
    ctx.lineTo(x - size * 0.5, y - size * 0.9);
    ctx.closePath();
    ctx.fill();

    // Pompón blanco
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(x + size * 0.6, y - size * 1.1, size * 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Banda blanca
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x - size * 1, y + size * 0.25, size * 2, size * 0.25);
  }

  drawBowTie(ctx, x, y, size, color = "#FF0000") {
    const wingWidth = size * 1.1;
    const wingHeight = size * 0.55;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - wingWidth, y);
    ctx.bezierCurveTo(x - wingWidth * 0.5, y - wingHeight, x - wingWidth * 0.5, y + wingHeight, x - wingWidth, y);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x + wingWidth, y);
    ctx.bezierCurveTo(x + wingWidth * 0.5, y - wingHeight, x + wingWidth * 0.5, y + wingHeight, x + wingWidth, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#8B0000";
    ctx.beginPath();
    ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  drawSloganCard(ctx, slogan) {
    const cardY = this.height * 0.65;
    const cardHeight = 140;
    
    // Fondo rojo para la tarjeta
    ctx.fillStyle = "rgba(196, 28, 59, 0.95)";
    ctx.fillRect(0, cardY, this.width, cardHeight);
    
    // Borde superior dorado
    ctx.fillStyle = "#FFD700";
    ctx.fillRect(0, cardY, this.width, 4);

    // Texto del slogan
    const fontSize = this.width * 0.052;
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `bold ${fontSize}px Poppins`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.7)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    const words = slogan.split(" ");
    let line = "";
    const lines = [];
    const maxWidth = this.width - 80;
    
    words.forEach((word) => {
      const testLine = `${line}${word} `;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lines.push(line.trim());
        line = `${word} `;
      } else {
        line = testLine;
      }
    });
    lines.push(line.trim());

    const lineHeight = fontSize + 16;
    const startY = cardY + (cardHeight / 2) - (lines.length * lineHeight) / 2;
    lines.forEach((text, index) => {
      ctx.fillText(text, this.width / 2, startY + index * lineHeight);
    });
    
    ctx.shadowColor = "transparent";
  }

  drawCatImage(ctx, tipoGato) {
    return new Promise((resolve, reject) => {
      const catUrls = CAT_IMAGES[tipoGato] || CAT_IMAGES.naranja;
      const randomUrl = catUrls[Math.floor(Math.random() * catUrls.length)];
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const catSize = this.width * 0.4;
        const catX = this.width / 2 - catSize / 2;
        const catY = this.height * 0.18;
        this.lastCatX = catX;
        this.lastCatY = catY;
        this.lastCatSize = catSize;
        ctx.shadowColor = "rgba(0, 0, 0, 0.18)";
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 10;
        this.drawRoundedImage(ctx, img, catX, catY, catSize, catSize, 30);
        ctx.shadowColor = "transparent";
        resolve();
      };
      img.onerror = () => reject(new Error("No se pudo cargar la imagen del gato."));
      img.src = randomUrl;
    });
  }

  drawRoundedImage(ctx, img, x, y, width, height, radius) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.clip();
    
    // Sombra decorativa alrededor
    ctx.restore();
    ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
    ctx.shadowBlur = 25;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;
    
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, x, y, width, height);
    ctx.restore();
  }

  drawDecorations(ctx) {
    const flowers = [
      { x: this.width * 0.12, y: this.height * 0.14 },
      { x: this.width * 0.88, y: this.height * 0.18 },
      { x: this.width * 0.1, y: this.height * 0.78 },
      { x: this.width * 0.9, y: this.height * 0.82 },
    ];
    flowers.forEach((pos) => this.drawFlower(ctx, pos.x, pos.y));
  }

  drawFlower(ctx, x, y) {
    const petalSize = this.width * 0.03;
    ctx.fillStyle = "#F48FB1";
    for (let i = 0; i < 5; i += 1) {
      const angle = (i * Math.PI * 2) / 5;
      const px = x + Math.cos(angle) * petalSize;
      const py = y + Math.sin(angle) * petalSize;
      ctx.beginPath();
      ctx.arc(px, py, petalSize * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#FFD700";
    ctx.beginPath();
    ctx.arc(x, y, petalSize * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  drawFooter(ctx) {
    const footerY = this.height - this.height * 0.16;
    const fontSize = this.width * 0.013;

    // Fondo del footer - verde Mr. Miau
    ctx.fillStyle = "rgba(46, 125, 50, 0.95)";
    ctx.fillRect(0, footerY - 15, this.width, this.height * 0.18);
    
    // Línea decorativa
    ctx.strokeStyle = "#FFD700";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, footerY - 12);
    ctx.lineTo(this.width - 20, footerY - 12);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `${fontSize}px Poppins`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    
    const footerText =
      "Entrega SIN costo extra en todas las estaciones del metro de la CDMX o por solo 50 pesitos lo mandamos a tu casa en cualquier parte de la república. ";
    
    const words = footerText.split(" ");
    let line = "";
    const lines = [];
    const maxWidth = this.width - 80;
    
    words.forEach((word) => {
      const testLine = `${line}${word} `;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lines.push(line.trim());
        line = `${word} `;
      } else {
        line = testLine;
      }
    });
    lines.push(line.trim());

    const lineHeight = fontSize + 5;
    lines.forEach((text, index) => {
      ctx.fillText(text, this.width / 2, footerY + 5 + index * lineHeight);
    });
  }
}

class UIManager {
  constructor() {
    this.currentMonth = StorageManager.getCurrentMonth();
    this.generator = new PromoImageGenerator();
    this.initializeEventListeners();
    this.loadFavoritesIntoSelect();
    this.showMonth(this.currentMonth);
  }

  initializeEventListeners() {
    document.getElementById("inicio").addEventListener("click", (e) => {
      e.preventDefault();
      this.showView("inicio");
    });

    document.getElementById("tuPromo").addEventListener("click", (e) => {
      e.preventDefault();
      this.showView("tuPromo");
    });

    document.querySelectorAll(".month-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const monthId = parseInt(button.dataset.month, 10);
        this.showMonth(monthId);
      });
    });

    document.getElementById("generateImage").addEventListener("click", () => {
      this.generateAndShowPreview();
    });

    document.getElementById("saveFavorite").addEventListener("click", () => {
      this.saveFavoritePhrase();
    });

    document.getElementById("frasesGuardadas").addEventListener("change", (event) => {
      this.loadSavedPhrase(event.target.value);
    });

    document.getElementById("deleteFavorite").addEventListener("click", () => {
      this.deleteFavoritePhrase();
    });

    document.getElementById("downloadInitial").addEventListener("click", () => {
      this.downloadCanvasImage(document.getElementById("promoCanvas"), monthsData[this.currentMonth]);
    });

    document.getElementById("downloadPreview").addEventListener("click", () => {
      const selectedMonth = parseInt(document.getElementById("selectMonth").value, 10);
      this.downloadCanvasImage(document.getElementById("promoCanvasPreview"), monthsData[selectedMonth]);
    });
  }

  showView(view) {
    document.querySelectorAll(".view-section").forEach((section) => {
      section.classList.remove("active");
    });
    document.getElementById(`${view}-section`).classList.add("active");
    document.querySelectorAll(".nav-link").forEach((link) => link.classList.remove("active"));
    document.getElementById(view).classList.add("active");
  }

  async showMonth(monthId) {
    this.currentMonth = monthId;
    StorageManager.setCurrentMonth(monthId);
    const month = monthsData[monthId];
    document.querySelectorAll(".month-btn").forEach((button) => button.classList.remove("active"));
    document.querySelector(`[data-month="${monthId}"]`).classList.add("active");
    document.getElementById("monthTitle").textContent = `${month.name} - ${month.festival}`;
    document.getElementById("monthDescription").textContent = month.description;

    const canvas = document.getElementById("promoCanvas");
    if (!canvas) return;
    this.showToast("Generando imagen del mes...", "info");
    const generatedCanvas = await this.generator.generateImage(month, month.defaultSlogan, "naranja", "Bandera de Estados Unidos");
    canvas.highResCanvas = generatedCanvas;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(generatedCanvas, 0, 0, canvas.width, canvas.height);
    this.showToast("Imagen lista", "success");
  }

  async generateAndShowPreview() {
    const slogan = document.getElementById("slogan").value.trim();
    const tipoGato = document.getElementById("tipoGato").value;
    const ambiente = document.getElementById("ambiente").value.trim();
    const monthId = parseInt(document.getElementById("selectMonth").value, 10);
    if (!slogan || !ambiente) {
      this.showToast("Por favor completa todos los campos", "error");
      return;
    }

    this.showToast("Generando tu promo...", "info");
    const month = monthsData[monthId];
    const generatedCanvas = await this.generator.generateImage(month, slogan, tipoGato, ambiente);
    const preview = document.getElementById("promoCanvasPreview");
    const ctx = preview.getContext("2d");
    ctx.clearRect(0, 0, preview.width, preview.height);
    ctx.drawImage(generatedCanvas, 0, 0, preview.width, preview.height);
    preview.highResCanvas = generatedCanvas;
    document.getElementById("downloadPreview").style.display = "block";
    this.showToast("¡Promo generada!", "success");
  }

  saveFavoritePhrase() {
    const slogan = document.getElementById("slogan").value.trim();
    const tipoGato = document.getElementById("tipoGato").value;
    const ambiente = document.getElementById("ambiente").value.trim();
    if (!slogan || !ambiente) {
      this.showToast("Por favor completa slogan y ambiente", "error");
      return;
    }
    if (StorageManager.saveFavorite(slogan, tipoGato, ambiente)) {
      this.loadFavoritesIntoSelect();
      this.showToast("Frase guardada", "success");
    } else {
      this.showToast("La frase ya está guardada", "warning");
    }
  }

  loadFavoritesIntoSelect() {
    const select = document.getElementById("frasesGuardadas");
    const favorites = StorageManager.getFavorites();
    const builtIn = ["", "Para el guerito de la casa", "El rey del hogar", "Gatito patriota"];
    select.innerHTML = "";
    builtIn.forEach((text, index) => {
      const option = document.createElement("option");
      option.value = index === 0 ? "" : text;
      option.textContent = index === 0 ? "-- Sin guardar --" : text;
      select.appendChild(option);
    });
    favorites.forEach((fav) => {
      const option = document.createElement("option");
      option.value = JSON.stringify(fav);
      option.textContent = fav.slogan;
      select.appendChild(option);
    });
  }

  loadSavedPhrase(value) {
    if (!value) return;
    if (value.startsWith("{")) {
      try {
        const fav = JSON.parse(value);
        document.getElementById("slogan").value = fav.slogan;
        document.getElementById("tipoGato").value = fav.tipoGato;
        document.getElementById("ambiente").value = fav.ambiente;
      } catch (error) {
        console.error(error);
      }
    } else {
      document.getElementById("slogan").value = value;
    }
  }

  deleteFavoritePhrase() {
    const select = document.getElementById("frasesGuardadas");
    const value = select.value;
    if (!value || !value.startsWith("{")) {
      this.showToast("Selecciona una frase guardada para eliminar", "warning");
      return;
    }
    const fav = JSON.parse(value);
    StorageManager.deleteFavorite(fav.id);
    this.loadFavoritesIntoSelect();
    select.value = "";
    this.showToast("Frase eliminada", "success");
  }

  downloadCanvasImage(canvas, monthData) {
    const targetCanvas = canvas.highResCanvas || canvas;
    targetCanvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `MrMiau_${monthData.name}_${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      this.showToast("Descarga lista", "success");
    }, "image/jpeg", 0.8);
  }

  showToast(message, type = "info") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.style.backgroundColor =
      type === "success"
        ? "#4CAF50"
        : type === "error"
          ? "#f44336"
          : type === "warning"
            ? "#FF9800"
            : "#2196F3";
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new UIManager();
});
