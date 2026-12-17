/* =========================================================
   DAFTAR PRODUK NAWASENA PRIMA DIGITAL
   Ubah nama paket & harga di file ini saja. Tampilan pricelist
   dan form order akan otomatis mengikuti.
   Format tiap paket: ["Nama paket", "Harga"]
   ========================================================= */

const PAKET_DATA = {
  "Telkomsel": [
    ["Kuota 2GB / 30 Hari", "Rp25.000"],
    ["Kuota 5GB / 30 Hari", "Rp45.000"],
    ["Kuota 10GB / 30 Hari", "Rp75.000"],
    ["Kuota 15GB / 30 Hari", "Rp100.000"],
    ["Kuota 25GB / 30 Hari", "Rp140.000"],
    ["Kuota 50GB / 30 Hari", "Rp210.000"]
  ],
  "Indosat": [
    ["Kuota 3GB / 30 Hari", "Rp20.000"],
    ["Kuota 7GB / 30 Hari", "Rp35.000"],
    ["Kuota 15GB / 30 Hari", "Rp60.000"],
    ["Kuota 25GB / 30 Hari", "Rp85.000"],
    ["Kuota 40GB / 30 Hari", "Rp120.000"],
    ["Kuota 75GB / 30 Hari", "Rp180.000"]
  ],
  "XL": [
    ["Kuota 3GB / 30 Hari", "Rp22.000"],
    ["Kuota 6GB / 30 Hari", "Rp38.000"],
    ["Kuota 12GB / 30 Hari", "Rp65.000"],
    ["Kuota 20GB / 30 Hari", "Rp90.000"],
    ["Kuota 35GB / 30 Hari", "Rp125.000"],
    ["Kuota 60GB / 30 Hari", "Rp175.000"]
  ],
  "Axis": [
    ["Kuota 2GB / 30 Hari", "Rp15.000"],
    ["Kuota 5GB / 30 Hari", "Rp28.000"],
    ["Kuota 10GB / 30 Hari", "Rp45.000"],
    ["Kuota 20GB / 30 Hari", "Rp75.000"],
    ["Kuota 30GB / 30 Hari", "Rp100.000"],
    ["Kuota 50GB / 30 Hari", "Rp140.000"]
  ],
  "Three (Tri)": [
    ["Kuota 3GB / 30 Hari", "Rp18.000"],
    ["Kuota 6GB / 30 Hari", "Rp30.000"],
    ["Kuota 12GB / 30 Hari", "Rp50.000"],
    ["Kuota 25GB / 30 Hari", "Rp80.000"],
    ["Kuota 42GB / 30 Hari", "Rp115.000"],
    ["Kuota 65GB / 30 Hari", "Rp150.000"]
  ],
  "by.U": [
    ["Kuota 3GB / 30 Hari", "Rp17.000"],
    ["Kuota 6GB / 30 Hari", "Rp30.000"],
    ["Kuota 10GB / 30 Hari", "Rp45.000"],
    ["Kuota 20GB / 30 Hari", "Rp75.000"],
    ["Kuota 30GB / 30 Hari", "Rp100.000"],
    ["Kuota 50GB / 30 Hari", "Rp145.000"]
  ],
  "Smartfren": [
    ["Kuota 4GB / 30 Hari", "Rp20.000"],
    ["Kuota 8GB / 30 Hari", "Rp35.000"],
    ["Kuota 15GB / 30 Hari", "Rp60.000"],
    ["Kuota 30GB / 30 Hari", "Rp95.000"],
    ["Kuota 45GB / 30 Hari", "Rp125.000"],
    ["Kuota 70GB / 30 Hari", "Rp165.000"]
  ]
};

/* Harga e-wallet = nominal saldo + biaya admin */
const E_WALLET = {
  "DANA": [
    ["Saldo Rp10.000", "Rp11.500"],
    ["Saldo Rp20.000", "Rp21.500"],
    ["Saldo Rp25.000", "Rp26.500"],
    ["Saldo Rp50.000", "Rp51.500"],
    ["Saldo Rp100.000", "Rp101.500"],
    ["Saldo Rp200.000", "Rp201.500"],
    ["Saldo Rp500.000", "Rp501.500"]
  ],
  "OVO": [
    ["Saldo Rp10.000", "Rp11.500"],
    ["Saldo Rp20.000", "Rp21.500"],
    ["Saldo Rp25.000", "Rp26.500"],
    ["Saldo Rp50.000", "Rp51.500"],
    ["Saldo Rp100.000", "Rp101.500"],
    ["Saldo Rp200.000", "Rp201.500"],
    ["Saldo Rp500.000", "Rp501.500"]
  ],
  "GoPay": [
    ["Saldo Rp10.000", "Rp11.500"],
    ["Saldo Rp20.000", "Rp21.500"],
    ["Saldo Rp25.000", "Rp26.500"],
    ["Saldo Rp50.000", "Rp51.500"],
    ["Saldo Rp100.000", "Rp101.500"],
    ["Saldo Rp200.000", "Rp201.500"],
    ["Saldo Rp500.000", "Rp501.500"]
  ],
  "ShopeePay": [
    ["Saldo Rp10.000", "Rp11.500"],
    ["Saldo Rp20.000", "Rp21.500"],
    ["Saldo Rp25.000", "Rp26.500"],
    ["Saldo Rp50.000", "Rp51.500"],
    ["Saldo Rp100.000", "Rp101.500"],
    ["Saldo Rp200.000", "Rp201.500"],
    ["Saldo Rp500.000", "Rp501.500"]
  ]
};

/* Harga token = nominal token + biaya admin */
const TOKEN_PLN = [
  ["Token Rp20.000", "Rp22.500"],
  ["Token Rp50.000", "Rp52.500"],
  ["Token Rp100.000", "Rp102.500"],
  ["Token Rp200.000", "Rp202.500"],
  ["Token Rp500.000", "Rp502.500"],
  ["Token Rp1.000.000", "Rp1.002.500"]
];
