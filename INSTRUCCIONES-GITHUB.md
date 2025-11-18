# 🚀 Guía Rápida para Subir a GitHub

## Pasos para Subir el Proyecto

### 1. Verificar Estado de Git
El proyecto ya fue inicializado con Git al crear el proyecto Angular.

```bash
cd consumo-api-angular
git status
```

### 2. Agregar Todos los Archivos
```bash
git add .
```

### 3. Hacer el Primer Commit
```bash
git commit -m "Initial commit: Aplicación CRUD de usuarios con Angular y Material"
```

### 4. Crear Repositorio en GitHub
1. Ve a https://github.com/new
2. Nombre del repositorio: `consumo-api-angular` (o el que prefieras)
3. Descripción: "Aplicación Angular para gestión de usuarios con API REST"
4. Selecciona: **Público** (para que tu profesor pueda verlo)
5. **NO** marques "Initialize with README" (ya tenemos uno)
6. Click en "Create repository"

### 5. Conectar con GitHub
Copia los comandos que GitHub te muestra, algo como:

```bash
git remote add origin https://github.com/TU-USUARIO/consumo-api-angular.git
git branch -M main
git push -u origin main
```

Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub.

### 6. Verificar
Actualiza la página de GitHub y deberías ver todos tus archivos.

## 📝 Commits Adicionales Recomendados

Si haces cambios después, usa estos comandos:

```bash
# Ver cambios
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
```

## 🔗 Qué Entregar

Una vez subido, entrega el enlace del repositorio:
```
https://github.com/TU-USUARIO/consumo-api-angular
```

## ✅ Verificación Final

Antes de entregar, verifica que el repositorio contenga:

- ✅ Código fuente completo en `/src`
- ✅ README.md con documentación
- ✅ package.json con dependencias
- ✅ Archivos de configuración (angular.json, tsconfig.json)
- ✅ .gitignore (para excluir node_modules)

## 🎯 Consejos

1. **NO subas node_modules**: Ya está en .gitignore
2. **Commit frecuente**: Haz commits por cada funcionalidad
3. **Mensajes claros**: Describe qué cambios hiciste
4. **README actualizado**: Mantén la documentación al día

## 🆘 Problemas Comunes

### Error: remote origin already exists
```bash
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/consumo-api-angular.git
```

### Error: Your branch is behind
```bash
git pull origin main --rebase
git push
```

### Olvidaste agregar archivos
```bash
git add archivo-olvidado.ts
git commit --amend --no-edit
git push --force
```

---

**¡Listo!** Tu proyecto estará disponible en GitHub para que tu profesor lo revise.
