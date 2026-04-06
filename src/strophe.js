/*global global*/

import './bosh';
import './websocket';
import './worker-websocket';
import * as strophe from './core';
import * as shims from './shims';
import { arrayBufToBase64, stringToArrayBuf } from './utils.js';

global.$build = strophe.default.$build;
global.$iq = strophe.default.$iq;
global.$msg = strophe.default.$msg;
global.$pres = strophe.default.$pres;
global.Strophe = strophe.default.Strophe;
global.Strophe.shims = shims;

export { Strophe, $build, $iq, $msg, $pres } from './core';

// used by strophejs-plugin-caps
export const b64_sha1 = async (s) => {
    const hashBuffer = await crypto.subtle.digest('SHA-1', stringToArrayBuf(s));
    return arrayBufToBase64(hashBuffer);
};
