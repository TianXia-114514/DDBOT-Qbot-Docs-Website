<script setup>
import { computed } from 'vue'
import { iconSvg } from '../utils/icons.js'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 18 },
})

const markup = computed(() => iconSvg(props.name))
</script>

<template>
  <span class="icon-wrap" :style="{ width: `${size}px`, height: `${size}px` }" v-html="markup" />
</template>
