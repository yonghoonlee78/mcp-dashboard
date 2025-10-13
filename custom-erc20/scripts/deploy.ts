import { ethers } from "hardhat";
import * as dotenv from "dotenv";
dotenv.config();

async function main() {
  console.log("📦 환경 변수 확인");
  console.log("RPC_URL:", process.env.RPC_URL);
  console.log("PRIVATE_KEY:", process.env.PRIVATE_KEY);

  const [deployer] = await ethers.getSigners();
  console.log(`🚀 Deploying with: ${deployer.address}`);

  const initialSupply = ethers.parseEther("10000");
  const factory = await ethers.getContractFactory("CustomERC20");
  const contract = await factory.deploy(initialSupply);
  await contract.waitForDeployment();

  console.log(`✅ Token deployed to: ${contract.target}`);
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exitCode = 1;
});
