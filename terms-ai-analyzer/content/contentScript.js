import { detectLegalText } from "./domScanner.js";
import { extractTermsText } from "../utils/textExtractor.js";

(async function () {

const found = detectLegalText();

if(!found) return;

const text = extractTermsText();

chrome.runtime.sendMessage({
type:"TERMS_DETECTED",
text:text
});

})();