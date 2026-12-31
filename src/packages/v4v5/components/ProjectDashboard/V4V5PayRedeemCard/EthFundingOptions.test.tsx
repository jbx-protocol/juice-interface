import { I18nProvider } from '@lingui/react'
import { i18n } from '@lingui/core'
import { render } from '@testing-library/react'

import { EthFundingOptions } from './EthFundingOptions'

const balance = { symbol: 'ETH', decimals: 18, formatted: '0.1' }
const shortfall = { chainId: 1, amount: 0.2, balance }

function options(props: React.ComponentProps<typeof EthFundingOptions>) {
  return (
    <I18nProvider i18n={i18n}>
      <EthFundingOptions {...props} />
    </I18nProvider>
  )
}

describe('ETH funding options', () => {
  it.each([
    { chainId: undefined },
    { chainId: 8453 },
    { chainId: 11155111 },
    { amount: 0 },
    { amount: 0.1 },
    { amount: 0.05 },
    { amount: NaN },
    { amount: Infinity },
    { balance: undefined },
    { balance: { ...balance, formatted: '' } },
    { balance: { ...balance, formatted: '0x00' } },
    { balance: { ...balance, symbol: 'WETH' } },
    { balance: { ...balance, decimals: 6 } },
  ])('hides the panel for %p', changes => {
    const { container } = render(options({ ...shortfall, ...changes }))
    expect(container.firstChild).toBeNull()
  })

  it('discloses fees and limits both links to the selected destination', () => {
    const { container, rerender } = render(options(shortfall))
    expect(container.querySelector('details')?.open).toBe(false)
    expect(container.textContent).toContain('Bitpont may earn fees')
    const links = Array.from(container.querySelectorAll('a'))
    expect(links.map(link => link.href)).toEqual([
      'https://www.bitpont.com/swap/ethereum/usdc/eth/#swap-workspace',
      'https://www.bitpont.com/bridge/base/usdc/ethereum/eth/#bridgeTicket',
      'https://www.bitpont.com/bridge/evm-56/usdc/ethereum/eth/#bridgeTicket',
    ])
    links.forEach(link => {
      expect(link.target).toBe('_blank')
      expect(link.rel).toBe('noopener noreferrer')
    })
    rerender(options({ ...shortfall, balance: { ...balance, formatted: '1' } }))
    expect(container.querySelector('details')).toBeNull()
  })

  it('also handles a confirmed zero ETH balance', () => {
    const { container } = render(
      options({ ...shortfall, balance: { ...balance, formatted: '0' } }),
    )
    expect(container.querySelectorAll('a')).toHaveLength(3)
  })
})
