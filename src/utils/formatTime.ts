export const secondsToHms = (d: number) => {
  d = Number(d);
  const h = Math.floor(d / 3600);
  const m = Math.floor(d % 3600 / 60);
  const s = Math.floor(d % 60);

  const hDisplay = h > 0 ? h + ':' : '';
  const mDisplay = m > 0 ? (m < 10 && h>0 ? '0'+m : m) + ':' : '0:';
  const sDisplay = s > 0 ? (s < 10 ? '0'+s : s) : '00';
  return hDisplay + mDisplay + sDisplay;
};
