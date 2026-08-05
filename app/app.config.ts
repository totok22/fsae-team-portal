export default defineAppConfig({
  ui: {
    // 与站点导航一致的品牌蓝（天蓝）
    colors: {
      primary: 'sky'
    },

    // 自定义 Prose 组件主题 - 接近 GitHub Markdown 的阅读样式
    prose: {
      callout: {
        slots: {
          base: [
            'group relative block my-5 rounded-md border border-s-4 px-4 py-3 text-sm/6',
            '[&_code]:text-xs/5 [&_pre]:bg-transparent',
            '[&>div]:my-2 [&_ul]:my-2 [&_ol]:my-2 [&>*]:last:!mb-0',
            '[&_ul]:ps-4.5 [&_ol]:ps-4.5 [&_li]:my-0'
          ],
          icon: 'size-5 shrink-0 align-sub me-2 inline-block',
          externalIcon: 'size-4 align-top absolute right-3 top-3 pointer-events-none'
        }
      },

      collapsible: {
        slots: {
          root: 'my-4 overflow-hidden rounded-md border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-200 dark:bg-white',
          trigger: [
            'group relative inline-flex w-full cursor-pointer items-center gap-2.5 rounded-none px-4 py-3',
            'text-sm font-semibold text-slate-900 hover:bg-sky-50 dark:text-slate-900 dark:hover:bg-sky-50',
            'focus-visible:ring-2 focus-visible:ring-primary focus:outline-none',
            'transition-colors duration-150'
          ],
          triggerIcon: 'size-4.5 shrink-0 text-sky-600 group-data-[state=open]:rotate-180 transition-transform duration-200',
          triggerLabel: 'truncate',
          content: 'border-t border-slate-200 px-4 pb-4 text-slate-700 *:first:mt-3 *:last:mb-0 *:my-1.5 dark:border-slate-200 dark:text-slate-700'
        }
      },

      steps: {
        base: 'my-5 flex flex-col gap-2.5 [counter-reset:step]',
        variants: {
          level: {
            '3': [
              '[&>h3]:[counter-increment:step]',
              '[&>h3]:relative',
              '[&>h3]:flex',
              '[&>h3]:items-center',
              '[&>h3]:gap-2.5',
              '[&>h3]:mb-0',
              '[&>h3]:mt-0',
              '[&>h3]:text-base',
              '[&>h3]:font-semibold',
              '[&>h3]:text-slate-900',
              'dark:[&>h3]:text-slate-900',
              '[&>h3]:before:content-[counter(step)]',
              '[&>h3]:before:flex',
              '[&>h3]:before:items-center',
              '[&>h3]:before:justify-center',
              '[&>h3]:before:shrink-0',
              '[&>h3]:before:size-6',
              '[&>h3]:before:rounded-full',
              '[&>h3]:before:border',
              '[&>h3]:before:border-sky-200',
              '[&>h3]:before:bg-sky-100',
              '[&>h3]:before:text-xs',
              '[&>h3]:before:font-semibold',
              '[&>h3]:before:text-sky-700',
              '[&>h3]:before:tabular-nums',
              'dark:[&>h3]:before:border-sky-200',
              'dark:[&>h3]:before:bg-sky-100',
              'dark:[&>h3]:before:text-sky-700',
              '[&>h3>a>span.absolute]:hidden',
              '[&>*:not(h3)]:ml-[34px]',
              '[&>*:not(h3)]:max-w-[calc(100%-34px)]',
              '[&>*:not(h3)]:my-0',
              '[&>p]:text-[15px]',
              '[&>p]:leading-6',
              '[&>p]:text-slate-700',
              'dark:[&>p]:text-slate-700'
            ].join(' ')
          }
        }
      },

      tabs: {
        slots: {
          root: 'my-5 gap-0 overflow-hidden rounded-md border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-200 dark:bg-white'
        }
      },

      tabsItem: {
        base: 'p-4 text-sm/6 text-slate-700 *:first:!mt-0 *:last:!mb-0 dark:text-slate-700'
      },

      card: {
        slots: {
          base: [
            'group relative my-5 block rounded-md border border-slate-200 bg-white p-4 sm:p-5',
            'text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-sky-300 hover:bg-sky-50/40',
            'dark:border-slate-200 dark:bg-white dark:text-slate-700 dark:hover:border-sky-300'
          ],
          icon: 'mb-2 block size-5 text-sky-600 dark:text-sky-600',
          title: 'text-base font-semibold text-slate-900 dark:text-slate-900',
          description: 'text-[15px] text-slate-600 *:first:mt-0 *:last:mb-0 *:my-1 dark:text-slate-600',
          externalIcon: 'absolute right-3 top-3 size-4 align-top text-sky-500/70 pointer-events-none'
        }
      },

      cardGroup: {
        base: 'my-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 *:my-0'
      },

      badge: {
        base: 'rounded-md border border-sky-200 bg-sky-50 font-medium text-sky-700 dark:border-sky-200 dark:bg-sky-50 dark:text-sky-700'
      },

      code: {
        base: 'inline rounded-md bg-[rgba(175,184,193,0.2)] px-1.5 py-0.5 font-mono text-[0.875em] text-slate-800'
      },

      pre: {
        slots: {
          root: 'group relative my-5',
          header: 'relative flex items-center gap-1.5 rounded-t-md border border-b-0 border-slate-200 bg-slate-50 px-4 py-2.5',
          filename: 'text-sm/6 text-slate-600',
          icon: 'size-4 shrink-0',
          copy: 'absolute right-[11px] top-[9px] transition lg:opacity-0 lg:group-hover:opacity-100',
          base: 'overflow-x-auto whitespace-pre rounded-md border border-slate-200 bg-[#f6f8fa] px-4 py-3.5 font-mono text-sm/6 text-slate-800 focus:outline-none'
        }
      },

      blockquote: {
        base: 'my-5 rounded-r-md border-s-4 border-sky-400 bg-sky-50/60 py-2 ps-4 pe-4 text-slate-700 [&>p]:my-2 [&>p]:leading-relaxed dark:border-sky-400 dark:bg-sky-50/60 dark:text-slate-700'
      },

      img: {
        slots: {
          base: 'w-full cursor-zoom-in rounded-md border border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition duration-200 hover:border-sky-300 hover:shadow-[0_10px_28px_rgba(14,116,144,0.14)] dark:border-slate-200',
          overlay: 'fixed inset-0 cursor-zoom-out bg-slate-950/85 backdrop-blur-md will-change-opacity',
          content: 'fixed inset-0 flex cursor-zoom-out items-center justify-center p-4 focus:outline-none sm:p-8',
          zoomedImage: 'h-auto max-h-[92vh] w-auto max-w-[94vw] select-none rounded-lg object-contain shadow-[0_24px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/10'
        }
      },

      h1: {
        slots: {
          base: 'mb-6 border-b border-slate-200 pb-3 text-3xl font-semibold leading-tight text-slate-950 scroll-mt-[calc(45px+var(--ui-header-height))] dark:border-slate-200 dark:text-slate-950 lg:scroll-mt-(--ui-header-height)'
        }
      },

      h2: {
        slots: {
          base: [
            'relative mt-8 mb-4 border-b border-slate-200 pb-2 text-2xl font-semibold leading-tight text-slate-950 scroll-mt-[calc(48px+45px+var(--ui-header-height))] lg:scroll-mt-[calc(48px+var(--ui-header-height))]',
            '[&>a]:focus-visible:outline-primary [&>a>code]:border-dashed hover:[&>a>code]:border-primary hover:[&>a>code]:text-primary',
            '[&>a>code]:transition-colors'
          ]
        }
      },

      h3: {
        slots: {
          base: [
            'relative mt-6 mb-2 text-xl font-semibold leading-tight text-slate-950 scroll-mt-[calc(32px+45px+var(--ui-header-height))] lg:scroll-mt-[calc(32px+var(--ui-header-height))]',
            '[&>a]:focus-visible:outline-primary [&>a>code]:border-dashed hover:[&>a>code]:border-primary hover:[&>a>code]:text-primary',
            '[&>a>code]:transition-colors'
          ]
        }
      },

      p: {
        base: 'my-3 text-pretty leading-7 text-slate-700'
      },

      hr: {
        base: 'my-8 border-t border-slate-200'
      },

      a: {
        base: [
          'font-medium text-[#0969da] underline-offset-2 hover:underline dark:text-[#58a6ff]',
          'focus-visible:outline-primary',
          'transition-colors'
        ]
      },

      table: {
        slots: {
          root: 'relative my-5 overflow-x-auto rounded-md border border-slate-200 bg-white',
          base: 'w-full border-collapse text-sm text-slate-700'
        }
      },

      thead: {
        base: 'bg-slate-50'
      },

      tr: {
        base: 'even:bg-slate-50/60'
      },

      th: {
        base: 'py-2.5 px-4 font-semibold text-sm text-slate-900 text-left border-b border-slate-200'
      },

      td: {
        base: 'py-2.5 px-4 text-sm border-b border-slate-100 [&_code]:text-xs/5 [&_p]:my-0 [&_p]:leading-6'
      },

      ul: {
        base: 'my-3 list-disc ps-6 marker:text-sky-500 [&_ul]:marker:text-sky-400'
      },

      ol: {
        base: 'my-3 list-decimal ps-6 marker:text-sky-600 [&_ol]:marker:text-sky-500'
      },

      li: {
        base: 'my-0.5 ps-1 leading-7 text-slate-700 [&>ul]:my-0'
      }
    }
  }
})
