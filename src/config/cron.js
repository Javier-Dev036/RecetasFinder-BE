import cron from 'cron';
import http from 'http';

const job = new cron.CronJob('*/14 * * * *', function () {
    http.get(process.env.API_URL, (res) => {
        if (res.statusCode === 200) console.log('GET request successful');
        else console.log('GET request failed with status code:', res.statusCode);
    }).on('error', (e) => console.error('Error while sending request:', e))
});

export default job;