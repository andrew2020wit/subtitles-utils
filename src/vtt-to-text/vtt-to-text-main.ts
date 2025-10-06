import fs from "node:fs";
import {vttToText} from "./vtt-to-text.js";

const fileFolder = './files';
const fileExtension = '.vtt';

function main(): void {
    const files = fs.readdirSync(fileFolder);

    const filteredFiles = files
        .filter(name => name.slice(-1 * fileExtension.length) === fileExtension);

    if (!filteredFiles?.length) {
        throw (new Error(`No filteredFiles found.`));
    }

    filteredFiles.forEach(fileName => convertVttFileToTextFile(fileName));
}

function convertVttFileToTextFile(inputFileName: string): void {
    const inputFileContent = fs.readFileSync(fileFolder + '/' + inputFileName, 'utf8');

    if (!inputFileContent?.trim()) {
        throw new Error('wrong text file content: ' + inputFileName);
    }


    const fileNameWithoutExtension = inputFileName.slice(0, -1 * fileExtension.length);

    console.log('vtt-to-text: ', inputFileName);

    fs.writeFileSync(fileFolder + '/' + fileNameWithoutExtension + '.txt', vttToText(inputFileContent), 'utf8');
}

main();