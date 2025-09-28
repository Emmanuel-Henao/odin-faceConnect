const { Router } = require('express');
const multer  = require('multer');
const router     = Router();

const control = require('../controllers/controlador');
const passport = require('passport');

const storage = multer.diskStorage({
    destination: 'public/upload',
    filename   : (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname)
    },
});

const upload = multer({ storage });

function isAuthenticated (req, res, next){
    if(req.isAuthenticated()) return next();
    res.redirect('/')
}

router.get('/', control.pgInicio)
router.get('/registro', control.pgRegistro)
router.get('/faceConnect', isAuthenticated, control.pgFaceConnect);
router.get('/text', control.pgPostText)
router.get('/imagen', control.pgPostImg)
router.get('/api/posts', control.getPosts) 
router.get('/editor', control.pgEditar_perfil)
router.get('/logout', control.cerrarSesion)


router.post('/', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if(err) return next(err);
        if(!user) {
            req.session.error = info.message || 'Usuario o contraseña incorrecta';
            return res.redirect('/');
        }
        req.logIn(user, (err) => {
            if (err) return next(err);
            return res.redirect('/faceConnect');
        })
    })(req, res, next);
})
router.post('/text', control.publicarFrase)
router.post('/imagen', upload.single('imagen'), control.publicarImagen)
router.post('/registro', control.registro)
router.post('/editor', upload.single('avatar'), control.actulizarAvatar)

module.exports = router;