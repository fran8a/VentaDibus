# VentaDibus - Sistema de Venta de Dibujos de Mascotas

Sitio de retratos personalizados de mascotas. El frontend estático muestra la galería local y permite consultar encargos por WhatsApp.

## Estructura del Proyecto

```
ventaDibus/
├── frontend/          # Aplicación React + TypeScript + Vite
│   ├── src/
│   │   ├── components/    # Componentes reutilizables (Sidebar)
│   │   ├── pages/         # Páginas principales
│   │   ├── data/          # Catálogo de dibujos
│   │   ├── services/      # Referencia de las integraciones desactivadas
│   │   └── assets/        # Imágenes y recursos estáticos
│   ├── public/            # Archivos públicos
│   └── package.json
│
└── backend/           # API REST con FastAPI + Python
    ├── app/
    │   ├── config/        # Configuración y base de datos
    │   ├── models/        # Modelos SQLAlchemy
    │   ├── routes/        # Endpoints de la API
    │   ├── services/      # Lógica de negocio
    │   ├── repositories/  # Acceso a datos
    │   └── schemas/       # Esquemas Pydantic
    ├── main.py
    └── requirements.txt
```

## 🚀 Instalación y Ejecución

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

Para Vercel, la raíz del proyecto es `frontend`, el preset es Vite y `npm run build` genera `dist`. El frontend no requiere variables de entorno. `vercel.json` permite abrir las rutas de React directamente.

Guardá una imagen por publicación en `frontend/public/images/` y agregá su ruta `/images/…`, la descripción alternativa y el enlace de la publicación en `frontend/src/data/drawings.ts`. Ordená las entradas de más reciente a más antigua. Inicio muestra las primeras tres y Dibujos muestra el catálogo completo.

### Backend (ejecución independiente)

```bash
cd backend
pip install -r requirements.txt

# Configurar variables de entorno en .env
# GOOGLE_CLIENT_ID=tu_client_id
# GOOGLE_CLIENT_SECRET=tu_client_secret
# SECRET_KEY=tu_secret_key

python main.py
```
backend  `http://localhost:8000`


## 🛠️ Tecnologías

**Frontend:**
- React 19
- TypeScript
- Vite
- React Router DOM

**Backend:**
- Python 3.13
- FastAPI
- SQLAlchemy
- Pydantic
- Google Auth
- JWT (python-jose)

---

Desarrollado con ❤️ por Fran
