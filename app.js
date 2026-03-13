const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;


app.use(bodyParser.urlencoded({ extended: false }));

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome</h1>
        <p>Please enter your name to receive a greeting</p>
        <form method="POST" action="/">
            <input type="text" name="name" placeholder="Enter your name" required>
            <br><br>
            <button type="submit">Get Greeting</button>
        </form>
    `);
});

app.post('/', (req, res) => {
    const name = req.body.name;
    res.redirect(`/greeting?name=${encodeURIComponent(name)}`);
});

// Show greeting page
app.get('/greeting', (req, res) => {
    const name = req.query.name || '';
    res.send(`
        <h2>Hello, ${name}</h2>
        <br>
        <a href="/"><button>Go Back</button></a>
    `);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});