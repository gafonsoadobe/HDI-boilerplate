/**
 * Adobe Brand Concierge web agent (AEP Web SDK "alloy" + concierge client).
 * Loads alloy, configures it for the HDI datastream, then mounts the agent in the block.
 * The styling configuration exported from Brand Concierge lives in styleConfigurations.js
 * (sets window.styleConfiguration). The block takes no authored content.
 */
const ALLOY_SRC = 'https://cdn1.adoberesources.net/alloy/2.35.1/alloy.min.js';
const CONCIERGE_SRC = 'https://experience.adobe.net/solutions/experience-platform-brand-concierge-web-agent/static-assets/main.js';
const STYLE_SRC = `${window.hlx?.codeBasePath || ''}/blocks/brand-concierge/styleConfigurations.js`;

const ALLOY_CONFIG = {
  defaultConsent: 'in',
  edgeDomain: 'edge.adobedc.net',
  edgeBasePath: 'ee',
  datastreamId: 'd912f678-13c3-4c8f-a8d8-a08b26be6e54',
  orgId: '0E061E2D61F93F260A495FD6@AdobeOrg',
  debugEnabled: true,
  idMigrationEnabled: false,
  thirdPartyCookiesEnabled: false,
  prehidingStyle: '.personalization-container { opacity: 0 !important }',
  conversation: {
    region: 'va7',
  },
};

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`head > script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
}

/** Alloy command queue stub, so calls made before alloy.min.js loads are kept. */
function stubAlloy() {
  const n = window;
  ['alloy'].forEach((o) => {
    if (n[o]) return;
    // eslint-disable-next-line no-underscore-dangle
    (n.__alloyNS = n.__alloyNS || []).push(o);
    n[o] = function queue(...args) {
      return new Promise((resolve, reject) => { n[o].q.push([resolve, reject, args]); });
    };
    n[o].q = [];
  });
}

let alloyReady;
function initAlloy() {
  if (!alloyReady) {
    stubAlloy();
    window.alloy('configure', ALLOY_CONFIG);
    window.alloy('sendEvent', {});
    alloyReady = loadScript(ALLOY_SRC);
  }
  return alloyReady;
}

export default async function decorate(block) {
  block.textContent = '';
  const mount = document.createElement('div');
  mount.id = 'brand-concierge-mount';
  block.append(mount);

  try {
    await Promise.all([loadScript(STYLE_SRC), initAlloy()]);
    await loadScript(CONCIERGE_SRC);
    if (!window.styleConfiguration) {
      // eslint-disable-next-line no-console
      console.warn('[brand-concierge] window.styleConfiguration is missing (styleConfigurations.js)');
      return;
    }
    await window.adobe.concierge.bootstrap({
      instanceName: 'alloy',
      stylingConfigurations: window.styleConfiguration,
      selector: '#brand-concierge-mount',
      stickySession: false,
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('[brand-concierge] failed to load', e);
  }
}
