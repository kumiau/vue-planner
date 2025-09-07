<script setup lang="ts">
import type { Item } from '../types'
import { usePlanner } from '../store/planner'


const props = defineProps<{ item: Item }>()
const store = usePlanner()


function remove(){ store.removeItem(props.item.id) }
</script>


<template>
	<div class="bg-slate-50 border rounded-xl p-2 mb-2">
		<div class="flex items-center gap-2">
			<div class="font-medium">{{ props.item.title }}</div>
			<span v-if="props.item.fixed" class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 border">fijo</span>
			<div class="ml-auto text-xs text-slate-500">{{ props.item.duration_min }} min</div>
			<button class="text-xs text-red-600" @click="remove">Eliminar</button>
		</div>
		<div v-if="props.item.checklist?.length" class="mt-1 text-xs text-slate-600">
			<ul class="list-disc ml-5">
				<li v-for="c in props.item.checklist" :key="c">{{ c }}</li>
			</ul>
		</div>
	</div>
</template>
