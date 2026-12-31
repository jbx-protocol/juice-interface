import { Trans } from '@lingui/macro'

type Props = {
  chainId: number | undefined
  amount: number
  balance?: { symbol: string; decimals: number; formatted: string }
}

// These links only fund the contributor's wallet. Never include a project,
// beneficiary, amount, or account in a third-party URL.
export function EthFundingOptions({ chainId, amount, balance }: Props) {
  if (
    chainId !== 1 ||
    balance?.symbol !== 'ETH' ||
    balance.decimals !== 18 ||
    !balance.formatted ||
    !Number.isFinite(amount) ||
    !/^\d+(\.\d+)?$/.test(balance.formatted) ||
    amount <= Number(balance.formatted)
  ) {
    return null
  }

  return (
    <details className="mt-2 text-sm">
      <summary className="cursor-pointer">
        <Trans>Get ETH on Ethereum with USDC</Trans>
      </summary>
      <p className="my-2">
        <Trans>
          Fund your own wallet on Bitpont, then return to pay this project.
          Keep ETH for gas on the source network. Bitpont may earn fees.
        </Trans>
      </p>
      <a
        className="block underline"
        href="https://www.bitpont.com/swap/ethereum/usdc/eth/#swap-workspace"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Trans>Swap USDC on Ethereum</Trans>
      </a>
      <a
        className="block underline"
        href="https://www.bitpont.com/bridge/base/usdc/ethereum/eth/#bridgeTicket"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Trans>Bridge USDC from Base to ETH on Ethereum</Trans>
      </a>
      <a
        className="block underline"
        href="https://www.bitpont.com/bridge/evm-56/usdc/ethereum/eth/#bridgeTicket"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Trans>Bridge Binance-Peg USDC from BNB Smart Chain to ETH on Ethereum</Trans>
      </a>
    </details>
  )
}
