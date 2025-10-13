// scripts/testERC20.ts
import { ethers } from "hardhat";
import * as dotenv from "dotenv";
dotenv.config();

async function main() {
  console.log("📦 환경 변수 확인");
  console.log("RPC_URL:", process.env.RPC_URL);
  console.log("PRIVATE_KEY:", process.env.PRIVATE_KEY);
  console.log("PRIVATE_KEY_RECIPIENT:", process.env.PRIVATE_KEY_RECIPIENT);

  const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

  const deployer = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);
  const recipient = new ethers.Wallet(process.env.PRIVATE_KEY_RECIPIENT!, provider);

  const tokenAddress = "0x9A0751d959f243DD07f0CEe377E77C597F576077"; // 배포된 토큰 주소
  const abi = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address) view returns (uint256)",
    "function transfer(address,uint256) returns (bool)",
    "function approve(address,uint256) returns (bool)",
    "function allowance(address,address) view returns (uint256)",
    "function transferFrom(address,address,uint256) returns (bool)"
  ];

  const depsToken = new ethers.Contract(tokenAddress, abi, deployer);

  console.log("\n✅ 컨트랙트 기본 정보");
  const name = await depsToken.name();
  const symbol = await depsToken.symbol();
  const decimals = await depsToken.decimals();
  const totalSupply = await depsToken.totalSupply();

  console.log(`이름: ${name}, 심볼: ${symbol}, 소수점: ${decimals}`);
  console.log(`총 발행량: ${ethers.formatEther(totalSupply)} ${symbol}`);

  console.log("\n🚀 Step 1: transfer 100 tokens to recipient");
  const amount = ethers.parseUnits("100", decimals);
  const tx1 = await depsToken.transfer(recipient.address, amount);
  await tx1.wait();
  console.log(`✅ 전송 성공: ${amount.toString()} tokens`);

  const balanceRecipient = await depsToken.balanceOf(recipient.address);
  console.log(`👛 recipient 잔액: ${ethers.formatUnits(balanceRecipient, decimals)} ${symbol}`);

  console.log("\n📝 Step 2: approve 50 tokens to recipient");
  const approveAmount = ethers.parseUnits("50", decimals);
  const tx2 = await depsToken.approve(recipient.address, approveAmount);
  await tx2.wait();
  console.log(`✅ 승인 완료: ${approveAmount.toString()} tokens`);

  const allowance = await depsToken.allowance(deployer.address, recipient.address);
  console.log(`🔍 allowance 확인: ${ethers.formatUnits(allowance, decimals)} ${symbol}`);

  console.log("\n🤝 Step 3: recipient가 transferFrom으로 전송");
  const depsTokenRecipient = depsToken.connect(recipient);
  try {
    const tx3 = await depsTokenRecipient.transferFrom(deployer.address, recipient.address, approveAmount);
    await tx3.wait();
    console.log(`✅ transferFrom 성공: ${ethers.formatUnits(approveAmount, decimals)} ${symbol}`);
  } catch (err: any) {
    console.error("❌ transferFrom 실패:", err.message);
  }

  const finalBal = await depsToken.balanceOf(recipient.address);
  console.log(`👛 recipient 최종 잔액: ${ethers.formatUnits(finalBal, decimals)} ${symbol}`);
}

main().catch((err) => {
  console.error("스크립트 실행 중 에러:", err);
});
