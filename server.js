//port config
const port = 3000;
//express config
const exp = require('express');
//config the server application
const app = exp();

// Middleware to parse JSON and URL-encoded form data
app.use(exp.json());
app.use(exp.urlencoded({ extended: true })); //for reading (form submissions)
app.use(exp.static('public'));

// Variable to store the user's name from the form
let submittedName = '';

app.get('/api/HI', (req, res) => {
    res.json({ message: 'Hello, World!' });
});

//POST route to take in the name and redirect
app.post('/submit-name', (req, res) => {
    // Store the name in the variable (from"userName")
    submittedName = req.body.userName; 
    
    // Redirect the user to the GET route
    res.redirect('/greeting'); 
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

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Name: ${name}, Batch: ${batch}`);
});