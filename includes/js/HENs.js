var GOLDHEN_VERSIONS = {
    'GHv2.4b18.14': 'goldhen_v2.4b18.14.bin',
    'GHv2.4b18.13': 'goldhen_v2.4b18.13.bin',
    'GHv2.4b18.12': 'goldhen_v2.4b18.12.bin',
    'GHv2.4b18.10': 'goldhen_v2.4b18.10.bin',
    'GHv2.4b18.9':  'goldhen_v2.4b18.9.bin',
    'GHv2.4b18.8':  'goldhen_v2.4b18.8.bin',
};

var GOLDHEN_DEFAULT = 'GHv2.4b18.14'; // Latest
var HEN_BASE_PATH   = './includes/payloads/HEN/';
var DEFAULT_HEN     = "GoldHEN";

function GoldHEN() {
    var version = storage.getString('GHVer', GOLDHEN_DEFAULT);
    var filename = GOLDHEN_VERSIONS[version] || GOLDHEN_VERSIONS[GOLDHEN_DEFAULT];
    storage.session.set('payload_path', HEN_BASE_PATH + filename);
}

function chooseHEN() {
    // AMINE PS4 is intentionally locked to GoldHEN only.
    user.currentJbFlavor = 'GoldHEN';
    storage.set('jailbreakFlavor', 'GoldHEN');
    GoldHEN();
}

function setGoldHENVer(value) {
    // Run centralized check
    if (!isGoldHENVersionAllowed(value)) {
        alert(window.lang.unsupportedFirmware + user.ps4Fw);
        value = GOLDHEN_DEFAULT;
        // reset to latest version if firmware doesn't support older GoldHEN versions
        var goldHenRadio = document.querySelector('input[name="goldhen"][value="' + GOLDHEN_DEFAULT + '"]');
        if (goldHenRadio) goldHenRadio.checked = true;
    }
    if (!GOLDHEN_VERSIONS[value]) {
        value = GOLDHEN_DEFAULT;
    }
    storage.set('GHVer', value);
}

function loadGoldHENVer() {
    var goldHenVer = storage.getString('GHVer', GOLDHEN_DEFAULT);
    // Fall back to default if stored value is no longer valid
    if (!GOLDHEN_VERSIONS[goldHenVer]) goldHenVer = GOLDHEN_DEFAULT;
    var goldHenRadio = document.querySelector('input[name="goldhen"][value="' + goldHenVer + '"]');
    if (goldHenRadio) goldHenRadio.checked = true;
}

function isGoldHENVersionAllowed(version) {
    var fw = getPs4FwVersion();

    if (fw >= 14.02) {
        return version === GOLDHEN_DEFAULT || version === 'GHv2.4b18.13';
    }

    // Firmware > 13.00: Only default and v18.12 are allowed
    if (fw > 13.00) {
        return version === GOLDHEN_DEFAULT || version === 'GHv2.4b18.12' || version === 'GHv2.4b18.13';
    }

    // Default fallback for supported lower firmwares
    return true;
}

function saveJbFlavor(name, value) {
    storage.set('jailbreakFlavor', value);
    // Sync the other radio button
    var otherName = (name === 'hen') ? 'hen2' : 'hen';
    var otherHenRadio = document.querySelector('input[name="' + otherName + '"][value="' + value + '"]');
    if (otherHenRadio) otherHenRadio.checked = true;
    user.currentJbFlavor = value;
    chooseHEN();
}

function loadJbFlavor() {
    var flavor = user.currentJbFlavor || DEFAULT_HEN;
    var henRadio  = document.querySelector('input[name="hen"][value="' + flavor + '"]');
    var hen2Radio = document.querySelector('input[name="hen2"][value="' + flavor + '"]');
    if (henRadio)  henRadio.checked  = true;
    if (hen2Radio) hen2Radio.checked = true;
}

// GoldHEN-only edition: never fall back to another HEN payload.
function updateHenFlavorVisibility(fwVersion) {
    var fwNum = parseFloat(fwVersion);
    var allowed = !isNaN(fwNum) && fwNum >= 5.05 && fwNum <= 14.02;
    var goldInitial = document.getElementById('goldhen-label-initial');
    var goldExploit = document.getElementById('goldhen-label-exploit');
    var goldSelector = document.getElementById('chooseGoldHEN');
    if (goldInitial) toggleVisibility(goldInitial.id, allowed);
    if (goldExploit) toggleVisibility(goldExploit.id, allowed);
    if (goldSelector) toggleVisibility(goldSelector.id, allowed);
    user.currentJbFlavor = 'GoldHEN';
    storage.set('jailbreakFlavor', 'GoldHEN');
}
