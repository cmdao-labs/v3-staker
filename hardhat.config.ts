import '@typechain/hardhat'
import '@nomiclabs/hardhat-ethers'
import '@nomiclabs/hardhat-waffle'
import '@nomiclabs/hardhat-etherscan'
import 'hardhat-contract-sizer'
import 'solidity-coverage'

import { HardhatUserConfig } from 'hardhat/config'
import { SolcUserConfig } from 'hardhat/types'

const DEFAULT_COMPILER_SETTINGS: SolcUserConfig = {
  version: '0.7.6',
  settings: {
    optimizer: {
      enabled: true,
      runs: 1_000_000,
    },
    metadata: {
      bytecodeHash: 'none',
    },
  },
}

if (process.env.RUN_COVERAGE == '1') {
  /**
   * Updates the default compiler settings when running coverage.
   *
   * See https://github.com/sc-forks/solidity-coverage/issues/417#issuecomment-730526466
   */
  console.info('Using coverage compiler settings')
  DEFAULT_COMPILER_SETTINGS.settings.details = {
    yul: true,
    yulDetails: {
      stackAllocation: true,
    },
  }
}

const config: HardhatUserConfig = {
  networks: {
    'jbc': { url: 'https://rpc-l1.jibchain.net' },
    'kub': { url: 'https://rpc.bitkubchain.io' },
    'tkub': { url: 'https://rpc-testnet.bitkubchain.io' },
    'tmonad': { url: 'https://testnet-rpc.monad.xyz' },
  },
  etherscan: {
    apiKey: {
      'jbc': 'empty',
      'kub': 'empty',
      'tkub': 'empty',
      'tmonad': 'empty'
    },
    customChains: [
      {
        network: "jbc",
        chainId: 8899,
        urls: {
          apiURL: "https://exp.jibchain.net/api",
          browserURL: "https://exp.jibchain.net"
        }
      },
      {
        network: "kub",
        chainId: 96,
        urls: {
          apiURL: "https://www.kubscan.com/api",
          browserURL: "https://www.kubscan.com"
        }
      },
      {
        network: "tkub",
        chainId: 25925,
        urls: {
          apiURL: "https://testnet.kubscan.com/api",
          browserURL: "https://www.kubscan.com"
        }
      },
      {
        network: "tmonad",
        chainId: 10143,
        urls: {
          apiURL: "https://api.socialscan.io/monad-testnet/v1/explorer/command_api/contract",
          browserURL: "https://testnet.monadexplorer.com"
        }
      }
    ]
  },
  solidity: {
    compilers: [DEFAULT_COMPILER_SETTINGS],
  },
  contractSizer: {
    alphaSort: false,
    disambiguatePaths: true,
    runOnCompile: false,
  },
}

if (process.env.ETHERSCAN_API_KEY) {
  config.etherscan = {
    // Your API key for Etherscan
    // Obtain one at https://etherscan.io/
    apiKey: process.env.ETHERSCAN_API_KEY,
  }
}

export default config
