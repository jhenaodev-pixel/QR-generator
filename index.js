/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';
import { type } from 'os';

inquirer
    .prompt([
        {
            type: 'input',
            name: 'url',
            message: 'Enter a URL to generate a QR code:',
        },
    ])
    .then((answers) => {
        const url = answers.url;
        const qrCode = qr.image(url, { type: 'png' });
        qrCode.pipe(fs.createWriteStream('qr-code.png'));
        fs.writeFile('url.txt', url, (err) => {
            if (err) throw err;
            console.log('URL saved to url.txt');
        });
    })
    .catch((error) => {
        console.error(error);
    });
