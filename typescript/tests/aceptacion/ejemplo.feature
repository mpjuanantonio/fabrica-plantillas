# language: es
# EJEMPLO: bórralo con sus pasos al empezar un proyecto.
Característica: Nombre de la rama de una épica

  Escenario: el título lleva tildes y espacios
    Dado que la épica se titula "Página de estado"
    Cuando pido el nombre de su rama
    Entonces la rama es "epica/pagina-de-estado"
