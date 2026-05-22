// Generates an irregular, jagged path from Client to Server
export const generateChaoticPath = (clientPos, serverPos) => {
  const points = [];
  const steps = 100;
  
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let x = clientPos.x + (serverPos.x - clientPos.x) * t;
    let y = clientPos.y + (serverPos.y - clientPos.y) * t;

    // Inject high-speed chaos in the transmission middle
    if (t > 0.05 && t < 0.95) {
      const chaosIntensity = Math.sin(t * Math.PI) * 45; 
      y += (Math.random() - 0.5) * chaosIntensity + Math.sin(t * 30) * (chaosIntensity * 0.4);
      x += (Math.random() - 0.5) * 15;
    }
    points.push({ x, y });
  }
  return points;
};

// Generates a structural heart response path back to the client
export const generateChaoticHeartPath = (clientPos, serverPos, centerPos) => {
  const points = [];
  const steps = 120;
  
  // Phase A: From Server down to the bottom tip of the heart
  const heartBottom = { x: centerPos.x, y: centerPos.y + 120 };
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    let x = serverPos.x + (heartBottom.x - serverPos.x) * t;
    let y = serverPos.y + (heartBottom.y - serverPos.y) * t;
    if (t > 0.1 && t < 0.9) {
      y += (Math.random() - 0.5) * 20 + Math.sin(t * 10) * 10;
    }
    points.push({ x, y });
  }

  // Phase B: Drawing the parametric heart with chaotic noise
  const heartPoints = [];
  for (let i = 0; i <= steps; i++) {
    const angle = Math.PI / 2 + (i / steps) * Math.PI * 2; 
    const scale = 7;
    
    let hx = 16 * Math.pow(Math.sin(angle), 3);
    let hy = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
    
    hx *= scale;
    hy *= scale;

    let finalX = centerPos.x + hx;
    let finalY = centerPos.y + hy + 20;

    const chaos = (Math.random() - 0.5) * 8 + Math.sin(i * 0.5) * 4;
    finalX += chaos;
    finalY += chaos;

    heartPoints.push({ x: finalX, y: finalY });
  }
  points.push(...heartPoints);

  // Phase C: From the bottom tip of the heart back home to the Client
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    let x = heartBottom.x + (clientPos.x - heartBottom.x) * t;
    let y = heartBottom.y + (clientPos.y - heartBottom.y) * t;
    if (t > 0.1 && t < 0.9) {
      y += (Math.random() - 0.5) * 20 + Math.sin(t * 10) * 10;
    }
    points.push({ x, y });
  }

  return points;
};