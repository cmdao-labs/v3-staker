// SPDX-License-Identifier: GPL-2.0-or-later
pragma solidity =0.7.6;
pragma abicoder v2;

import './interfaces/IUniswapV3Staker.sol';

contract KeyChecker {
    function compute(IUniswapV3Staker.IncentiveKey memory key) external pure returns (bytes32 incentiveId) {
        return keccak256(abi.encode(key));
    }
}
