<template>
  <span class="prose-span" :style="mergedStyle" v-bind="attrs">
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  color?: string
  bg?: string
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | string
  weight?: string
  preset?: 'highlight' | 'code' | 'warn' | 'important' | 'success' | 'info' | 'accent' | 'ghost'
  colorPreset?: 'red' | 'orange' | 'amber' | 'yellow' | 'green' | 'teal' | 'cyan' | 'blue' | 'indigo' | 'purple' | 'pink' | 'slate' | 'zinc'
  bgPreset?: 'red' | 'orange' | 'amber' | 'yellow' | 'green' | 'teal' | 'cyan' | 'blue' | 'indigo' | 'purple' | 'pink' | 'slate' | 'zinc'
  tone?: 'faint' | 'muted' | 'normal' | 'strong'
  display?: 'inline' | 'inline-block' | 'block'
  align?: 'left' | 'center' | 'right'
  line?: 'tight' | 'normal' | 'relaxed'
  tracking?: string
  px?: string
  py?: string
  mt?: string
  mb?: string
  radius?: string
}>(), {
  color: '',
  bg: '',
  size: '',
  weight: '',
  preset: undefined,
  colorPreset: undefined,
  bgPreset: undefined,
  tone: 'normal',
  display: 'inline-block',
  align: undefined,
  line: undefined,
  tracking: '',
  px: '',
  py: '',
  mt: '',
  mb: '',
  radius: ''
})

const attrs = useAttrs()

const presetStyle = computed((): Record<string, string> => {
  switch (props.preset) {
    case 'highlight':
      return {
        background: 'linear-gradient(120deg, #ffd700 0%, #ffec8b 100%)',
        color: '#1a1a1a',
        padding: '2px 8px',
        borderRadius: '4px'
      }
    case 'code':
      return {
        background: 'rgba(59, 130, 246, 0.15)',
        color: '#2563eb',
        padding: '2px 8px',
        borderRadius: '4px',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
      }
    case 'warn':
      return {
        background: 'rgba(239, 68, 68, 0.15)',
        color: '#ef4444',
        padding: '2px 8px',
        borderRadius: '4px'
      }
    case 'important':
      return {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#ffffff',
        padding: '4px 12px',
        borderRadius: '6px',
        fontWeight: '600',
        fontSize: '0.875rem'
      }
    case 'success':
      return {
        background: '#22c55e',
        color: '#ffffff',
        padding: '4px 12px',
        borderRadius: '9999px',
        fontWeight: '600',
        fontSize: '0.75rem'
      }
    case 'info':
      return {
        background: 'rgba(14, 165, 233, 0.16)',
        color: '#0369a1',
        padding: '2px 8px',
        borderRadius: '6px',
        fontWeight: '500'
      }
    case 'accent':
      return {
        background: 'linear-gradient(135deg, rgba(59,130,246,.16) 0%, rgba(168,85,247,.16) 100%)',
        color: '#1d4ed8',
        padding: '2px 10px',
        borderRadius: '6px',
        fontWeight: '600'
      }
    case 'ghost':
      return {
        color: 'var(--text-dim)',
        borderBottom: '1px dashed rgba(148, 163, 184, 0.55)'
      }
    default:
      return {}
  }
})

const sizeMap: Record<string, string> = {
  xs: '0.6875rem',
  sm: '0.75rem',
  base: '1rem',
  lg: '1.25rem',
  xl: '1.5rem',
  '2xl': '2rem',
  '3xl': '2.25rem'
}

const colorPresetMap: Record<string, string> = {
  red: '#ef4444',
  orange: '#f97316',
  amber: '#f59e0b',
  yellow: '#eab308',
  green: '#22c55e',
  teal: '#14b8a6',
  cyan: '#06b6d4',
  blue: '#3b82f6',
  indigo: '#6366f1',
  purple: '#a855f7',
  pink: '#ec4899',
  slate: '#475569',
  zinc: '#52525b'
}

const bgPresetMap: Record<string, string> = {
  red: 'rgba(239,68,68,.16)',
  orange: 'rgba(249,115,22,.16)',
  amber: 'rgba(245,158,11,.18)',
  yellow: 'rgba(234,179,8,.2)',
  green: 'rgba(34,197,94,.16)',
  teal: 'rgba(20,184,166,.16)',
  cyan: 'rgba(6,182,212,.16)',
  blue: 'rgba(59,130,246,.16)',
  indigo: 'rgba(99,102,241,.16)',
  purple: 'rgba(168,85,247,.16)',
  pink: 'rgba(236,72,153,.16)',
  slate: 'rgba(71,85,105,.16)',
  zinc: 'rgba(82,82,91,.16)'
}

const toneMap: Record<string, string> = {
  faint: '0.56',
  muted: '0.78',
  normal: '1',
  strong: '1'
}

const lineMap: Record<string, string> = {
  tight: '1.25',
  normal: '1.55',
  relaxed: '1.9'
}

const mergedStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {
    ...presetStyle.value,
    display: props.display
  }

  if (props.display === 'block') {
    style.width = '100%'
  }

  if (props.align) style.textAlign = props.align

  const presetColor = props.colorPreset ? colorPresetMap[props.colorPreset] : undefined
  if (props.color) style.color = props.color
  else if (presetColor) style.color = presetColor

  const presetBg = props.bgPreset ? bgPresetMap[props.bgPreset] : undefined
  if (props.bg) style.background = props.bg
  else if (presetBg) style.background = presetBg

  if (props.weight) style.fontWeight = props.weight
  if (props.radius) style.borderRadius = props.radius
  if (props.tracking) style.letterSpacing = props.tracking
  const toneOpacity = toneMap[props.tone] ?? '1'
  style.opacity = toneOpacity

  if (props.line) {
    style.lineHeight = lineMap[props.line] || props.line
  }

  if (props.size) {
    style.fontSize = sizeMap[props.size] || props.size
  }

  const hasSpacing = props.px || props.py
  if (hasSpacing) {
    style.padding = `${props.py || '0'} ${props.px || '0'}`
  }

  if (props.mt) style.marginTop = props.mt
  if (props.mb) style.marginBottom = props.mb

  return style
})
</script>

<style scoped>
.prose-span {
  display: inline-block;
}
</style>

