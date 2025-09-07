<script setup lang="ts">
import { usePlanner } from '../store/planner'
import { ref } from 'vue'


const store = usePlanner()
const local = ref({ title:'', duration_min:60, fixed:false })


function save(){ store.modalItem = local.value as any; store.saveModalItem() }
function cancel(){ store.cancelModal() }
</script>


<template>
	<div v-if="store.modalItem !== null" class="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
		<div class="bg-white w-full max-w-md rounded-2xl p-4 shadow-lg">
			<h3 class="font-semibold mb-2">Nuevo ítem</h3>
			<div class="space-y-2">
				<label class="block text-sm">Título
					<input v-model="local.title" class="mt-1 w-full border rounded-xl px-2 py-1" placeholder="Focus: Voces de Sierra Morena" />
				</label>
				<label class="block text-sm">Duración (min)
					<input type="number" v-model.number="local.duration_min" class="mt-1 w-full border rounded-xl px-2 py-1" />
				</label>
				<label class="inline-flex items-center gap-2 text-sm">
					<input type="checkbox" v-model="local.fixed" /> Fijo
				</label>
			</div>
			<div class="mt-4 flex justify-end gap-2">
				<button class="px-3 py-1.5 rounded-xl border" @click="cancel">Cancelar</button>
				<button class="px-3 py-1.5 rounded-xl bg-black text-white" @click="save">Guardar</button>
			</div>
		</div>
	</div>
</template>
