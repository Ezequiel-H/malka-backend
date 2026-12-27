import './config/loadEnv.js';
import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import activityRoutes from './routes/activity.routes.js';
import inscriptionRoutes from './routes/inscription.routes.js';
import tagRoutes from './routes/tag.routes.js';
import privateTagRoutes from './routes/privateTag.routes.js';
import adminRoutes from './routes/admin.routes.js';
import actividadesResumenRoutes from './routes/actividadesResumen.routes.js';
import hoyRoutes from './routes/hoy.routes.js';
import inicioRoutes from './routes/inicio.routes.js';
import meRoutes from './routes/me.routes.js';
import gastoRoutes from './routes/gasto.routes.js';
import historialRoutes from './routes/historial.routes.js';
import settingsRoutes from './routes/settings.routes.js';
import pushRoutes from './routes/push.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function createApp() {
  const app = express();

  const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.use(cors({
    origin(origin, callback) {
      // Requests without Origin (curl, same-origin, server-to-server)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use('/uploads', express.static(join(__dirname, 'uploads')));

  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/me', meRoutes);
  app.use('/api/activities', activityRoutes);
  app.use('/api/inscriptions', inscriptionRoutes);
  app.use('/api/tags', tagRoutes);
  app.use('/api/tags-privados', privateTagRoutes);
  app.use('/api/admin/actividades-resumen', actividadesResumenRoutes);
  app.use('/api/admin/hoy', hoyRoutes);
  app.use('/api/admin/inicio', inicioRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/gastos', gastoRoutes);
  app.use('/api/historial', historialRoutes);
  app.use('/api/settings', settingsRoutes);
  app.use('/api/push', pushRoutes);

  app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
  });

  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
      message: err.message || 'Internal Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  });

  return app;
}

const app = createApp();
export default app;
