import type { PlannerState } from '../types'


export const sampleState: PlannerState = {
	week_start: '2025-09-01',
	timezone: 'America/Bogota',
	blocks: [
		{ day:'Mon', period:'morning', items:[] },
		{ day:'Mon', period:'afternoon', items:[] },
		{ day:'Mon', period:'evening', items:[] },
		{ day:'Tue', period:'morning', items:[] },
		{ day:'Tue', period:'afternoon', items:[] },
		{ day:'Tue', period:'evening', items:[] },
		{ day:'Wed', period:'morning', items:[] },
		{ day:'Wed', period:'afternoon', items:[] },
		{ day:'Wed', period:'evening', items:[] },
		{ day:'Thu', period:'morning', items:[] },
		{ day:'Thu', period:'afternoon', items:[] },
		{ day:'Thu', period:'evening', items:[] },
		{ day:'Fri', period:'morning', items:[] },
		{ day:'Fri', period:'afternoon', items:[] },
		{ day:'Fri', period:'evening', items:[] },
		{ day:'Sat', period:'morning', items:[] },
		{ day:'Sat', period:'afternoon', items:[] },
		{ day:'Sat', period:'evening', items:[] },
		{ day:'Sun', period:'morning', items:[] },
		{ day:'Sun', period:'afternoon', items:[] },
		{ day:'Sun', period:'evening', items:[] }
	],
	habits: [
		{ name:'meditación', when:'morning', duration_min:15, days:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] }
	],
	goals: [ { name:'Proyecto personal', hours:5, priority:2 } ],
	hard_constraints: [ { type:'event', title:'Clase de meditación', dow:'Wed', start:'19:00', end:'20:00', location:'Centro' } ],
	soft_prefs: [ { rule:'calistenia', days:['Tue','Thu','Sat'], period:'morning' } ],
	notes: 'Preferencia por bloques y bici'
}
