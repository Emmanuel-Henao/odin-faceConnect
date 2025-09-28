const pool   = require('../db');
const bcrypt = require('bcrypt');

exports.pgInicio = (req, res) => {
    try {
        res.render('index', {
            mensaje: res.locals.error,
        })
    } catch (err) {
        res.status(500).send(`Error: ${err}`);
    }
};

exports.pgRegistro = (req, res) => {
    try {
        res.render('registro')
    } catch (err) {
        res.status(500).send(`Error: ${err}`);
    }
};

exports.registro = async (req, res) => {
    try {
        const saltRounds       = 10;
        const contraseñaSifrada= await bcrypt.hash(req.body.password, saltRounds);

        const result = await pool.query(`INSERT INTO usuarios(nombre, usuario, password) 
            VALUES ($1, $2, $3) RETURNING id, nombre, usuario, password, avatar`, [
            req.body.nombre,
            req.body.nombre,
            contraseñaSifrada,
        ])
        res.redirect('/faceConnect')
    } catch (err) {
        console.error(err);
    }
};

exports.pgFaceConnect = (req, res) => {
    try {
        res.render('faceConnect/faceConnect', {user: req.user})
    } catch (err) {
        res.status(500).send(`Error: ${err}`);
    }
}; 

exports.pgPostText = (req, res) => {
    try {
        res.render('faceConnect/post_text')
    } catch (err) {
        res.status(500).send(`Error en el post frase: ${err}`);
    }
};

exports.pgPostImg = (req, res) => {
    try {
        res.render('faceConnect/post_img')
    } catch (err) {
        res.status(500).send(`Error en post imagen: ${err}`)
    }
};

exports.pgEditar_perfil = (req, res ) => {
    try {
        res.render('faceConnect/editar_Perfil', {user: req.user})
    } catch (err) {
        res.status(500).send(`Error en editor: ${err}`)
    }
};

exports.getPosts = async (req, res) => {
    try {
        const query = `SELECT posts.id, usuarios.nombre, usuarios.avatar, usuarios.usuario, 
                        posts.texto, posts.imagen,  posts.creado_en
                        FROM posts JOIN usuarios ON posts.usuario_id = usuarios.id;`;
        const resultado = await  pool.query(query);
        res.json(resultado.rows)
    } catch (err) {
        res.status(500).json({ error:' Error al obtener posts'})
    }
};

exports.publicarFrase= async (req, res) => {
    try {
        await pool.query('INSERT INTO posts(usuario_id, texto) VALUES ($1, $2)', [
            req.user.id,
            req.body.texto,
        ])
        res.redirect('/faceConnect')
    } catch (err) {
        res.status(500).send(`Error: ${err}`)
    }
};

exports.publicarImagen = async (req, res) => {
    if(!req.file) return res.send('No se a encontrado archivo');

    try {
        await pool.query('INSERT INTO posts(usuario_id, imagen)  VALUES ($1, $2)', [
            req.user.id,
            '/upload/' + req.file.filename,
        ])
        res.redirect('/faceConnect');
    } catch (err) {
        console.error(err);
        
    }
};

exports.actulizarAvatar = async (req, res) => {
    try {
        const avatar = req.file ? '/upload/'+req.file.filename : req.user.avatar;

        await pool.query('UPDATE usuarios SET avatar = $1, usuario = $2 WHERE id = $3',[
            avatar,
            req.body.usuario,
            req.user.id,
        ])
        res.redirect('/faceConnect')
    } catch (err) {
        console.error(err);
    }
};

exports.cerrarSesion = (req, res) => {
    req.logout(err => {
        if(err) return next(err);
        res.redirect('/')
    })
};