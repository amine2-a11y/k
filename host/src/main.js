const logger = {
  verbose: true,

  init() {
    this.console = document.getElementById('console');
    this.liveLog = document.getElementById('liveLog');
    if (this.liveLog) this.liveLog.textContent = 'Starting WebKit...';
  },
  info(msg) {
    this.log('[+]', msg);
  },
  error(msg) {
    this.log('[-]', msg);
  },
  debug(msg) {
    if (this.verbose) this.log('[*]', msg);
  },
  log(prefix, msg) {
    // Always replace the previous message. Never append or create log history.
    const message = String(msg).replace(/\s+/g, ' ').trim();
    const line = `${prefix} ${message}`;
    try { if (window.__fbStageFromLog) window.__fbStageFromLog(message); } catch (e) {}
    if (this.liveLog) {
      this.liveLog.textContent = line;
      this.liveLog.title = line;
    }
  },
};

window.onerror = function (message, source, line, column, error) {
  let msg = message;

  if (error && error.stack) {
    msg += `\n${error.stack}`;
  } else {
    msg += `\n@${source}:${line}:${column}`;
  }

  logger.error(msg);
  return true;
};

window.onunhandledrejection = function (event) {
  const err = event.reason;

  let msg = err && err.message ? err.message : String(err);

  if (err && err.stack) {
    msg += `\n${err.stack}`;
  }

  logger.error(msg);
};

function load_script(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => {
      reject(new Error(`Failed to load script: ${src}`));
    };
    document.head.appendChild(script);
  });
}

async function load_file(src) {
  const res = await fetch(src);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${src}`);
  }

  const buf = await res.arrayBuffer();
  return new Uint8Array(buf);
}

async function main() {
  try { if (window.__fbStage) window.__fbStage(1, 'تحميل ملفات المشروع المحلية'); } catch (e) {}
  await load_script('src/misc.js');

  version.init();

  if (version.console !== 4) {
    throw new Error(`PS4 only host. Detected PlayStation ${version.console}`);
  }

  // Firmware 9.00 is routed to the standalone PSFree Modular + Lapse chain.
  // Other firmware versions retain the original AMINE exploit path unchanged.
  if (version.major === 9 && version.minor === 0) {
    try { if (window.__fbStage) window.__fbStage(2, 'تشغيل PSFree Modular لنظام 9.00'); } catch (e) {}
    await load_script('src/psfree-lapse/amine-bridge.js');
    // Wait for the modular chain to finish; do not mark success when only its loader has started.
    await window.__amineModularPromise;
    return;
  }

  await load_script('src/ps4/impl.js');
  await load_script('src/userland.js');
  try { if (window.__fbStage) window.__fbStage(2, 'بدء مرحلة Userland'); } catch (e) {}
  await userland_main();

  await load_script('src/kernel.js');
  try { if (window.__fbStage) window.__fbStage(3, 'بدء مرحلة Kernel Exploit'); } catch (e) {}
  await kernel_main();
  try { if (window.__fbStage) window.__fbStage(4, 'انتظار نتيجة تحميل GoldHEN'); } catch (e) {}
}

logger.init();

function __wobRun() {
  try { if (typeof window.__fbStartElapsed === 'function') window.__fbStartElapsed(); } catch (e) {}
  return main()
    .then(function () {
      try { if (typeof window.__fbOnDone === 'function') window.__fbOnDone(); } catch (e) {}
    })
    .catch(function (err) {
      logger.error(err && err.message ? err.message : String(err));
      try { if (typeof window.__fbOnSoftFail === 'function') window.__fbOnSoftFail(); } catch (e) {}
    });
}

if (window.__wobAutoStart === false) {
  window.__wobStart = __wobRun;
} else {
  __wobRun();
}

