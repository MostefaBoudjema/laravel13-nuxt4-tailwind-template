<script setup lang="ts">
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  modelValue: boolean
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeOnBackdrop?: boolean
  closeOnEsc?: boolean
  showClose?: boolean
}>(), {
  size: 'md',
  closeOnBackdrop: true,
  closeOnEsc: true,
  showClose: true
})

const emit = defineEmits(['update:modelValue', 'close'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const sizeClasses = {
  sm: 'sm:max-w-[425px]',
  md: 'sm:max-w-[600px]',
  lg: 'sm:max-w-[800px]',
  xl: 'sm:max-w-[1000px]'
}
</script>

<template>
  <Dialog :open="isOpen" @update:open="(val) => { isOpen = val; if(!val) emit('close') }">
    <DialogContent 
      :class="sizeClasses[size]" 
      :close-on-interact-outside="closeOnBackdrop"
      :close-on-escape="closeOnEsc"
      :show-close="showClose"
    >
      <DialogHeader v-if="title || $slots.header || description">
        <DialogTitle v-if="title || $slots.header">
          <slot name="header">{{ title }}</slot>
        </DialogTitle>
        <DialogDescription v-if="description">
          {{ description }}
        </DialogDescription>
      </DialogHeader>

      <slot />

      <DialogFooter v-if="$slots.footer">
        <slot name="footer" />
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
