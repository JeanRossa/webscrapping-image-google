import { exec } from 'child_process'

const images = [
    'coca-cola',
    'pepsi',
    'sprite',
    'fanta',
    'mountain-dew',
    'dr-pepper',
    '7-up',
    'root-beer',
    'ginger-ale',
    'sierra-mist',
    'sunny-d',
]


for (let i = 0; i < images.length; i++) {
    exec('node get_image.js ' + images[i] + ' imagens/' + images[i] + '_' + i + '.png');
}