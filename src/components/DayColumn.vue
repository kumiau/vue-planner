<script setup lang="ts">
import { computed } from 'vue'
import { usePlanner } from '../store/planner'
import BlockCard from './BlockCard.vue'
import { periodLabel } from '../utils/time'
import type { Day, Period } from '../types'


const props = defineProps<{ day: Day }>()
const store = usePlanner()


const blocks = computed(()=>{
	const map = store.blocksByDay[props.day]
	return [map.morning, map.afternoon, map.evening]
})
</script>


<template>
	<div class="bg-white rounded-2xl shadow-sm border overflow-hidden">
		<div class="px-3 py-2 font-semibold border-b">{{ props.day }}</div>
		<div class="divide-y">
			<div v-for="b in blocks" :key="b.period" class="p-3">
				<div class="text-xs uppercase text-slate-500 mb-2">{{ periodLabel(b.period as Period) }}</div>
				<BlockCard v-for="it in b.items" :key="it.id" :item="it" />
				<button class="mt-2 text-sm px-2 py-1 rounded-xl border" @click="store.openModalFor(b.day, b.period)">+ Añadir</button>
			</div>
		</div>
	</div>
</template>
