# Modelo de datos APR — esquema 0.7.0

El esquema 0.7.0 incorpora zonas operativas explícitas y amplía la ficha documental de equipos de manutención.

## OperationalZone
Tipo de zona (pasillo de carretillas, paso peatonal, carga/descarga o restringida), nombre, coordenadas X/Y, anchura, longitud, orientación, procedencia y requisito de anchura libre opcional. No se deducen pasillos a partir de separaciones entre alineaciones.

## Equipos de manutención
MobileEnvelope añade fabricante, modelo, anchura de pasillo de trabajo indicada por fabricante, revisión documental y página/tabla. No se infieren estos datos desde el nombre comercial ni se calcula una envolvente dinámica.

## Comparaciones
- Anchura declarada del pasillo frente al requisito introducido, solo cuando ambos están informados.
- Intersecciones de zonas con obstáculos.
- Intersecciones de pasillos de carretillas con huellas APR.
- Encaje con el perímetro interior cuando las dimensiones de nave están disponibles.

No determina aplicabilidad ni cumplimiento del RD 486/1997, RD 1215/1997, UNE-EN 15620 u otras disposiciones. No calcula trayectorias, maniobrabilidad, radios de giro, barridos de mástil, movimiento de horquillas ni distancias de seguridad.

## Migración
Los proyectos 0.1.0 a 0.6.0 migran secuencialmente a 0.7.0. Se añade operationalZones vacío y los equipos existentes reciben campos documentales vacíos y operatingAisleMm nulo. No se crean geometrías ni datos técnicos supuestos.
