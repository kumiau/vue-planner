import { defineStore } from 'pinia'
import type { PlannerState, Block, Item, Day, Period } from '../types'
import { sampleState } from '../utils/sample'


function uid(){ return Math.random().toString(36).slice(2,10) }


export const usePlanner = defineStore('planner', {
  state: (): { state: PlannerState, modalItem: Item|null, modalMeta?: {day:Day,period:Period}|null } => ({
    state: structuredClone(sampleState),
    modalItem: null,
    modalMeta: null
  }),
  getters: {
    blocksByDay: (s) => {
      const map: Record<Day, Record<Period, Block>> = {
        Mon:{} as any, Tue:{} as any, Wed:{} as any, Thu:{} as any, Fri:{} as any, Sat:{} as any, Sun:{} as any
      }
      for(const b of s.state.blocks){
        (map as any)[b.day][b.period] = b
      }
      return map
    },
  },
  actions: {
    addItem(day: Day, period: Period, partial: Partial<Item>){
      const block = this.state.blocks.find(b => b.day===day && b.period===period)
      if(!block) return
      const item: Item = {
        id: uid(),
        title: partial.title || 'Nuevo bloque',
        duration_min: partial.duration_min || 60,
        category: partial.category,
        fixed: !!partial.fixed,
        depends_on: partial.depends_on || [],
        energy: partial.energy,
        location: partial.location || null,
        checklist: partial.checklist || []
      }
      block.items.push(item)
    },
    editItem(itemId: string, patch: Partial<Item>){
      const block = this.state.blocks.find(b => b.items.some(i => i.id===itemId))
      if(!block) return
      const idx = block.items.findIndex(i => i.id===itemId)
      block.items[idx] = { ...block.items[idx], ...patch }
    },
    removeItem(itemId: string){
      for(const b of this.state.blocks){
        const idx = b.items.findIndex(i => i.id===itemId)
        if(idx!==-1){ b.items.splice(idx,1); return }
      }
    },
    moveItem(itemId: string, toDay: Day, toPeriod: Period){
      let found: Item | null = null
      for(const b of this.state.blocks){
        const idx = b.items.findIndex(i => i.id===itemId)
        if(idx!==-1){ found = b.items[idx]; b.items.splice(idx,1); break }
      }
      if(!found) return
      const dest = this.state.blocks.find(b => b.day===toDay && b.period===toPeriod)
      dest?.items.push(found)
    },
    openModalFor(day:Day, period:Period){ this.modalItem = { id:'', title:'', duration_min:60 }; this.modalMeta = {day,period} },
    saveModalItem(){ if(!this.modalItem || !this.modalMeta) return; this.addItem(this.modalMeta.day, this.modalMeta.period, this.modalItem); this.modalItem=null; this.modalMeta=null },
    cancelModal(){ this.modalItem=null; this.modalMeta=null },
    // Genera plan rápido por reglas básicas
    autoplan(){
      // limpia items no fijos
      for(const b of this.state.blocks){ b.items = b.items.filter(i => i.fixed) }
      // hábitos
      for(const h of this.state.habits){
        for(const d of h.days){ this.addItem(d, h.when==='any'?'morning':h.when, { title: `Hábito: ${h.name}`, duration_min: h.duration_min, fixed: true }) }
      }
      // soft prefs ejemplo: calistenia
      const pref = this.state.soft_prefs.find(p => p.rule==='calistenia')
      if(pref){
        for(const d of pref.days){ this.addItem(d, pref.period, { title: 'Calistenia', duration_min: 45, fixed: false, energy: 'alta' }) }
      }
      // objetivo de proyecto personal: repartir horas en tardes
      const goal = this.state.goals.find(g => g.name==='Proyecto personal')
      if(goal){
        let remaining = Math.round(goal.hours * 60)
        for(const d of ['Mon','Tue','Wed','Thu','Fri'] as Day[]){
          if(remaining<=0) break
          const chunk = Math.min(remaining, 60)
          this.addItem(d, 'afternoon', { title:'Focus: Proyecto personal', duration_min: chunk, category:'proyecto' })
          remaining -= chunk
        }
      }
    }
  }
})

