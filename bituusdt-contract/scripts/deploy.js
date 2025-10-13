// scripts/deploy.js
const { ethers, upgrades } = require("hardhat");

async function main() {
  const BitUSDT = await ethers.getContractFactory("BitUSDT");
  
  console.log("Deploying BitUSDT...");
  const bitusdt = await upgrades.deployProxy(BitUSDT, [], {
    initializer: "initialize",
  });
  
  await bitusdt.waitForDeployment();
  
  console.log("BitUSDT deployed to:", await bitusdt.getAddress());
  console.log("Save this address for frontend integration!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});