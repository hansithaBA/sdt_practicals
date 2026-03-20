//port config
const port = 3000;
//express config
const exp = require('express');
const path = require('path');
//config the server application
const app = exp();

// Middleware to parse JSON and URL-encoded form data
app.use(exp.json());
app.use(exp.urlencoded({ extended: true })); //for reading (form submissions)
app.use(exp.static('public'));

// Serve public/index.html at root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve enter_name.html at /enter-name
app.get('/enter-name', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'enter_name.html'));
});

// Variable to store the user's name from the form
let submittedName = '';

app.get('/api/HI', (req, res) => {
    res.json({ message: 'Hello, World!' });
});

//try to create a post req
app.post('/api/validate', (req, res) => {
    const {name} = req.body;
    const regex = /^aaa/;
    console.log(name);
    console.log(req.body);
    if(regex.test(name)){
        res.status(200).json({ success:true});
    } 
});

//GET route to display the stored name
app.get('/greeting', (req, res) => {
    //simple HTML (greeting and a link back to the main page)
    res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>Greeting</title></head>
        <body>
            <h1>Hello, ${submittedName}!</h1>
            <br>
            <a href="/">Go Back</a>
        </body>
        </html>
    `);
});

//Declare variables
let name = 'Hansitha';
let batch = '24.2';

// try to create a post req

app.post('/api/validate', (req, res) => {
    const name = req.body.name;
    if (!name) {
        return res.status(400).json({ success: false, message: 'Missing name in request body' });
    }
    submittedName = name;
    res.json({ success: true, message: 'Name accepted' });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Name: ${name}, Batch: ${batch}`);
});