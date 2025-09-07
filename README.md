# Vue Planner (Vite + Vue 3 + Pinia + Tailwind)


Planificación semanal por **bloques (mañana/tarde/noche)** con hábitos, objetivos y eventos fijos.


## Requisitos
- Node 18+


## Inicio rápido
```bash
npm i
npm run dev
```
Abre http://localhost:5173


## Personalización inicial (tu caso)
- Zona horaria: `America/Bogota` (ya por defecto)
- Hábitos: meditación AM diaria (15 min)
- Preferencias: calistenia Mar/Jue/Sáb en la mañana
- Evento fijo: Miércoles 7–8pm Clase de meditación


## Flujo básico
- Click en **/plan** para autogenerar la semana según reglas.
- **+ Añadir** para sumar bloques manuales por período.
- **Eliminar** para borrar bloques.


## Próximos pasos
- ✅ Drag & drop de items entre bloques (use una lib como `vue-draggable-next`).
- ✅ Persistencia en `localStorage` o backend.
- 🔒 Exportación a Google Calendar (server con OAuth, ver `src/services/gcal.ts`).
- 📊 Métricas de hábitos y cumplimiento.
