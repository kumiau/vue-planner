<script setup lang="ts">
import { computed } from 'vue'
import { usePlanner } from '../store/planner'
import DayColumn from './DayColumn.vue'
import Toolbar from './Toolbar.vue'
import { DAYS } from '../utils/time'


const store = usePlanner()
const days = computed(()=>DAYS)
</script>


<template>
	<div class="h-full flex flex-col">
		<Toolbar />
		<div class="grid grid-cols-7 gap-3 p-4">
			<DayColumn v-for="d in days" :key="d" :day="d" />
		</div>
	</div>
</template>
