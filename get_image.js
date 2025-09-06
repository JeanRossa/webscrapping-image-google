import puppeteer from 'puppeteer'
import * as cheerio from 'cheerio';
import * as fs from 'fs'

const searchFor = process.argv[2]
const saveAs = process.argv[3]

const url = "https://www.google.com/search?q=" + searchFor + "&gl=us&tbm=isch&sourceid=chrome&ie=UTF-8";

var browser = await puppeteer.launch({headless: false , args: ['--disabled-setuid-sandbox', '--no-sandbox']});

const [page] = await browser.pages();

// Variar os agentes de usuário para evitar bloqueios
const userAgents = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.5060.114 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
    "Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0",
]

await page.setExtraHTTPHeaders({
    "User-Agent": userAgents[Math.floor(Math.random() * userAgents.length)]
})

await page.goto(url,{ waitUntil: "domcontentloaded" });

// Espera a página carregar completamente
const response = await page.content()
const $ = cheerio.load(response)

// Fecha o navegador
await browser.close();

// Seleciona a imagem desejada
const image = $('div [data-q="' + searchFor.replaceAll('+', ' ') + '"] img')

const base64Image = image[0].attribs.src.split(';base64,').pop();
const buffer = Buffer.from(base64Image, 'base64');

// Salva a imagem no disco
fs.writeFile(saveAs, buffer, (err) => {
    if (err) {
        console.error('Deu pau');
    } else {
        console.log('Imagem salva');
    }
});