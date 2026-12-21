<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"

interface SkeletonProps {
  class?: HTMLAttributes["class"]
  variant?: 'block' | 'text' | 'circle'
  lines?: number
}

const props = withDefaults(defineProps<SkeletonProps>(), {
  variant: 'block',
  lines: 1
})

const lineWidths = (idx: number) => {
  if (props.variant !== 'text') return 'w-full'
  const mod = idx % 3
  if (mod === 0) return 'w-11/12'
  if (mod === 1) return 'w-10/12'
  return 'w-8/12'
}
</script>

<template>
  <div :class="lines > 1 ? 'space-y-3' : ''">
    <div
      v-for="i in lines"
      :key="i"
      :class="cn(
        'animate-pulse bg-muted',
        variant === 'circle' ? 'rounded-full' : 'rounded-md',
        variant === 'text' ? ['h-3', lineWidths(i)] : 'h-5 w-full',
        props.class
      )"
    />
  </div>
</template>
