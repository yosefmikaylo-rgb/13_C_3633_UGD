class GatewayPembayaran {
    bayar (kode, jumlah) {
        throw new Error("Method bayar() wajib  diimplementasikan!");
    }
}

class TransferBank extends GatewayPembayaran {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    bayar(kode, jumlah) {
        console.log(`[BANK] ${this.nama} memproses ${kode} sebesar RP ${jumlah}`);
    }
}

class EWallet extends GatewayPembayaran {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    bayar(kode, jumlah) {
        console.log(`[EWALLET] ${this.nama} memproses ${kode} sebesar RP ${jumlah}`);
    }
}

class gatewayRusak extends GatewayPembayaran {
    constructor(nama) {
        super();
        this.nama = nama;
    }
}

class LayananTiket {
    constructor(gateway) {
        LayananTiket.validasi(gateway);
        this.gateway = gateway;
    }

    static validasi(gateway) {
        if (!(gateway instanceof GatewayPembayaran)) {
            throw new  Error("Gateway harus turunan GatewayPembayaran")
        }
    }

    gantiGateway(gatewayBaru) {
        LayananTiket.validasi(gatewayBaru);
        this.gateway = gatewayBaru;
        console.log(`[INFO] Gateway diganti ke ${this.gateway.nama}.`);
    }

    pesanTiket(kodeTiket, harga) {
        console.log(`[TIKET] ${kodeTiket} berhasil dipesan`);
        this.gateway.bayar(kodeTiket, harga);
    }
}

console.log("=== TICKET CHECKOUT PAYMENT SERVICE ===")

let layanan;

try {
    const bank = new TransferBank("Bank_3633");
    layanan = new LayananTiket(bank);
    layanan.pesanTiket("TKT-01", 150000);
}   catch (error) {
    console.log("[GAGAL] " + error,message);
}

try {
    const ewallet = new EWallet ("EWallet_3633");
    layanan.gantiGateway(ewallet);
    layanan.pesanTiket("TKT-02", 275000);
}   catch (error) {
    console.log("[GAGAL] " + error.message)
}

try {
    const GateWayRusak = new gatewayRusak("Gateway_3633");
    layanan.gantiGateway(GateWayRusak);
    layanan.pesanTiket("TKT-03", 90000);
}   catch (error) {
    console.log("[GAGAL " + error.message)
}

try {
    const objekBiasa = { bayar() {} };
    const layananInvalid = new LayananTiket(objekBiasa);
    layananInvalid.pesanTiket("TKT-04", 100000);
}   catch (error) {
    console.log("GAGAL " + error.message);
}