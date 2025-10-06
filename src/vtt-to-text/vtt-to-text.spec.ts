import {describe, test} from "node:test";
import {vttToOjbArr, vttToText} from "./vtt-to-text.js";
import {vttTestText1} from "./vtt-to-text.spec-data.js";
import {strict} from "node:assert";

describe("vtt-to-text", () => {
    test('text to SubtitleItem[]', () => {
        const result = vttToOjbArr(vttTestText1);

        strict.equal(result[2]?.startTime, '00:00:04');
        strict.equal(result[2]?.text, 'in this video then we have to say with');
    });

    test('makeText', () => {
        const result = vttToText(vttTestText1);

        const text = 'file which means that angular kind of tries to recommend to write a testing Suite per file that we have service component Etc modern testing where which we know from the industry and which also has';
        const includesText = result.includes(text);
        strict.equal(includesText, true);

        const text2 = '[00:01:21]';
        const includesText2 = result.includes(text2);
        strict.equal(includesText2, true);
    });
});