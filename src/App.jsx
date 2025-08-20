import React, { useState } from 'react';
import * as bip32 from 'bip32';
import * as bip39 from 'bip39';
import * as bitcoin from 'bitcoinjs-lib';

const HDWallet = () => {
  const [mnemonic, setMnemonic] = useState('');
  const [address, setAddress] = useState('');
  const [privateKey, setPrivateKey] = useState('');

  const generateHDWallet = async () => {
    const mnemonic = bip39.generateMnemonic();
    setMnemonic(mnemonic);

    const seed = await bip39.mnemonicToSeed(mnemonic);
    const root = bip32.fromSeed(seed);

    // Deriving the first account (BIP44)
    const account = root.derivePath("m/44'/0'/0'/0/0");

    // Set the private key in WIF format
    setPrivateKey(account.toWIF());

    // Generate the Bitcoin address (P2PKH)
    const { address } = bitcoin.payments.p2pkh({ pubkey: account.publicKey });
    setAddress(address);
  };

  return (
    <div>
      <h2>Bitcoin Wallet</h2>
      <button onClick={generateHDWallet}>Create Wallet</button>
      <div>
        <p><strong>Mnemonic Seed :</strong> {mnemonic}</p>
        <p><strong>Bitcoin Address :</strong> {address}</p>
        <p><strong>Private Key :</strong> {privateKey}</p>
      </div>
    </div>
  );
};

export default HDWallet;
