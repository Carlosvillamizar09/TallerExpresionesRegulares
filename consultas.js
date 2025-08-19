//Buscar jugadores cuyo nombre empiece con "Cristiano"

db.jugadores.find({ nombre: { $regex: "^Cristiano" } })


//Buscar jugadores cuyo nombre contenga "Junior"

db.jugadores.find({ nombre: { $regex: "Junior" } })


//Filtrar jugadores de nacionalidad que empiece por "Bra"

db.jugadores.find({ nacionalidad: { $regex: "^Bra" } })


//Buscar jugadores cuya posicion sea delantero

db.jugadores.find({ posicion: { $regex: "^Delantero$", $options: "i" } })


//Buscar jugadores cuyo equipo actual contenga "Real"

db.jugadores.find({ equipo_actual: { $regex: "Real" } })


//Buscar equipos cuyo nombre comience con "FC"

db.equipos.find({ nombre: { $regex: "^FC" } })


//Filtrar equipos que terminen con "Madrid"

db.equipos.find({ nombre: { $regex: "Madrid$" } })


//Buscar equipos de pais que empiece con "Espa"

db.equipos.find({ pais: { $regex: "^Espa" } })


//Buscar equipos con estadio que contenga "Stadium"

db.equipos.find({ estadio: { $regex: "Stadium" } })


//Buscar equipos cuya liga contenga "League"

db.equipos.find({ liga: { $regex: "League" } })


//Buscar partidos donde el equipo local sea Real Madrid

db.partidos.find({ equipo_local: { $regex: "^Real Madrid$" } })



//Buscar partidos contra Barcelona (visitante o local)

db.partidos.find({ 
  $or: [
    { equipo_local: { $regex: "Barcelona" } },
    { equipo_visitante: { $regex: "Barcelona" } }
  ]
})


//Buscar partidos jugados en estadios que empiecen por "Etihad"

db.partidos.find({ estadio: { $regex: "^Etihad" } })


//Buscar partidos con resultado que termine en "1"

db.partidos.find({ resultado: { $regex: "1$" } })



//Buscar partidos en los que el resultado fue 0 o mas goles del equipo local y 1 del equipo visitante

db.partidos.find({ resultado: { $regex: "^[0-9]-1$" } })


//Buscar torneos cuyo nombre contenga "League"

db.torneos.find({ nombre: { $regex: "League" } })



//Buscar torneos cuyo tipo sea liga (ignorar mayusculas)

db.torneos.find({ tipo: { $regex: "liga", $options: "i" } })


//Buscar torneos internacionales

db.torneos.find({ tipo: { $regex: "^Internacional$" } })



//Buscar torneos cuyo pais contenga "America"

db.torneos.find({ pais: { $regex: "Sudamerica" } })


//Buscar torneos cuyo nombre empiece con "Mundial"

db.torneos.find({ nombre: { $regex: "^Mundial" } })


//Buscar aficionados cuyo nombre empiece con "Carlos"

db.aficionados.find({ nombre: { $regex: "^Carlos" } })


//Buscar aficionados con correos de Gmail

db.aficionados.find({ correo: { $regex: "gmail\\.com$" } })


//Buscar aficionados de Medellin

db.aficionados.find({ ciudad: { $regex: "^Medellin$" } })


//Buscar aficionados cuyo equipo favorito contenga "Madrid"

db.aficionados.find({ equipo_favorito: { $regex: "Madrid" } })


//Buscar aficionados con correos corporativos (empresa.com)

db.aficionados.find({ correo: { $regex: "empresa\\.com$" } })