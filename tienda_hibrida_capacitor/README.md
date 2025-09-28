# TiendaHibrida (Ionic React + Capacitor)

Proyecto ejemplo: Aplicación móvil híbrida para una tienda online que se compila con Capacitor y Android Studio.

## Qué incluye
- Scaffold de **Ionic React** + **Capacitor**
- Autenticación (mock)
- Servicios API (mock con json-server)
- Carrito de compras y almacenamiento local (Capacitor Storage)
- Scripts para levantar el mock API
- Instrucciones para compilar en Android Studio

## Cómo usar (rápido)
1. Instala dependencias:
```bash
npm install
```
2. Ejecuta el mock API (puerto 4000):
```bash
npm run mock
```
3. Desarrolla y prueba la app con Vite (en otro terminal):
```bash
npm run start
```
4. Construye la web y sincroniza con Capacitor:
```bash
npm run build
npx cap sync
npx cap open android
```

## Evidencia para GitHub
- Sube todo el repo (`src`, `package.json`, `capacitor.config.ts`).
- Incluye capturas en `/docs/screenshots` y un `tests/manual-checklist.md`.

## Notas
- Reemplaza `API_BASE` en `src/services/api.ts` por `http://localhost:4000` para pruebas con el mock.
- Para producción configura correctamente tokens y pasarelas de pago.
