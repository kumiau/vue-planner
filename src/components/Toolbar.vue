<script setup lang="ts">
import { usePlanner } from '../store/planner'
const store = usePlanner()
function exportCalendar(){ alert('Stub: exportar a Google Calendar') }
</script>


<template>
	<div class="flex items-center gap-2 p-3 sticky top-0 bg-white/80 backdrop-blur border-b">
		<button @click="store.autoplan()" class="px-3 py-2 rounded-xl bg-black text-white">/plan</button>
		<button @click="exportCalendar" class="px-3 py-2 rounded-xl border">/export</button>
		<div class="ml-auto text-sm text-slate-500">Semana: {{ store.state.week_start }} — {{ store.state.timezone }}</div>
	</div>
</template>
