// scripts/upgrade.js
const { ethers, upgrades } = require("hardhat");

async function main() {
  const BitUSDTV2 = await ethers.getContractFactory("BitUSDTV2");
  const bitusdt = await upgrades.upgradeProxy("PROXY_ADDRESS", BitUSDTV2);
  
  console.log("BitUSDT upgraded");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});