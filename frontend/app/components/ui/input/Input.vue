<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { useVModel } from "@vueuse/core"
import { cn } from "@/lib/utils"

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes["class"]
  label?: string
  error?: string
  hint?: string
  id?: string
  type?: string
  placeholder?: string
  disabled?: boolean
}>()

const emits = defineEmits<{
  (e: "update:modelValue", payload: string | number): void
}>()

const modelValue = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
})
</script>

<template>
  <div class="grid w-full items-center gap-1.5">
    <label
      v-if="label"
      :for="id"
      class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
    >
      {{ label }}
    </label>
    <div class="relative flex items-center">
      <div v-if="$slots.left" class="absolute left-3 flex items-center text-muted-foreground">
        <slot name="left" />
      </div>
      <input
        :id="id"
        v-model="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="cn(
          'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
          $slots.left && 'pl-10',
          $slots.right && 'pr-10',
          error && 'border-destructive focus-visible:ring-destructive',
          props.class
        )"
      >
      <div v-if="$slots.right" class="absolute right-3 flex items-center text-muted-foreground">
        <slot name="right" />
      </div>
    </div>
    <p v-if="error" class="text-[0.8rem] font-medium text-destructive">
      {{ error }}
    </p>
    <p v-else-if="hint" class="text-[0.8rem] text-muted-foreground">
      {{ hint }}
    </p>
  </div>
</template>
