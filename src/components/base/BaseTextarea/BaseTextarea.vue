<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { SemanticColor } from '../../../tokens'

defineOptions({ inheritAttrs: false })

type TextareaVariant = 'filled' | 'outlined'

const props = withDefaults(
  defineProps<{
    modelValue?: string | null
    label?: string
    placeholder?: string
    hint?: string
    errorMessage?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    variant?: TextareaVariant
    color?: SemanticColor
    rows?: number
    autoGrow?: boolean
    autocomplete?: string
  }>(),
  {
    modelValue: '',
    label: '',
    placeholder: '',
    hint: '',
    errorMessage: '',
    disabled: false,
    readonly: false,
    required: false,
    variant: 'outlined',
    color: 'primary',
    rows: 2,
    autoGrow: false,
    autocomplete: 'off',
  }
)

const attrs = useAttrs()
const uid = useId()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | null): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
  (e: 'change', value: string | null): void
}>()

const passthroughAttrs = computed(() => {
  const allowed: Record<string, unknown> = {}

  Object.entries(attrs).forEach(([key, value]) => {
    if (key.startsWith('data-') || key.startsWith('aria-') || key === 'id' || key === 'class' || key === 'style' || key === 'name') {
      allowed[key] = value
    }
  })

  if (!allowed.id) {
    allowed.id = `dui-textarea-${uid}`
  }

  return allowed
})

const fieldId = computed(() => (passthroughAttrs.value.id as string) ?? `dui-textarea-${uid}`)

function handleUpdate(value: string | null) {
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
  <div class="dui-textarea">
    <label v-if="label" class="dui-field__label" :for="fieldId">
      {{ label }}
    </label>

    <v-textarea 
    auto-grow

    v-bind="passthroughAttrs" class="dui-textarea__input" :id="fieldId" :model-value="modelValue ?? ''"
      :placeholder="placeholder" :hint="hint" :persistent-hint="Boolean(hint)" :error="Boolean(errorMessage)"
      :error-messages="errorMessage || undefined" :disabled="disabled" :readonly="readonly" :required="required"
      :variant="variant" density="compact" :color="color" :rows="rows"
      :autocomplete="autocomplete" hide-details="auto" @update:model-value="handleUpdate" @focus="handleFocus"
      @blur="handleBlur">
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
    </v-textarea>
  </div>
</template>

<style scoped>
.dui-textarea {
  display: flex;
  flex-direction: column;
  gap: var(--dui-space-xxs, 4px);
  width: 100%;
}

.dui-textarea__input {
  width: 100%;
}

.dui-textarea__input :deep(.v-field) {
  margin: 0;
  border-radius: var(--dui-radius-sm);
  padding: 0 8px;
}

.dui-textarea__input :deep(textarea) {
  font-size: var(--dui-font-size-sm);
}

</style>
