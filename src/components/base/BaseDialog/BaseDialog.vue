<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '../BaseButton/BaseButton.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    persistent?: boolean
    maxWidth?: number | string
    fullscreen?: boolean
    scrollable?: boolean
    closeOnBackdrop?: boolean
    hideHeader?: boolean
    hideFooter?: boolean
  }>(),
  {
    title: '',
    persistent: false,
    maxWidth: 500,
    fullscreen: false,
    scrollable: false,
    closeOnBackdrop: true,
    hideHeader: false,
    hideFooter: false,
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'open'): void
  (e: 'close'): void
}>()

const isOpen = computed({
  get: () => props.modelValue,
  set: (val: boolean) => {
    emit('update:modelValue', val)
    if (val) {
      emit('open')
    } else {
      emit('close')
    }
  }
})

function handleOverlayClick() {
  if (props.closeOnBackdrop && !props.persistent) {
    isOpen.value = false
  }
}

function handleClose() {
  isOpen.value = false
}

// Ensure the dialog emits open/close directly when modelValue changes from outside
// Although setting `isOpen.value` locally also emits, `v-model` does it too.
function onUpdateModelValue(val: boolean) {
  isOpen.value = val
}
</script>

<template>
  <v-dialog
    :model-value="isOpen"
    @update:model-value="onUpdateModelValue"
    :persistent="persistent || !closeOnBackdrop"
    :max-width="maxWidth"
    :fullscreen="fullscreen"
    :scrollable="scrollable"
    @click:outside="handleOverlayClick"
    class="dui-dialog"
  >
    <v-card class="dui-dialog__card" :class="{ 'dui-dialog__card--fullscreen': fullscreen }">
      <!-- Header -->
      <div v-if="!hideHeader" class="dui-dialog__header">
        <div class="dui-dialog__header-content">
          <slot name="prepend"></slot>
          <slot name="title">
            <p v-if="title" class="dui-dialog__title">{{ title }}</p>
          </slot>
        </div>
        <BaseButton
          variant="text"
          aria-label="Close dialog"
          class="dui-dialog__close"
          @click="handleClose"
        >
          <v-icon size="24">mdi-close</v-icon>
        </BaseButton>
      </div>

      <!-- Body -->
      <v-card-text class="dui-dialog__body">
        <slot></slot>
      </v-card-text>

      <!-- Footer -->
      <div v-if="!hideFooter" class="dui-dialog__footer">
        <slot name="actions">
          <BaseButton variant="text" label="Close" @click="handleClose" />
        </slot>
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.dui-dialog__card {
  display: flex;
  flex-direction: column;
  background-color: var(--dui-color-surface, #ffffff05);
  border-radius: var(--dui-radius-sm, 12px);
  box-shadow: none;
  overflow: hidden;
}

.dui-dialog__card--fullscreen {
  border-radius: 0;
}

.dui-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--dui-space-xxs, 4px) var(--dui-space-xs, 8px);
  border-bottom: 1px solid var(--dui-color-border, #e0e0e0);
  background-color: var(--dui-color-surface, #ffffff);
}

.dui-dialog__header-content {
  display: flex;
  align-items: center;
  gap: var(--dui-space-sm, 8px);
}

.dui-dialog__title {
  margin: 0;
  font-weight: 600;
  font-size: var(--dui-font-size-sm, 0.875rem);
  color: var(--dui-color-text-primary, #2c3447);
  line-height: var(--dui-line-height-tight, 1.25);
}

.dui-dialog__close {
  margin-left: auto;
  min-width: unset;
  padding: var(--dui-space-xs, 4px);
  height: auto;
}

.dui-dialog__close :deep(.v-btn__content) {
  margin: 0;
}

.dui-dialog__body {
  padding: var(--dui-space-lg, 24px);
  flex: 1 1 auto;
  overflow-y: auto;
  font-size: var(--dui-font-size-sm, 0.875rem);
  color: var(--dui-color-text-secondary, #4b5563);
}

.dui-dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--dui-space-sm, 8px);
  padding: var(--dui-space-xs, 4px) var(--dui-space-sm, 8px);
  border-top: 1px solid var(--dui-color-border, #e0e0e0);
  background-color: var(--dui-color-surface-dim, #f9fafb);
}
</style>
