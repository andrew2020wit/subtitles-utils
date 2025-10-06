const timestampMarker = '-->';
const startTimeLength = 8;
const timestampIntervalSec = 15;

interface SubtitleItem {
    text: string;
    startTime: string;
}

export function vttToText(vtt: string): string {
    const vttObjArr: SubtitleItem[] = vttToOjbArr(vtt);

    return makeText(vttObjArr);
}

export function vttToOjbArr(vttText: string): SubtitleItem[] {
    const result: SubtitleItem[] = [];

    const vttArr = vttText.trim()
        .split('\n')
        .map(line => line.trim())

    const firstTimestampLine = vttArr
        .findIndex(line => line.includes(timestampMarker));

    const trimmedVttArr = vttArr
        .slice(firstTimestampLine)
        .filter(line => !!line);

    trimmedVttArr.forEach(line => {})


    let currentTimestamp = '';
    let currentText = '';
    let lastText = '';

    trimmedVttArr.forEach(line => {
        if (line.includes(timestampMarker)) {
            if (currentTimestamp) {
                pushVttObjItem({
                    text: currentText,
                    startTime: currentTimestamp
                });
            }
            currentTimestamp = line.split(timestampMarker)[0].trim().slice(0, startTimeLength);
            currentText = '';
        } else {
            const cleanLine = clearLine(line);
            if (lastText !== cleanLine) {
                currentText += (!!currentText ? ' ' : '') + cleanLine;
            }
            lastText = cleanLine;
        }
    })

    if (currentTimestamp) {
        pushVttObjItem({
            text: currentText,
            startTime: currentTimestamp
        });
    }

    function pushVttObjItem(item: SubtitleItem): void {
        if (!!item.text.trim()) {
            result.push(item);
            lastText = item.text;
        }
    }

    return result;
}

function clearLine(line: string): string {
    let result = line.replaceAll('<c>', '').replaceAll('</c>', '');

    result = result.replace(/<\d\d:\d\d:\d\d\.\d\d\d>/g, '');

    return result;
}

function makeText(arr: SubtitleItem[]): string {
    let result = '';
    let lastTimestamp = 0;

    arr.forEach(item => {
        const times = item.startTime.split(':').map(x => +x);
        const timestamp = times[0] * 60 * 60 + times[1]  * 60 + times[2]; // hours / minutes / seconds

        if (timestamp > lastTimestamp + timestampIntervalSec) {
            lastTimestamp = timestamp;
            result += '\n\n' + '[' + item.startTime + '] ' + '\n';
        }

        result += item.text + ' ';
    })

    return result;
}