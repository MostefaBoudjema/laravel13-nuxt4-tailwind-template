<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed } from "vue"
import { cn } from "@/lib/utils"

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  padded?: boolean
  variant?: 'default' | 'muted' | 'outline'
}>(), {
  padded: true,
  variant: 'default'
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'muted': return 'bg-muted border-none shadow-none'
    case 'outline': return 'bg-transparent border shadow-none'
    default: return 'bg-card text-card-foreground shadow-sm'
  }
})
</script>

<template>
  <div
    :class="cn(
      'rounded-xl border',
      variantClasses,
      padded && 'p-6',
      props.class
    )"
  >
    <div v-if="$slots.header" class="mb-4">
      <slot name="header" />
    </div>
    
    <div>
      <slot />
    </div>

    <div v-if="$slots.footer" class="mt-4">
      <slot name="footer" />
    </div>
  </div>
</template>
