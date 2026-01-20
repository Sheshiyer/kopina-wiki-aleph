import getColors from 'get-image-colors';
import path from 'path';

const imagePath = path.join(process.cwd(), 'public/images/dashboard-hero.png');

getColors(imagePath).then(colors => {
    console.log('--- EXTRACTED COLORS ---');
    colors.map(color => console.log(color.hex()));
}).catch(err => {
    console.error(err);
});
