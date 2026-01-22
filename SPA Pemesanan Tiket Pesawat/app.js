const app = document.getElementById("app");

const routes = {
    "/": "pages/Home/Home.html",
    "/Pesan_Tiket": "pages/Pesan_Tiket/Pesan_Tiket.html",
    "/Jadwal_Penerbangan": "pages/Jadwal_Penerbangan/Jadwal_Penerbangan.html",
    "/Pembayaran": "pages/Pembayaran/Pembayaran.html",
    "/Riwayat_Transaksi": "pages/Riwayat_Transaksi/Riwayat_Transaksi.html",
};

async function loadPage(path) {
    const route = routes[path] || routes["/"];
    const response = await fetch(route);
    const html = await response.text();
    app.innerHTML = html;
}

function router() {
    const hash = window.location.hash.replace("#", "") || "/";
    loadPage(hash);
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);
