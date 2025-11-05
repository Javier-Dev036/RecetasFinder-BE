import cron from 'cron';
import http from 'http';

const job = new cron.CronJob('*/14 * * * *', function () {
    http.get(process.env.API_URL, (res) => {
        if (res.statusCode === 200) console.log('Solicitud GET exitosa');
        else console.log('La solicitud GET falló con el código de estado:', res.statusCode);
    }).on('error', (e) => console.error('Error al enviar la solicitud:', e))
});

export default job;