<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { SemanticColor } from '../../../tokens'

defineOptions({ inheritAttrs: false })

type SelectVariant = 'filled' | 'outlined'
type SelectItem = { label: string; value: unknown } | string

const props = withDefaults(
  defineProps<{
    modelValue?: unknown | null
    label?: string
    placeholder?: string
    hint?: string
    errorMessage?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    variant?: SelectVariant
    color?: SemanticColor
    clearable?: boolean
    items?: SelectItem[]
  }>(),
  {
    label: '',
    placeholder: '',
    hint: '',
    errorMessage: '',
    disabled: false,
    readonly: false,
    required: false,
    variant: 'outlined',
    color: 'primary',
    clearable: false,
    items: () => [],
  }
)

const attrs = useAttrs()
const uid = useId()

const emit = defineEmits<{
  (e: 'update:modelValue', value: unknown | null): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
  (e: 'change', value: unknown | null): void
}>()

const normalizedItems = computed(() =>
  props.items.map(item =>
    typeof item === 'string' ? { title: item, value: item } : { title: item.label, value: item.value }
  )
)

const passthroughAttrs = computed(() => {
  const allowed: Record<string, unknown> = {}

  Object.entries(attrs).forEach(([key, value]) => {
    if (key.startsWith('data-') || key.startsWith('aria-') || key === 'id' || key === 'class' || key === 'style' || key === 'name') {
      allowed[key] = value
    }
  })

  if (!allowed.id) {
    allowed.id = `dui-select-${uid}`
  }

  return allowed
})

const fieldId = computed(() => (passthroughAttrs.value.id as string) ?? `dui-select-${uid}`)

function handleUpdate(value: unknown | null) {
  emit('update:modelValue', value)
  emit('change', value)
}

function handleFocus(event: FocusEvent) {
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  emit('blur', event)
}
</script>

<template>
  <div class="dui-select">
    <label v-if="label" class="dui-field__label" :for="fieldId">
      {{ label }}
    </label>

    <v-select v-bind="passthroughAttrs" class="dui-select__input" :id="fieldId" :model-value="modelValue"
      :items="normalizedItems" item-title="title" item-value="value" :placeholder="placeholder" :hint="hint"
      :persistent-hint="Boolean(hint)" :error="Boolean(errorMessage)" :error-messages="errorMessage || undefined"
      :disabled="disabled" :readonly="readonly" :required="required" :variant="variant" density="compact" :color="color"
      :clearable="clearable" :menu-props="{ transition: false, class: 'dui-select__menu', eager: true }"
      hide-details="auto" @update:model-value="handleUpdate" @focus="handleFocus" @blur="handleBlur">
      <template #prepend>
        <slot name="prepend" />
      </template>
      <template #append>
        <slot name="append" />
      </template>
      <template #append-inner>
        <slot name="append-inner" />
      </template>
      <template #prepend-inner>
        <slot name="prepend-inner" />
      </template>
    </v-select>
  </div>
</template>

<style scoped>
.dui-select {
  display: flex;
  flex-direction: column;
  gap: var(--dui-space-xxs, 4px);
  width: 100%;
}

.dui-select__input {
  width: 100%;
}

.dui-select__input :deep(.v-field) {
  margin: 0;
  border-radius: var(--dui-radius-sm);
  padding: 0 8px;
}

.dui-select__input :deep(.v-field__input) {
  align-items: center;
  min-height: 40px;
  padding-top: 9px;
}

.dui-select__input :deep(input) {
  font-size: var(--dui-font-size-sm);
}


:deep(.dui-select__menu) {
  box-shadow: none !important;
}

:deep(.dui-select__menu .v-list) {
  padding-block: 4px;
}

:deep(.dui-select__menu .v-list-item) {
  min-height: auto;
  padding-block: 8px;
  padding-inline: 12px;
}

:deep(.dui-select__menu .v-list-item-title) {
  font-size: var(--dui-font-size-sm);
}
</style>
