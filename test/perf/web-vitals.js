import { browser } from 'k6/browser';

// Google's "good" Core Web Vitals thresholds, judged at the 75th percentile of 5 runs like Search does.
// INP needs a user interaction, so it isn't measured on a plain page load.
export const options = {
  scenarios: {
    vitals: {
      executor: 'shared-iterations',
      vus: 1,
      iterations: 5,
      options: { browser: { type: 'chromium' } },
    },
  },
  thresholds: {
    browser_web_vital_lcp: ['p(75)<2500'],
    browser_web_vital_cls: ['p(75)<0.1'],
    browser_web_vital_fcp: ['p(75)<1800'],
    browser_web_vital_ttfb: ['p(75)<800'],
  },
};

export default async function () {
  const page = await browser.newPage();
  try {
    // Roughly a mid-range phone on 4G, so the numbers aren't just localhost speed.
    await page.throttleCPU({ rate: 4 });
    await page.throttleNetwork({
      download: (1.6 * 1024 * 1024) / 8,
      upload: (750 * 1024) / 8,
      latency: 150,
    });
    await page.goto(__ENV.BASE_URL || 'http://localhost:4173/', { waitUntil: 'networkidle' });
  } finally {
    await page.close();
  }
}
