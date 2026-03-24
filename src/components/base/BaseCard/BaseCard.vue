<script setup lang="ts">
import { computed, useAttrs } from 'vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    text?: string
    flat?: boolean
    outlined?: boolean
    elevation?: number | string
  }>(),
  {
    title: '',
    subtitle: '',
    text: '',
    flat: false,
    outlined: false,
  }
)

const attrs = useAttrs()

const passthroughAttrs = computed(() => {
  const allowed: Record<string, unknown> = {}

  Object.entries(attrs).forEach(([key, value]) => {
    if (key.startsWith('data-') || key.startsWith('aria-') || key === 'id' || key === 'class' || key === 'style') {
      allowed[key] = value
    }
  })

  return allowed
})

const isZeroElevation = computed(() => Number(props.elevation) === 0)

const cardClasses = computed(() => [
  'dui-card',
  {
    'dui-card--flat': props.flat || isZeroElevation.value,
    'dui-card--outlined': props.outlined,
  }
])
</script>

<template>
  <v-card
    v-bind="passthroughAttrs"
    :class="cardClasses"
    :flat="flat || outlined || isZeroElevation"
    :elevation="elevation"
    :variant="outlined ? 'outlined' : 'elevated'"
  >
    <!-- Header -->
    <div v-if="title || subtitle || $slots.header || $slots.title || $slots.subtitle || $slots['header-append']" class="dui-card__header">
      <slot name="header">
        <div class="dui-card__header-text">
          <slot name="title">
            <h3 v-if="title" class="dui-card__title">{{ title }}</h3>
          </slot>
          <slot name="subtitle">
            <p v-if="subtitle" class="dui-card__subtitle">{{ subtitle }}</p>
          </slot>
        </div>
        <div v-if="$slots['header-append']" class="dui-card__header-append">
          <slot name="header-append" />
        </div>
      </slot>
    </div>

    <!-- Body -->
    <div class="dui-card__body">
      <p v-if="text" class="dui-card__text">{{ text }}</p>
      <slot></slot>
    </div>

    <!-- Footer -->
    <div v-if="$slots.actions || $slots.footer" class="dui-card__footer">
      <slot name="footer">
        <slot name="actions"></slot>
      </slot>
    </div>
  </v-card>
</template>

<style scoped>
.dui-card {
  background-color: var(--dui-color-surface, #ffffff);
  border-radius: var(--dui-radius-sm, 10px);
  box-shadow: var(--dui-elevation-sm, 0 1px 2px rgba(15, 23, 42, 0.06));
  display: flex;
  flex-direction: column;
  border: 1px solid transparent;
}

.dui-card--flat {
  box-shadow: none;
}

.dui-card--outlined {
  box-shadow: none;
  border-color: var(--dui-color-border, #e2e8f0);
}

.dui-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--dui-space-md, 16px) var(--dui-space-lg, 24px);
  border-bottom: 1px solid var(--dui-color-border, #e2e8f0);
}

.dui-card__header-text {
  display: flex;
  flex-direction: column;
  gap: var(--dui-space-xxs, 4px);
}

.dui-card__title {
  margin: 0;
  font-weight: 600;
  font-size: var(--dui-font-size-md, 1rem);
  color: var(--dui-color-text-primary, #0f172a);
  line-height: var(--dui-line-height-tight, 1.25);
}

.dui-card__subtitle {
  margin: 0;
  font-size: var(--dui-font-size-sm, 0.875rem);
  color: var(--dui-color-muted, #64748b);
}

.dui-card__header-append {
  margin-left: var(--dui-space-md, 16px);
  display: flex;
  align-items: center;
  gap: var(--dui-space-sm, 8px);
}

.dui-card__body {
  padding: var(--dui-space-lg, 24px);
  flex: 1 1 auto;
}

.dui-card__text {
  margin: 0 0 var(--dui-space-md, 16px);
  font-size: var(--dui-font-size-sm, 0.875rem);
  color: var(--dui-color-muted, #64748b);
}

.dui-card__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--dui-space-sm, 8px);
  padding: var(--dui-space-md, 16px) var(--dui-space-lg, 24px);
  border-top: 1px solid var(--dui-color-border, #e2e8f0);
  border-bottom-left-radius: var(--dui-radius-sm, 10px);
  border-bottom-right-radius: var(--dui-radius-sm, 10px);
}
</style>
