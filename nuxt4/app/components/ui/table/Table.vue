<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed } from "vue"
import { cn } from "@/lib/utils"

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  caption?: string
  striped?: boolean
  dense?: boolean
}>(), {
  striped: true,
  dense: false
})

const cellPad = computed(() => (props.dense ? 'p-2' : 'p-4'))
</script>

<template>
  <div class="relative w-full overflow-auto rounded-xl border">
    <table :class="cn('w-full caption-bottom text-sm', props.class)">
      <caption v-if="caption" class="mt-4 text-sm text-muted-foreground">
        {{ caption }}
      </caption>

      <thead class="bg-muted/50 font-medium text-muted-foreground [&_tr]:border-b">
        <tr>
          <slot name="head" :cellClass="cellPad" />
        </tr>
      </thead>

      <tbody class="[&_tr:last-child]:border-0">
        <slot name="body" :cellClass="cellPad" :striped="striped" />
      </tbody>
      
      <slot />
    </table>
  </div>
</template>
