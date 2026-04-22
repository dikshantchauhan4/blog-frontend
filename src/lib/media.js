export const defaultCoverColors = ['#2563eb', '#0f766e', '#7c3aed', '#c2410c', '#be123c', '#475569'];

export function getRandomCoverColor() {
  return defaultCoverColors[Math.floor(Math.random() * defaultCoverColors.length)];
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
