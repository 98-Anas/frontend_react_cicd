// Pass a callback (for example reportWebVitals(console.log)) to measure
// Core Web Vitals. web-vitals 4+ replaced FID with INP.
const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry instanceof Function) {
    import('web-vitals').then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
      onCLS(onPerfEntry);
      onFCP(onPerfEntry);
      onINP(onPerfEntry);
      onLCP(onPerfEntry);
      onTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
