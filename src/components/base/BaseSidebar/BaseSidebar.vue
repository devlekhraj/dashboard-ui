<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '../BaseButton/BaseButton.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    position?: 'left' | 'right' | 'bottom' | 'top'
    width?: number | string
    temporary?: boolean
    hideHeader?: boolean
    hideFooter?: boolean
  }>(),
  {
    title: '',
    position: 'left', // standard for dashboard overlay sidebars
    width: 360,
    temporary: true,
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

function handleClose() {
  isOpen.value = false
}

function onUpdateModelValue(val: boolean) {
  isOpen.value = val
}
</script>

<template>
  <v-navigation-drawer
    :model-value="isOpen"
    @update:model-value="onUpdateModelValue"
    :location="position"
    :width="width"
    :temporary="temporary"
    class="dui-sidebar"
  >
    <div class="dui-sidebar__container">
      <!-- Header -->
      <div v-if="!hideHeader" class="dui-sidebar__header">
        <div class="dui-sidebar__header-content">
          <slot name="prepend"></slot>
          <slot name="title">
            <h3 v-if="title" class="dui-sidebar__title">{{ title }}</h3>
          </slot>
        </div>
        <BaseButton
          variant="text"
          aria-label="Close sidebar"
          class="dui-sidebar__close"
          @click="handleClose"
        >
          <v-icon size="24">mdi-close</v-icon>
        </BaseButton>
      </div>

      <!-- Body -->
      <div class="dui-sidebar__body">
        <slot></slot>
      </div>

      <!-- Footer -->
      <div v-if="!hideFooter" class="dui-sidebar__footer">
        <slot name="actions">
          <BaseButton variant="text" label="Close" @click="handleClose" />
        </slot>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<style scoped>
.dui-sidebar {
  background-color: var(--dui-color-surface, #ffffff);
  border: none !important;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.08); /* slight shadow for sidebars */
}

.dui-sidebar__container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.dui-sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--dui-space-xxs, 4px) var(--dui-space-xs, 8px) var(--dui-space-xxs, 4px) var(--dui-space-md, 16px);
  border-bottom: 1px solid var(--dui-color-border, #e0e0e0);
  background-color: var(--dui-color-surface, #ffffff);
  flex-shrink: 0;
  min-height: 56px;
}

.dui-sidebar__header-content {
  display: flex;
  align-items: center;
  gap: var(--dui-space-sm, 8px);
}

.dui-sidebar__title {
  margin: 0;
  font-weight: 600;
  font-size: var(--dui-font-size-sm, 0.875rem);
  color: var(--dui-color-text-primary, #2c3447);
  line-height: var(--dui-line-height-tight, 1.25);
}

.dui-sidebar__close {
  margin-left: auto;
  min-width: unset;
  padding: var(--dui-space-xs, 4px);
  height: auto;
}

.dui-sidebar__close :deep(.v-btn__content) {
  margin: 0;
}

.dui-sidebar__body {
  padding: var(--dui-space-lg, 24px);
  flex: 1 1 auto;
  overflow-y: auto;
  font-size: var(--dui-font-size-sm, 0.875rem);
  color: var(--dui-color-text-secondary, #4b5563);
}

.dui-sidebar__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--dui-space-sm, 8px);
  padding: var(--dui-space-xs, 4px) var(--dui-space-sm, 8px) var(--dui-space-xs, 4px) var(--dui-space-md, 16px);
  border-top: 1px solid var(--dui-color-border, #e0e0e0);
  background-color: var(--dui-color-surface-dim, #f9fafb);
  flex-shrink: 0;
  min-height: 56px;
}
</style>
