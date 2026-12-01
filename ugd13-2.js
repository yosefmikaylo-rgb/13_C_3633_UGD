const lampu = {
    nyalakan(data) {
        console.log(`${this.nama} menyalakan lampu di ${data}.`)
    }
};

const kamera = {
    rekam(data) {
        console.log(`${this.nama}  merekam are ${data}`)
    }
};

const speaker = {
    putarMusik(data) {
        console.log(`${this.nama} memutar musik ${data}`)
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

class SmartHub {
    constructor(nama) {
        this.nama = nama;
    }
}

class LampuPintar {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(SmartHub, lampu, kamera, speaker);
applyCapabilities(LampuPintar, lampu)

function jalankanTugas(perangkat, tugas, data) {
    if (typeof perangkat[tugas] !== "function") {
        throw new Error(`${perangkat.nama} tidak mendukung ${tugas}`);
    }
    perangkat[tugas](data);
}

console.log("=== SMART HOME DEVICE ROUTER ===");

const smarthub = new SmartHub("SmartHub_3633");
const lampupintar = new LampuPintar("Lampu_3633");

try {
    jalankanTugas(smarthub, "nyalakan", "Ruang Tamu");
}   catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(smarthub, "rekam", "Teras");
}   catch (error) {
    console.log("[GAGAL} " + error.message);
}

try {
    jalankanTugas(lampupintar, "nyalakan", "Ruang Tamu");
}   catch (error) {
    console.log("{GAGAL} " + error.message)
}

try {
    jalankanTugas(lampupintar, "rekam", "Teras");
}   catch (error) {
    console.log("{GAGAL] " + error.message);
}

try {
    jalankanTugas(lampupintar, "putarMusik", "Lagu Santai");
}   catch (error) {
    console.log("[GAGAL] " + error.message)
}