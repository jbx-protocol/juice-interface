import {
  convertToV1CID,
  decodeEncodedIpfsUri,
  encodeIpfsUri,
  ethSucksGatewayUrl,
  ipfsGatewayUrl,
  ipfsUriToGatewayUrl,
  pinataToGatewayUrl,
} from '../ipfs'

const CID = 'QmNLei78zWmzUdbeRB3CiUfAizWUrbeeZh5K1rhAQKCh51'

describe('ipfs gateway urls', () => {
  // The gateway serves the subdomain form. Its path form
  // (`ipfs.banny.eth.sucks/ipfs/<cid>`) answers 410 Gone, which is what left
  // every project logo and NFT tier image broken.
  it('addresses eth.sucks by subdomain with a v1 CID', () => {
    expect(ethSucksGatewayUrl(CID)).toBe(`https://${convertToV1CID(CID)}.eth.sucks/`)
    expect(ethSucksGatewayUrl(CID)).not.toContain('/ipfs/')
  })

  it.each([
    `ipfs://${CID}/dir/logo.png`,
    `https://jbx.mypinata.cloud/ipfs/${CID}/dir/logo.png`,
  ])('routes the complete IPFS path to the configured gateway (%s)', uri => {
    expect(ipfsUriToGatewayUrl(uri)).toBe(ipfsGatewayUrl(`${CID}/dir/logo.png`))
  })

  it('canonicalizes a configured gateway with a trailing DNS dot', () => {
    const original = process.env.NEXT_PUBLIC_INFURA_IPFS_HOSTNAME
    try {
      process.env.NEXT_PUBLIC_INFURA_IPFS_HOSTNAME = 'gateway.pinata.cloud.'
      jest.isolateModules(() => {
        const { IPFS_GATEWAY_HOSTNAMES } = jest.requireActual('constants/ipfs')
        expect(IPFS_GATEWAY_HOSTNAMES).toEqual(['gateway.pinata.cloud', 'ipfs.io'])
      })
    } finally {
      if (original === undefined) {
        Reflect.deleteProperty(process.env, 'NEXT_PUBLIC_INFURA_IPFS_HOSTNAME')
      } else {
        process.env.NEXT_PUBLIC_INFURA_IPFS_HOSTNAME = original
      }
    }
  })

  it('handles an empty IPFS URI', () => {
    expect(ipfsUriToGatewayUrl('ipfs://')).toBe('')
  })

  it('leaves other urls alone', () => {
    expect(pinataToGatewayUrl('https://example.com/logo.png')).toBe(
      'https://example.com/logo.png',
    )
  })
})

describe('ipfs utilities', () => {
  describe('decodeEncodedIpfsUri', () => {
    it.each`
      encoded                                                                 | expectedDecoded
      ${'0x0000000000000000000000000000000000000000000000000000000000000000'} | ${'QmNLei78zWmzUdbeRB3CiUfAizWUrbeeZh5K1rhAQKCh51'}
    `(
      'returns "$expectedDecoded" when hex is "$encoded"',
      ({ encoded, expectedDecoded }) => {
        expect(decodeEncodedIpfsUri(encoded)).toBe(expectedDecoded)
      },
    )
  })

  describe('encodeIpfsUri', () => {
    it.each`
      encoded                                             | expectedEncoded
      ${'QmNLei78zWmzUdbeRB3CiUfAizWUrbeeZh5K1rhAQKCh51'} | ${'0x0000000000000000000000000000000000000000000000000000000000000000'}
    `(
      'returns "$expectedEncoded" when hex is "$encoded"',
      ({ encoded, expectedEncoded }) => {
        expect(encodeIpfsUri(encoded)).toBe(expectedEncoded)
      },
    )
  })
})
