// contracts/BitUSDT.sol (수정 버전)
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/token/ERC20/ERC20Upgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";

contract BitUSDT is Initializable, ERC20Upgradeable, OwnableUpgradeable {
    uint256 public constant DECIMALS = 18;
    uint256 public constant PRICE = 1; // 1 BitUSDT = 1 USD (고정)
    
    mapping(address => bool) public minters;
    
    function initialize() public initializer {
        __ERC20_init("BitUSDT Stablecoin", "BitUSDT");
        __Ownable_init(msg.sender);
        
        // 초기 발행 (테스트용)
        _mint(msg.sender, 1000000 * 10**DECIMALS); // 100만 BitUSDT
    }
    
    // 무료 테스트 토큰 받기 (Faucet)
    function faucet() external {
        require(balanceOf(msg.sender) < 100 * 10**DECIMALS, "Already have enough");
        _mint(msg.sender, 100 * 10**DECIMALS); // 100 BitUSDT
    }
    
    // 포인트와 1:100 비율로 교환 (1000포인트 = 10 BitUSDT)
    function swapFromPoints(uint256 points) external {
        require(points >= 100, "Minimum 100 points");
        uint256 usdtAmount = (points * 10**DECIMALS) / 100;
        _mint(msg.sender, usdtAmount);
    }
    
    // 관리자 민팅
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}