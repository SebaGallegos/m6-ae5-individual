# Tarea m6-ae5-individual

Desarrollar una pequeña aplicación en Node.js que permita gestionar tareas, almacenarlas en archivos JSON, leerlas, modificarlas y eliminarlas, todo sin usar base de datos. La persistencia se hará mediante archivos de texto plano.

## Instrucciones

1. Clonar el repositorio e instalar las dependencias con `npm install`.

2. Iniciar el servidor con `npm run start`. La url para realizar las peticiones será `http://localhost:3000`. Estas peticiones se pueden hacer con Curl, Postman o cualquier otra herramienta similar.

## Ejemplos de peticiones realizadas

1. Petición `POST /tasks`: Crea una nueva tarea

![POST /tasks](assets/img/1.png)

2. Petición `GET /tasks`: Obtiene todas las tareas

![GET /tasks](assets/img/2.png)

3. Petición `PUT /tasks/:id`: Actualiza una tarea existente

![PUT /tasks/:id](assets/img/3.png)

4. Petición `DELETE /tasks/:id`: Elimina una tarea existente

![DELETE /tasks/:id](assets/img/4.png)