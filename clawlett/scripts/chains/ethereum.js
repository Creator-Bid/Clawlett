/**
 * Ethereum Mainnet configuration
 */

export default {
    id: 'ethereum',
    name: 'Ethereum',
    chainId: 1,
    nativeToken: 'ETH',
    wrappedNative: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    rpc: 'https://eth.llamarpc.com',
    explorer: 'https://etherscan.io',
    minFunding: '0.002',

    contracts: {
        SafeProxyFactory: '0xa6B71E26C5e0845f74c812102Ca7114b6a896AB2',
        SafeSingletonL2: '0x3E5c63644E683549055b9Be8653de26E0B4CD36E',
        CompatibilityFallbackHandler: '0xf48f2B2d2a534e402487b3ee7C18c33Aec0Fe5e4',
        MultiSend: '0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761',
        RolesSingleton: '0x9646fDAD06d3e24444381f44362a3B0eB343D337',
        ModuleProxyFactory: '0x000000000000aDdB49795b0f9bA5BC298cDda236',
        ZodiacHelpers: '0xDB8E8a209f10ce2076CC7a39774da5F5CEEc014b',
        KyberSwapRouter: '0x6131B5fae19EA4f9D964eAc0408E4408b66337b5',
        IdentityRegistry: '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432',
    },

    verifiedTokens: {
        'ETH': '0x0000000000000000000000000000000000000000',
        'WETH': '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
        'USDC': '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
        'USDT': '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        'DAI': '0x6B175474E89094C44Da98b954EedeAC495271d0F',
        'WBTC': '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
        'LINK': '0x514910771AF9Ca656af840dff83E8264EcF986CA',
        'UNI': '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    },

    protectedSymbols: ['ETH', 'WETH', 'USDC', 'USDT', 'DAI', 'WBTC', 'LINK', 'UNI'],

    tokenAliases: {
        'ETHEREUM': 'ETH',
        'ETHER': 'ETH',
        'USD COIN': 'USDC',
        'TETHER': 'USDT',
        'WRAPPED BITCOIN': 'WBTC',
        'CHAINLINK': 'LINK',
        'UNISWAP': 'UNI',
    },

    kyberswap: {
        chain: 'ethereum',
        apiBase: 'https://aggregator-api.kyberswap.com',
    },

    cow: {
        apiBase: 'https://api.cow.fi/mainnet',
        settlement: '0x9008D19f58AAbD9eD0D60971565AA8510560ab41',
        vaultRelayer: '0xC92E8bdf79f0507f65a392b0ab4667716BFE0110',
    },

    trenches: null,
    cns: null,

    dexscreener: {
        chainId: 'ethereum',
    },
}
