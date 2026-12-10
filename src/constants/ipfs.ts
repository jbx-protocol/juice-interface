export { OPEN_IPFS_GATEWAY_HOSTNAME, IPFS_GATEWAY_HOSTNAMES } from './ipfsGateways'

export const INFURA_IPFS_API_BASE_URL = 'https://ipfs.infura.io:5001'

// Gets strings that start with 'ipfs'
export const IPFS_LINK_REGEX = new RegExp(
  /((?:ipfs?):\/\/(?:\w+:?\w*)?(?:\S+)(:\d+)?(?:\/|\/([\w#!:.?+=&%!\-/]))?)/gi,
)
