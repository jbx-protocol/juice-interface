// Keep generated URLs, browser CSP and Next image patterns on the same host.
// A trailing DNS root dot resolves normally but changes the browser origin.
const configured = process.env.NEXT_PUBLIC_INFURA_IPFS_HOSTNAME?.trim().replace(
  /\.$/,
  '',
)
const OPEN_IPFS_GATEWAY_HOSTNAME = configured || 'gateway.pinata.cloud'
const IPFS_GATEWAY_HOSTNAMES = Array.from(
  new Set([OPEN_IPFS_GATEWAY_HOSTNAME, 'gateway.pinata.cloud', 'ipfs.io']),
)

module.exports = { OPEN_IPFS_GATEWAY_HOSTNAME, IPFS_GATEWAY_HOSTNAMES }
