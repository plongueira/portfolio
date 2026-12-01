# Plantilla de propuesta (etapa A)

Usa estas secciones, en este orden. Omite las que no apliquen, pero no las sustituyas por relleno.

```markdown
# Propuesta: <Título> — <alta nueva | actualización de src/content/projects/<slug>.md>

## Origen
- Repositorio: <owner/repo> · <público | privado> · analizado desde <ruta local | clon temporal>
- Estado del clon: <limpio | cambios sin commit | commits sin subir>
- Último commit analizado: <hash corto> (<fecha>)

## Verificación
| Comprobación | Resultado | Evidencia |
|---|---|---|
| Tests | <n/n pasan, ejecutados por mí | no ejecutados, motivo> | <comando> |
| Build / typecheck | … | … |
| Demo | <URL responde 200 | no hay demo> | … |

## Ficha propuesta
- Slug y URL: `<slug>` → /proyectos/<slug>/
- Estado: <estado> — <por qué, con evidencia>
- Destacado: <sí/no — a decidir por el usuario>
- Enlaces: demo <…>; código <URL | "no se enlaza: repositorio privado">

### Funcionalidades
| Funcionalidad | Nivel | Evidencia |
|---|---|---|
| … | Verificada / Implementada sin validar | archivo o test |

Quedan fuera (planificadas o no verificadas): …

### Imágenes
| Archivo en el repo | Qué muestra | Uso propuesto |
|---|---|---|
| … | … | portada / captura / descartada (motivo) |

Faltan: <qué capturas harían falta y cómo conseguirlas>

### Privacidad
Información que he dejado fuera a propósito: …

## Archivo que se escribiría
`src/content/projects/<slug>.md`:
(el contenido completo, frontmatter y cuerpo, tal cual se escribiría)

<En modo actualización: diff de campos actual → propuesto, con el motivo de cada cambio.>

## Decisiones pendientes
1. …

¿Apruebas la propuesta para pasar a la implementación?
```
