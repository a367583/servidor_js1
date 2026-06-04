# Práctica Node.js — Servidor HTTP paso a paso

Práctica progresiva que implementa un servidor Node.js desde cero, sin dependencias externas.

---

## Estructura del proyecto

```
node-practica/
├── 01-hola-mundo.js        # Etapa 1: Script básico de consola
├── 02-servidor-http.js     # Etapa 2: Servidor HTTP "Hola Mundo"
├── 03-servidor-sincrono.js # Etapa 3: Servidor que lee archivo de forma síncrona
├── 04-servidor-asincrono.js# Etapa 4: Servidor que lee archivo de forma asíncrona
├── index.html              # Archivo HTML servido por las etapas 3 y 4
├── Dockerfile              # Etapa 6: Imagen Docker lista para desplegar
└── README.md               # Este archivo
```

---

## Requisitos

- [Node.js](https://nodejs.org/) v18 o superior
- [Docker](https://www.docker.com/) (solo para la etapa 6)

---

## Ejecución por etapa

### Etapa 1 — Hola Mundo básico
```bash
node 01-hola-mundo.js
```
Imprime `Hola Mundo` en la consola y termina.

---

### Etapa 2 — Servidor HTTP simple
```bash
node 02-servidor-http.js
```
Abre en el navegador: [http://localhost:3000](http://localhost:3000)

---

### Etapa 3 — Servidor síncrono (lee un archivo)
```bash
node 03-servidor-sincrono.js
```
Abre en el navegador: [http://localhost:3001](http://localhost:3001)

> ⚠️ `fs.readFileSync` bloquea el hilo principal mientras lee el archivo. No recomendado en producción con muchas peticiones concurrentes.

---

### Etapa 4 — Servidor asíncrono (lee un archivo)
```bash
node 04-servidor-asincrono.js
```
Abre en el navegador: [http://localhost:3002](http://localhost:3002)

> ✅ `fs.readFile` (con callback) no bloquea el hilo principal. Node.js puede atender otras peticiones mientras lee el archivo. Esta es la forma correcta en producción.

---

### Etapa 6 — Docker

#### Construir la imagen
```bash
docker build -t node-practica .
```

#### Ejecutar el contenedor
```bash
docker run -p 3002:3002 node-practica
```

Abre en el navegador: [http://localhost:3002](http://localhost:3002)

---

## Diferencia clave: síncrono vs asíncrono

| | Síncrono (`readFileSync`) | Asíncrono (`readFile`) |
|---|---|---|
| Bloquea el hilo | ✅ Sí | ❌ No |
| Complejidad del código | Baja | Media (callback) |
| Adecuado para producción | ❌ No | ✅ Sí |
| Puerto en esta práctica | 3001 | 3002 |

---

## Tecnologías

- **Node.js** — Runtime de JavaScript del lado del servidor
- **http** — Módulo nativo para crear servidores HTTP
- **fs** — Módulo nativo para leer el sistema de archivos
- **Docker** — Contenedorización de la aplicación
