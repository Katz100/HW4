import express from 'express';
import fetch from 'node-fetch';

const app = express();
const android = (await import('android-versions')).default;
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get('/', async (req, res) => {
    let currentPage = "home";
    res.render('index', { currentPage, quote })
})

app.get('/ios-android', async(req, res) => {
    let currentPage = "ios";
    let androidVersion = req.query.androidVersion;
    let androidInfo = null;
    if (androidVersion != null) {
        androidInfo = android.get(androidVersion);
    }
    console.log(androidInfo);
    res.render('ios-android', { currentPage, androidInfo, quote })
})

app.get('/arch', async(req, res) => {
    let currentPage = "arch";
    res.render('arch', { currentPage, quote })
})

app.get('/sdk', async(req, res) => {
    let currentPage = "sdk";
    res.render('sdk', { currentPage, quote })
})

app.get('/design', async(req, res) => {
    let currentPage = "design";
    res.render('design', { currentPage, quote })
})
app.listen(3000, () => {
    console.log('server started');
});

async function getRandomQuote() {
    const response = await fetch('https://api.api-ninjas.com/v2/quotes?categories=success%2Cwisdom', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'X-Api-Key': 'kJs6jbPdQBNZKxn0EVshYDHf8d4cyt1S82yG2a64'
        }
    });
    let data = await response.json();
    console.log(data);
    return data;
}

let quote = await getRandomQuote();