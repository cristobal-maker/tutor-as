# Tutoría Pro - Aplicación de Orientación Educativa

Esta aplicación está diseñada para asistir a docentes y orientadores de la ESO (12-16 años) en la creación de dinámicas y talleres personalizados mediante IA.

## Requisitos Previos

- [Node.js](https://nodejs.org/) (Versión 18 o superior)
- Una clave de API de Google Gemini (puedes obtenerla gratis en [Google AI Studio](https://aistudio.google.com/))

## Instalación y Uso Local

Sigue estos pasos para ejecutar la aplicación en tu propio ordenador:

1. **Descomprime el archivo ZIP** en una carpeta.
2. **Instala las dependencias**:
   Abre una terminal en la carpeta del proyecto y ejecuta:
   ```bash
   npm install
   ```
3. **Configura tu clave de API**:
   Crea un archivo llamado `.env` en la raíz del proyecto y añade tu clave:
   ```env
   GEMINI_API_KEY="TU_CLAVE_AQUI"
   ```
4. **Inicia la aplicación en modo desarrollo**:
   ```bash
   npm run dev
   ```
   La aplicación se abrirá en `http://localhost:3000`.

## Construcción para Producción

Si deseas generar los archivos listos para subir a un servidor web:

```bash
npm run build
```
Los archivos se generarán en la carpeta `dist/`.

## Funcionalidades
- Generación de actividades personalizadas por categoría (IA).
- Guardado local de sesiones en el navegador.
- Exportación rápida (copiar al portapapeles).
- Diseño 100% responsive y minimalista.
