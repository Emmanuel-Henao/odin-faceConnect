const express  = require('express');
const path     = require('path');
const session  = require('express-session');
const passport = require('passport');
const app      = express();
const PORT     = 3000;

const router = require('./router/router');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(express.json())
app.use(express.urlencoded({ extended: true}))
app.use('upload', express.static(path.join(__dirname, 'upload')));

app.use(session({ secret: 'cats', resave: false, saveUninitialized: false }));

require('./config/passportConfig');
app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
    res.locals.error = req.session.error || null;
    req.session.error   = null;
    next();
})

app.use('/', router);

app.listen(PORT, () => {
    console.log(`El app esta en el puerto: http://localhost:3000`);
});