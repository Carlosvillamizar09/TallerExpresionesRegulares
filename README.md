# ⚽ Sistema de Futbol - MongoDB con Expresiones Regulares

## 📌 Descripcion
Este proyecto simula un sistema de gestion de datos de futbol, similar a aplicaciones como FIFA o Transfermarkt.  
Incluye informacion sobre **jugadores, equipos, partidos, torneos y aficionados**.  

El objetivo principal es demostrar el uso de **expresiones regulares en MongoDB** para realizar busquedas practicas y realistas.

---

## 📂 Estructura del Proyecto

```
taller1/
│
├── README.md
├── jugadores.json
├── equipos.json
├── partidos.json
├── torneos.json
└── aficionados.json
```

---

## 🗄️ Colecciones

- **jugadores** → Informacion de jugadores (nombre, posicion, equipo actual, nacionalidad, edad, valor de mercado).  
- **equipos** → Detalles de equipos (nombre, liga, pais, estadio, fundacion).  
- **partidos** → Partidos jugados (local, visitante, fecha, estadio, resultado).  
- **torneos** → Competiciones nacionales e internacionales.  
- **aficionados** → Datos basicos de aficionados (nombre, correo, ciudad, equipo favorito).  

---

## ⚙️ Como importar los datos

1. Clonar o descargar este repositorio.
2. Abrir una terminal y conectarse a MongoDB.
3. Crear la base de datos:
   ```js
   use fifa
   ```
4. Importar cada coleccion:
   ```bash
   mongoimport --db fifa --collection jugadores --file jugadores.json --jsonArray
   mongoimport --db fifa --collection equipos --file equipos.json --jsonArray
   mongoimport --db fifa --collection partidos --file partidos.json --jsonArray
   mongoimport --db fifa --collection torneos --file torneos.json --jsonArray
   mongoimport --db fifa --collection aficionados --file aficionados.json --jsonArray
   ```

---

## 🔎 Consultas con Expresiones Regulares

A continuacion se presentan **25 consultas con regex** y su utilidad en el sistema:

### 📂 Jugadores

1) **Autocompletar por nombre: empieza por "Cristiano"**
```js
db.jugadores.find({ nombre: { $regex: "^Cristiano" } })
```

2) **Buscar jugadores cuyo nombre contenga "vin" (insensible a mayusculas)**
```js
db.jugadores.find({ nombre: { $regex: "vin", $options: "i" } })
```

3) **Nacionalidad que empiece por "Bra"**
```js
db.jugadores.find({ nacionalidad: { $regex: "^Bra" } })
```

4) **Posicion igual a "Delantero" (insensible a mayusculas)**
```js
db.jugadores.find({ posicion: { $regex: "^Delantero$", $options: "i" } })
```

5) **Jugadores cuyo equipo actual contiene "Real"**
```js
db.jugadores.find({ equipo_actual: { $regex: "Real" } })
```

---

### Equipos

6) **Equipos cuyo nombre comience con "FC"**
```js
db.equipos.find({ nombre: { $regex: "^FC" } })
```

7) **Equipos cuyo nombre termine con "Madrid"**
```js
db.equipos.find({ nombre: { $regex: "Madrid$" } })
```

8) **Equipos de un pais que empiece por "Espa"**
```js
db.equipos.find({ pais: { $regex: "^Espa" } })
```

9) **Estadios que contengan "Stadium"**
```js
db.equipos.find({ estadio: { $regex: "Stadium" } })
```

10) **Equipos cuya liga contenga "League"**
```js
db.equipos.find({ liga: { $regex: "League" } })
```

---

### Partidos

11) **Partidos donde el equipo local es exactamente "Real Madrid"**
```js
db.partidos.find({ equipo_local: { $regex: "^Real Madrid$" } })
```

12) **Partidos jugados en estadios que contienen "Camp"**
```js
db.partidos.find({ estadio: { $regex: "Camp" } })
```

13) **Partidos donde el visitante contiene "FC"**
```js
db.partidos.find({ equipo_visitante: { $regex: "FC" } })
```

14) **Partidos jugados en 2024 (busqueda por fecha con regex)**
```js
db.partidos.find({ fecha: { $regex: "^2024" } })
```

15) **Partidos con resultado de 2 goles para el local**
```js
db.partidos.find({ resultado: { $regex: "^2-" } })
```

---

### Torneos

16) **Torneos cuyo nombre comience con "Copa"**
```js
db.torneos.find({ nombre: { $regex: "^Copa" } })
```

17) **Torneos internacionales**
```js
db.torneos.find({ tipo: { $regex: "Internacional" } })
```

18) **Torneos de paises que terminan en "a"**
```js
db.torneos.find({ pais: { $regex: "a$" } })
```

19) **Torneos con "League" en el nombre**
```js
db.torneos.find({ nombre: { $regex: "League" } })
```

20) **Edicion 2025 con regex**
```js
db.torneos.find({ edicion: { $regex: "2025" } })
```

---

### Aficionados

21) **Aficionados cuyo nombre empiece por "Carlos"**
```js
db.aficionados.find({ nombre: { $regex: "^Carlos" } })
```

22) **Correos que contengan "gmail"**
```js
db.aficionados.find({ correo: { $regex: "gmail" } })
```

23) **Aficionados de ciudades que terminan en "id"**
```js
db.aficionados.find({ ciudad: { $regex: "id$" } })
```

24) **Equipo favorito que contenga "United"**
```js
db.aficionados.find({ equipo_favorito: { $regex: "United" } })
```

25) **Usuarios registrados en 2023**
```js
db.aficionados.find({ fecha_registro: { $regex: "^2023" } })
```

---

## Conclusiones
- Las expresiones regulares permiten realizar **busquedas avanzadas** en MongoDB.  
- Evitan la necesidad de filtros exactos, mejorando la **experiencia de usuario**.  
- Son muy utiles para implementar funcionalidades de **autocompletado, filtrado flexible y reportes dinamicos** en sistemas reales.

---

## Autor 👥

- Carlos Mario Villamizar Medina
