export const trackEvent = (eventName: string, params?: any) => {
  console.log(`[ANALYTICS] Event: ${eventName}`, params);
  // @ts-ignore
  if (window.fbq) {
    // @ts-ignore
    window.fbq('track', eventName, params);
  }
};
