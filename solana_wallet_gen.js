const fs = require('fs');
const path = require('path');
const web3 = require('@solana/web3.js');

const WALLET_FOLDER = path.join(__dirname, 'wallets');


if (!fs.existsSync(WALLET_FOLDER)) {
    fs.mkdirSync(WALLET_FOLDER);
}


function generateWallet() {
    const keypair = web3.Keypair.generate();
    const wallet = {
        publicKey: keypair.publicKey.toBase58(),
        secretKey: Buffer.from(keypair.secretKey).toString('hex')
    };
    
    
    const walletFile = path.join(WALLET_FOLDER, `${wallet.publicKey}.txt`);
    const walletData = `Public Key: ${wallet.publicKey}\nSecret Key: ${wallet.secretKey}`;
    fs.writeFileSync(walletFile, walletData);
    
    console.log(`Wallet saved to ${walletFile}`);
    return wallet;
}


function generateWallets(count = 1) {
    for (let i = 0; i < count; i++) {
        generateWallet();
    }
    console.log(`${count} Solana wallets generated and saved in '${WALLET_FOLDER}'`);
}

// choose how many
generateWallets(5);
