/* =========================================================
   DAFTAR PRODUK PRIMA DIGITAL
   Ubah nama paket & harga di file ini saja. Tampilan pricelist
   dan form order akan otomatis mengikuti.
   Format tiap paket: ["Nama paket", "Harga"]
   Paket data dikelompokkan per operator, lalu per kategori
   (misalnya "Harian & Mingguan" dan "Bulanan (28 Hari)").
   ========================================================= */

/* Tampilkan atau sembunyikan produk di web (true = tampil, false = sembunyi) */
const TAMPILKAN = {
  ewallet: true,
  pln: true
};

/* Top up game */
const GAME = {
  "Free Fire": [
    ["5 Diamond", "Rp1.000"],
    ["12 Diamond", "Rp2.500"],
    ["50 Diamond", "Rp7.500"],
    ["70 Diamond", "Rp9.500"],
    ["140 Diamond", "Rp18.500"],
    ["210 Diamond", "Rp28.000"],
    ["355 Diamond", "Rp47.000"],
    ["500 Diamond", "Rp64.500"],
    ["720 Diamond", "Rp89.000"],
    ["1.450 Diamond", "Rp173.000"]
  ],
  "Mobile Legends": [
    ["5 Diamond", "Rp1.750"],
    ["11 Diamond", "Rp4.000"],
    ["22 Diamond", "Rp8.300"],
    ["28 Diamond", "Rp9.300"],
    ["44 Diamond", "Rp13.500"],
    ["56 Diamond", "Rp17.000"],
    ["70 Diamond", "Rp21.000"],
    ["100 Diamond", "Rp31.500"],
    ["112 Diamond", "Rp34.000"],
    ["170 Diamond", "Rp51.500"],
    ["200 Diamond", "Rp61.500"],
    ["222 Diamond", "Rp67.500"],
    ["250 Diamond", "Rp72.500"],
    ["284 Diamond", "Rp83.500"],
    ["300 Diamond", "Rp88.000"],
    ["350 Diamond", "Rp100.500"],
    ["355 Diamond", "Rp103.500"],
    ["408 Diamond", "Rp120.500"],
    ["500 Diamond", "Rp147.000"],
    ["568 Diamond", "Rp163.500"],
    ["875 Diamond", "Rp252.000"],
    ["966 Diamond", "Rp277.000"],
    ["1.000 Diamond", "Rp290.000"]
  ],
  "PUBG Mobile": [
    ["60 UC", "Rp16.782"],
    ["325 UC", "Rp83.758"],
    ["660 UC", "Rp167.416"],
    ["1.800 UC", "Rp418.760"],
    ["3.850 UC", "Rp837.421"],
    ["8.100 UC", "Rp1.675.828"]
  ],
  "Roblox": [
    ["Voucher Rp50.000", "Rp44.592"],
    ["Voucher Rp65.000", "Rp58.319"],
    ["Voucher Rp100.000", "Rp89.182"],
    ["Voucher Rp300.000", "Rp265.546"],
    ["Voucher Rp500.000", "Rp442.909"]
  ],
  "Honor of Kings": [
    ["240 Tokens", "Rp47.247"],
    ["400 Tokens", "Rp78.778"],
    ["560 Tokens", "Rp100.310"],
    ["800 Tokens (Bonus s/d 30)", "Rp147.285"],
    ["1.200 Tokens (Bonus s/d 45)", "Rp228.491"],
    ["2.400 Tokens (Bonus s/d 108)", "Rp466.569"],
    ["4.000 Tokens (Bonus s/d 180)", "Rp777.881"],
    ["8.000 Tokens (Bonus s/d 360)", "Rp1.508.149"]
  ]
};

/* Tata cara per produk (ditampilkan di bawah daftar harga). */
const TATA_CARA = {
  "Roblox": {
    judul: "Tata Cara Redeem Gift Card Roblox",
    langkah: [
      'Login akun Roblox anda (<a href="https://www.roblox.com/" target="_blank" rel="noopener">roblox.com</a>).',
      'Buka halaman <a href="https://www.roblox.com/gamecards/redeem" target="_blank" rel="noopener">roblox.com/gamecards/redeem</a>.',
      'Masukkan Kode PIN anda, lalu pilih <b>"Redeem"</b>.',
      'Buka halaman <a href="https://www.roblox.com/premium/membership" target="_blank" rel="noopener">roblox.com/premium/membership</a> (untuk membeli membership) atau <a href="https://www.roblox.com/upgrades/robux" target="_blank" rel="noopener">roblox.com/upgrades/robux</a> (untuk membeli Robux).',
      'Pilih produk yang anda inginkan (membership/Robux).',
      'Pilih <b>"Redeem Roblox Card"</b> lalu pilih <b>"Continue"</b>.',
      'Pilih <b>"Submit Order"</b>. Jangan memasukkan kembali kode PIN anda jika anda sudah melakukan redeem sebelumnya.'
    ]
  }
};

