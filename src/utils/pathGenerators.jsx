export const generateChaoticPath = (clientPos, serverPos) => {
  const points = [];
  const steps = 100;
  
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let x = clientPos.x + (serverPos.x - clientPos.x) * t;
    let y = clientPos.y + (serverPos.y - clientPos.y) * t;

    if (t > 0.05 && t < 0.95) {
      const chaosIntensity = Math.sin(t * Math.PI) * 35; // slightly toned down for screensize compression
      y += (Math.random() - 0.5) * chaosIntensity + Math.sin(t * 30) * (chaosIntensity * 0.3);
      x += (Math.random() - 0.5) * 10;
    }
    points.push({ x, y });
  }
  return points;
};

export const generateChaoticHeartPath = (clientPos, serverPos, centerPos) => {
  const points = [];
  const steps = 120;
  
  // Calculate a proportional heart scale matching the dynamic screen dimensions
  const totalDistance = serverPos.x - clientPos.x;
  const dynamicScale = Math.max(3, Math.min(7, totalDistance / 80));

  const heartBottom = { x: centerPos.x, y: centerPos.y + (dynamicScale * 16) };
  
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    let x = serverPos.x + (heartBottom.x - serverPos.x) * t;
    let y = serverPos.y + (heartBottom.y - serverPos.y) * t;
    if (t > 0.1 && t < 0.9) {
      y += (Math.random() - 0.5) * 15 + Math.sin(t * 10) * 8;
    }
    points.push({ x, y });
  }

  const heartPoints = [];
  for (let i = 0; i <= steps; i++) {
    const angle = Math.PI / 2 + (i / steps) * Math.PI * 2; 
    
    let hx = 16 * Math.pow(Math.sin(angle), 3);
    let hy = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
    
    hx *= dynamicScale;
    hy *= dynamicScale;

    let finalX = centerPos.x + hx;
    let finalY = centerPos.y + hy + (dynamicScale * 2);

    const chaos = (Math.random() - 0.5) * 6 + Math.sin(i * 0.5) * 3;
    finalX += chaos;
    finalY += chaos;

    heartPoints.push({ x: finalX, y: finalY });
  }
  points.push(...heartPoints);

  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    let x = heartBottom.x + (clientPos.x - heartBottom.x) * t;
    let y = heartBottom.y + (clientPos.y - heartBottom.y) * t;
    if (t > 0.1 && t < 0.9) {
      y += (Math.random() - 0.5) * 15 + Math.sin(t * 10) * 8;
    }
    points.push({ x, y });
  }

  return points;
};