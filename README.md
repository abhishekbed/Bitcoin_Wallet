# 🪙 Bitcoin HD Wallet Generator

A simple React application to generate **Bitcoin HD Wallets** using `bip39`, `bip32`, and `bitcoinjs-lib`.  
This app creates a **mnemonic seed phrase**, derives the first account using **BIP44 path `m/44'/0'/0'/0/0`**, and shows the **Bitcoin address** and **private key**.

---

## 🚀 Features

- Generate a **12-word mnemonic seed**.
- Derive the **first Bitcoin wallet address** (BIP44 standard).
- Export the **private key in WIF format**.
- Built with **React + bitcoinjs-lib + bip39 + bip32**.

---

## 🧑‍💻 Code Overview

Main component: **`HDWallet.js`**

```javascript
const account = root.derivePath("m/44'/0'/0'/0/0");
const { address } = bitcoin.payments.p2pkh({ pubkey: account.publicKey });
setAddress(address);
setPrivateKey(account.toWIF());
```

- **Mnemonic** → Generated using `bip39.generateMnemonic()`
- **Seed** → Derived from mnemonic with `bip39.mnemonicToSeed()`
- **HD Root Key** → Created with `bip32.fromSeed(seed)`
- **Address & Private Key** → Derived using **BIP44 path**

---

## 📚 Dependencies

- [bip39](https://github.com/bitcoinjs/bip39)
- [bip32](https://github.com/bitcoinjs/bip32)
- [bitcoinjs-lib](https://github.com/bitcoinjs/bitcoinjs-lib)