/* Promo harian otomatis (mengikuti hari & jam WIB).
   hari: Minggu, Senin, Selasa, Rabu, Kamis, Jumat, Sabtu
   kategori: "game", "data", "ewallet", "pln"
   Hapus satu baris promo untuk mematikannya. */
const PROMO = [
  { nama: "Promo Weekend", hari: ["Sabtu", "Minggu"], kategori: ["game"], diskon: 2 },
  { nama: "Promo Senin",   hari: ["Senin"],           kategori: ["data"], diskon: 2 }
];
const PROMO_BULATKAN = 100;   // harga promo dibulatkan ke bawah ke ratusan rupiah (di bawah Rp10.000: ke puluhan)

const PAKET_DATA = {
  "Telkomsel": {
    "Harian & Mingguan": [
      ["Telkomsel 1GB 1 Hari", "Rp15.000"],
      ["Telkomsel 1GB 3 Hari", "Rp17.000"],
      ["Telkomsel 3GB 1 Hari", "Rp18.000"],
      ["Telkomsel 3GB 3 Hari", "Rp23.000"],
      ["Telkomsel 3GB 5 Hari", "Rp24.000"],
      ["Telkomsel 2GB 7 Hari", "Rp21.000"],
      ["Telkomsel 3GB 7 Hari", "Rp23.000"],
      ["Telkomsel 5GB 7 Hari", "Rp32.000"],
      ["Telkomsel 7GB 7 Hari", "Rp35.000"],
      ["Telkomsel 10GB 7 Hari", "Rp55.000"]
    ],
    "Bulanan (28 Hari)": [
      ["Telkomsel 1GB 28 Hari", "Rp16.000"],
      ["Telkomsel 5GB 28 Hari", "Rp49.000"],
      ["Telkomsel 7GB 28 Hari", "Rp53.000"],
      ["Telkomsel 10GB 28 Hari", "Rp58.000"],
      ["Telkomsel 12GB 28 Hari", "Rp62.000"],
      ["Telkomsel 15GB 28 Hari", "Rp72.000"],
      ["Telkomsel 20GB 28 Hari", "Rp89.000"],
      ["Telkomsel 25GB 28 Hari", "Rp99.000"],
      ["Telkomsel 30GB 28 Hari", "Rp105.000"],
      ["Telkomsel 35GB 28 Hari", "Rp115.000"],
      ["Telkomsel 50GB 28 Hari", "Rp139.000"],
      ["Telkomsel 100GB 28 Hari", "Rp249.000"]
    ]
  },
  "Indosat": {
    "Harian & Mingguan": [
      ["Freedom 7GB 1 Hari", "Rp13.500"],
      ["Freedom 9GB 2 Hari", "Rp18.000"],
      ["Freedom 4GB 3 Hari", "Rp19.000"],
      ["Freedom 10GB 3 Hari", "Rp22.000"],
      ["Freedom 6GB 5 Hari", "Rp25.000"],
      ["Freedom 8GB 5 Hari", "Rp26.000"],
      ["Freedom 10GB 5 Hari", "Rp30.000"],
      ["Freedom 5GB 7 Hari", "Rp26.000"],
      ["Freedom 13GB 7 Hari", "Rp33.500"],
      ["Freedom 8GB 14 Hari", "Rp38.000"],
      ["Freedom 22GB 7 Hari", "Rp40.500"],
      ["Freedom 12GB 14 Hari", "Rp43.500"]
    ],
    "Bulanan (28 Hari)": [
      ["Freedom 7GB 28 Hari", "Rp34.500"],
      ["Freedom 9GB 28 Hari", "Rp42.000"],
      ["Freedom 10GB 28 Hari", "Rp43.000"],
      ["Freedom 15GB 28 Hari", "Rp52.000"],
      ["Freedom 16GB 28 Hari", "Rp54.000"],
      ["Freedom 22GB 28 Hari", "Rp60.000"],
      ["Freedom 28GB 28 Hari", "Rp64.000"],
      ["Freedom 30GB 28 Hari", "Rp77.000"],
      ["Freedom 36GB 28 Hari", "Rp80.000"],
      ["Freedom 40GB 28 Hari", "Rp84.000"],
      ["Freedom 66GB 28 Hari", "Rp103.000"],
      ["Freedom 100GB 28 Hari", "Rp123.000"],
      ["Freedom 150GB 28 Hari", "Rp165.000"]
    ]
  },
  "XL": {
    "Harian & Mingguan": [
      ["FlexMini 3GB 1 Hari", "Rp8.000"],
      ["FlexMini 10GB 1 Hari", "Rp9.000"],
      ["FlexMini 6GB 2 Hari", "Rp13.000"],
      ["FlexMini 4GB 3 Hari", "Rp12.500"],
      ["FlexMini 6GB 3 Hari", "Rp14.000"],
      ["FlexMini 4GB 7 Hari", "Rp21.000"],
      ["FlexMini 6GB 7 Hari", "Rp23.000"],
      ["FlexMini 7.5GB 7 Hari", "Rp24.000"]
    ],
    "Bulanan (28 Hari)": [
      ["FlexMax 7GB 28 Hari", "Rp36.000"],
      ["FlexMax 10GB 28 Hari", "Rp44.000"],
      ["FlexMax 15GB 28 Hari", "Rp49.000"],
      ["FlexMax 26GB 28 Hari", "Rp69.000"],
      ["FlexMax 28GB 28 Hari", "Rp70.000"],
      ["FlexMax 36GB 28 Hari", "Rp75.000"],
      ["FlexMax 40GB 28 Hari", "Rp79.000"],
      ["FlexMax 46GB 28 Hari", "Rp85.000"],
      ["FlexMax 50GB 28 Hari", "Rp88.000"],
      ["FlexMax 65GB 28 Hari", "Rp112.000"],
      ["FlexMax 100GB 28 Hari", "Rp130.000"],
      ["FlexMax 150GB 28 Hari", "Rp148.000"]
    ]
  },
  "Axis": {
    "Harian & Mingguan": [
      ["Aigo Mini 8GB 1 Hari", "Rp9.000"],
      ["Aigo Mini 10GB 1 Hari", "Rp9.500"],
      ["Aigo Mini 15GB 1 Hari", "Rp14.000"],
      ["Aigo Mini 7GB 2 Hari", "Rp11.000"],
      ["Aigo Mini 10GB 2 Hari", "Rp14.000"],
      ["Aigo Mini 7GB 3 Hari", "Rp13.000"],
      ["Aigo Mini 9GB 3 Hari", "Rp16.000"],
      ["Aigo Mini 7GB 5 Hari", "Rp15.500"],
      ["Aigo Mini 7.5GB 7 Hari", "Rp20.500"],
      ["Aigo Mini 10GB 5 Hari", "Rp18.500"],
      ["Aigo Mini 14GB 7 Hari", "Rp24.500"],
      ["Aigo Mini 12GB 14 Hari", "Rp34.500"]
    ],
    "Bulanan (28 Hari)": [
      ["Bronet 3GB 28 Hari", "Rp29.500"],
      ["Bronet 7GB 28 Hari", "Rp36.000"],
      ["Bronet 10GB 28 Hari", "Rp44.000"],
      ["Bronet 15GB 28 Hari", "Rp49.000"],
      ["Bronet 23GB 28 Hari", "Rp64.000"],
      ["Bronet 30GB 28 Hari", "Rp74.000"],
      ["Bronet 45GB 28 Hari", "Rp89.000"],
      ["Bronet 65GB 28 Hari", "Rp108.000"],
      ["Bronet 100GB 28 Hari", "Rp135.000"],
      ["Bronet 150GB 28 Hari", "Rp149.000"]
    ]
  },
  "Three (Tri)": {
    "Harian & Mingguan": [
      ["Happy 10GB 1 Hari", "Rp9.000"],
      ["Happy 7GB 2 Hari", "Rp13.000"],
      ["Happy 10GB 2 Hari", "Rp14.000"],
      ["Happy 6GB 3 Hari", "Rp14.500"],
      ["Happy 8GB 3 Hari", "Rp18.000"],
      ["Happy 11GB 3 Hari", "Rp19.000"],
      ["Happy 10GB 5 Hari", "Rp23.000"],
      ["Happy 11GB 5 Hari", "Rp24.000"],
      ["Happy 6GB 7 Hari", "Rp21.000"],
      ["Happy 12GB 5 Hari", "Rp24.500"],
      ["Happy 15GB 7 Hari", "Rp28.000"],
      ["Happy 8GB 14 Hari", "Rp29.000"]
    ],
    "Bulanan (28 Hari)": [
      ["Happy 7GB 28 Hari", "Rp39.000"],
      ["Happy 10GB 28 Hari", "Rp49.000"],
      ["Happy 15GB 28 Hari", "Rp56.000"],
      ["Happy 18GB 28 Hari", "Rp59.000"],
      ["Happy 22GB 28 Hari", "Rp68.000"],
      ["Happy 28GB 28 Hari", "Rp77.000"],
      ["Happy 30GB 28 Hari", "Rp79.000"],
      ["Happy 36GB 28 Hari", "Rp85.000"],
      ["Happy 45GB 28 Hari", "Rp95.000"],
      ["Happy 66GB 28 Hari", "Rp108.000"],
      ["Happy 100GB 28 Hari", "Rp130.000"],
      ["Happy 150GB 28 Hari", "Rp180.000"]
    ]
  },
  "by.U": {
    "Harian & Mingguan": [
      ["Jajan 10GB 1 Hari", "Rp9.000"],
      ["Jajan 6GB 3 Hari", "Rp13.000"],
      ["Jajan 7GB 2 Hari", "Rp12.000"],
      ["Jajan 8GB 3 Hari", "Rp14.000"],
      ["Jajan 10GB 5 Hari", "Rp18.000"],
      ["Jajan 13GB 5 Hari", "Rp20.500"],
      ["Jajan 10GB 7 Hari", "Rp21.000"],
      ["Jajan 14GB 7 Hari", "Rp23.000"],
      ["Jajan 7GB 14 Hari", "Rp30.000"],
      ["Jajan 12GB 14 Hari", "Rp29.000"]
    ],
    "Bulanan (28 Hari)": [
      ["Jajan 7GB 28 Hari", "Rp39.000"],
      ["Jajan 10GB 28 Hari", "Rp44.000"],
      ["Jajan 15GB 28 Hari", "Rp50.000"],
      ["Jajan 30GB 28 Hari", "Rp74.000"],
      ["Jajan 65GB 28 Hari", "Rp98.000"]
    ]
  },
  "Smartfren": {
    "Unlimited Nonstop": [
      ["Unlimited Nonstop 3GB 14 Hari", "Rp22.000"],
      ["Unlimited Nonstop 4GB 14 Hari", "Rp22.500"],
      ["Unlimited Nonstop 5GB 14 Hari", "Rp23.000"],
      ["Unlimited Nonstop 6GB 28 Hari", "Rp35.000"],
      ["Unlimited Nonstop 7GB 28 Hari", "Rp36.000"],
      ["Unlimited Nonstop 10GB 28 Hari", "Rp42.000"],
      ["Unlimited Nonstop 15GB 28 Hari", "Rp49.000"],
      ["Unlimited Nonstop 16GB 28 Hari", "Rp52.000"],
      ["Unlimited Nonstop 20GB 28 Hari", "Rp58.000"],
      ["Unlimited Nonstop 24GB 28 Hari", "Rp62.000"],
      ["Unlimited Nonstop 40GB 28 Hari", "Rp85.000"],
      ["Unlimited Nonstop 100GB 28 Hari", "Rp123.000"]
    ]
  }
};

/* Harga e-wallet = nominal saldo + biaya admin Rp3.000 */
const E_WALLET = {
  "DANA": [
    ["Saldo Rp10.000", "Rp13.000"],
    ["Saldo Rp20.000", "Rp23.000"],
    ["Saldo Rp25.000", "Rp28.000"],
    ["Saldo Rp50.000", "Rp53.000"],
    ["Saldo Rp100.000", "Rp103.000"],
    ["Saldo Rp200.000", "Rp203.000"],
    ["Saldo Rp500.000", "Rp503.000"]
  ],
  "OVO": [
    ["Saldo Rp10.000", "Rp13.000"],
    ["Saldo Rp20.000", "Rp23.000"],
    ["Saldo Rp25.000", "Rp28.000"],
    ["Saldo Rp50.000", "Rp53.000"],
    ["Saldo Rp100.000", "Rp103.000"],
    ["Saldo Rp200.000", "Rp203.000"],
    ["Saldo Rp500.000", "Rp503.000"]
  ],
  "GoPay": [
    ["Saldo Rp10.000", "Rp13.000"],
    ["Saldo Rp20.000", "Rp23.000"],
    ["Saldo Rp25.000", "Rp28.000"],
    ["Saldo Rp50.000", "Rp53.000"],
    ["Saldo Rp100.000", "Rp103.000"],
    ["Saldo Rp200.000", "Rp203.000"],
    ["Saldo Rp500.000", "Rp503.000"]
  ],
  "ShopeePay": [
    ["Saldo Rp10.000", "Rp13.000"],
    ["Saldo Rp20.000", "Rp23.000"],
    ["Saldo Rp25.000", "Rp28.000"],
    ["Saldo Rp50.000", "Rp53.000"],
    ["Saldo Rp100.000", "Rp103.000"],
    ["Saldo Rp200.000", "Rp203.000"],
    ["Saldo Rp500.000", "Rp503.000"]
  ]
};

/* Harga token = nominal token + biaya admin Rp3.500 */
const TOKEN_PLN = [
  ["Token Rp10.000", "Rp13.500"],
  ["Token Rp20.000", "Rp23.500"],
  ["Token Rp25.000", "Rp28.500"],
  ["Token Rp50.000", "Rp53.500"],
  ["Token Rp100.000", "Rp103.500"],
  ["Token Rp200.000", "Rp203.500"],
  ["Token Rp500.000", "Rp503.500"],
  ["Token Rp1.000.000", "Rp1.003.500"]
];
