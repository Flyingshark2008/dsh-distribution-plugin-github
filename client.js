window.__ModuleLoader__.load({
  id: 'dsh-distribution-demo',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'distributionDemo'
    const en = { badge: 'Distribution demo' }
    const zh = { badge: '分发示例' }

    function Badge({ t }) {
      const label = t('badge')
      return h('div', {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '1px 8px',
          border: 'none',
          borderRadius: 'var(--dsw-radius-sm)',
          background: 'transparent',
          color: 'var(--dsw-alias-label-tertiary)',
          font: 'inherit',
          fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
          lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
          whiteSpace: 'nowrap',
        },
      }, h('span', {
        style: {
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: 'var(--dsw-alias-separator-primary)',
          flex: '0 0 auto',
        },
      }), label)
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'distribution-demo: dictionaries')
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'distribution-demo',
          order: 5,
          locale: NS,
        }, Badge))
      },
    }
  },
})
