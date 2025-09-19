const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Deploying contract with account:", deployer.address);

    const BEP20Token = await ethers.getContractFactory("BEP20Token");
    const token = await BEP20Token.deploy();
    await token.deployed();

    console.log("BEP20Token deployed to:", token.address);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });