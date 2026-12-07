/* AMINE PS4 bridge: PSFree Modular + Lapse, selected only on FW 9.00. */
(function () {
  if (typeof version === 'undefined' || version.console !== 4 || version.major !== 9 || version.minor !== 0) {
    throw new Error('PSFree Modular bridge is only for PS4 firmware 9.00');
  }
  // The modular Lapse stage expects these host callbacks from its original host.
  window.log = function (message) {
    try { logger.info(String(message)); } catch (e) {}
  };
  var resolveRun, rejectRun;
  window.__amineModularPromise = new Promise(function (resolve, reject) {
    resolveRun = resolve; rejectRun = reject;
  });
  window.jailbreakSuccess = function () {
    resolveRun(true);
  };
  window.isPayloadElf = function (path) { return /\\.elf$/i.test(String(path || '')); };
  window.getPayloadName = function (path) {
    var name = String(path || '').split('/').pop();
    return name.replace(/\\.(bin|elf)$/i, '');
  };
  window.probeElfLoader = async function () { return false; };
  window.Loadpayloadlocal = function () {
    throw new Error('ELF forwarding is not used by the AMINE GoldHEN BIN flow');
  };
  // Lapse's own loader will inject this local GoldHEN binary after kernel success.
  sessionStorage.setItem('payload_path', 'src/ps4/payload.bin');
  sessionStorage.removeItem('binloader');
  logger.info('PSFree Modular 9.00 selected');
  window.addEventListener('error', function (event) {
    var error = event && event.error ? event.error : new Error('PSFree Modular runtime error');
    rejectRun(error);
  });
  window.addEventListener('unhandledrejection', function (event) {
    rejectRun(event && event.reason ? event.reason : new Error('PSFree Modular rejected'));
  });
  import('./psfree-lapse/alert.mjs').catch(function (error) {
    logger.error('PSFree Modular failed: ' + (error && error.message ? error.message : error));
    rejectRun(error);
  });
})();
