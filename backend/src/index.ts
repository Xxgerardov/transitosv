import express, { Request, Response } from 'express';
import { pool } from './db';

const app = express();
const PORT = 3000;

app.use(express.json());

// Ruta de prueba
app.get('/', (req: Request, res: Response) => {
  res.send('API de TránsitoSV funcionando 🚌');
});

// Obtener todas las rutas
app.get('/rutas', async (req: Request, res: Response) => {
  try {
    const [rutas] = await pool.query('SELECT * FROM Rutas');
    res.json(rutas);
  } catch (error) {
    res.status(500).json({ error: 'No se pudieron obtener las rutas' });
  }
});

// Obtener las unidades junto con el nombre de su ruta
app.get('/unidades', async (req: Request, res: Response) => {
  try {
    const consulta = `
      SELECT u.id_unidad, u.placa, u.latitud_actual, u.longitud_actual, u.estado, r.nombre_ruta
      FROM UnidadesTransporte u
      JOIN Rutas r ON u.id_ruta = r.id_ruta
    `;
    const [unidades] = await pool.query(consulta);
    res.json(unidades);
  } catch (error) {
    res.status(500).json({ error: 'No se pudieron obtener las unidades' });
  }
});

// Verificar el login de un usuario
app.post('/login', async (req: Request, res: Response) => {
  const { correo, contrasena } = req.body;

  const consulta = 'SELECT id_usuario, nombre, correo FROM Usuarios WHERE correo = ? AND contrasena = ?';
  const [usuarios]: any = await pool.query(consulta, [correo, contrasena]);

  if (usuarios.length > 0) {
    res.json({ success: true, usuario: usuarios[0] });
  } else {
    res.status(401).json({ success: false, mensaje: 'Correo o contraseña incorrectos' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});