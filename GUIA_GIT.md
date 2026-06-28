# Guía de Git y GitHub (Pregunta 3)

Control de versiones del proyecto y publicación en GitHub. Sigue los pasos en
orden desde la carpeta del proyecto.

## 1. Configurar Git (solo la primera vez en tu PC)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

## 2. Inicializar el repositorio local

```bash
cd taskflow-api
git init
git add .
git commit -m "Estructura inicial del proyecto y arquitectura por capas"
```

> El archivo `.gitignore` ya evita que se suban `node_modules/` y `.env`
> (nunca subas credenciales a GitHub).

## 3. Crear el repositorio en GitHub

1. Entra a https://github.com y pulsa **New repository**.
2. Nombre: `taskflow-api`. Déjalo **vacío** (sin README, ya tienes uno).
3. Copia la URL que te da, por ejemplo: `https://github.com/tu-usuario/taskflow-api.git`

## 4. Conectar y subir

```bash
git branch -M main
git remote add origin https://github.com/tu-usuario/taskflow-api.git
git push -u origin main
```

## 5. Flujo de trabajo recomendado (commits que documentan el avance)

Haz commits pequeños y descriptivos. Esto es lo que el docente revisa como
"documentar el progreso":

```bash
# Ejemplo de avance por funcionalidad
git add src/repositories/taskRepository.js
git commit -m "Agrega capa Repository con consultas preparadas"

git add src/services/taskService.js
git commit -m "Agrega validacion y logica de negocio en el servicio"

git add tests/
git commit -m "Agrega pruebas unitarias y de integracion"

git add src/docs/ src/controllers/
git commit -m "Documenta la API con Swagger"

# Subir los cambios
git push
```

## 6. Comandos útiles

```bash
git status            # ver qué cambió
git log --oneline     # historial de commits resumido
git diff              # ver diferencias antes de hacer commit
git branch            # ver ramas
```

## Para la entrega

En la Pregunta 3 pega:
- El **enlace a tu repositorio** de GitHub.
- Una **captura del historial de commits** (`git log --oneline` o la pestaña
  "Commits" en GitHub), que muestre el progreso del trabajo.
