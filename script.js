// ==========================================
// 1. CHART.JS INITIALIZATION (XAUUSD CHART)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById("marketChart").getContext("2d");

  // Membuat efek gradien untuk area di bawah garis grafik
  const gradient = ctx.createLinearGradient(0, 0, 0, 400);
  gradient.addColorStop(0, "rgba(59, 130, 246, 0.5)"); // Biru terang di atas
  gradient.addColorStop(1, "rgba(59, 130, 246, 0.0)"); // Transparan di bawah

  // Data simulasi pergerakan harga XAUUSD (Timeframe 1H)
  const xauusdData = [
    2335.5, 2338.2, 2334.1, 2340.0, 2342.5, 2339.8, 2345.1, 2343.2, 2348.5,
    2345.5,
  ];
  const timeLabels = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];

  // Konfigurasi Grafik
  const marketChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: timeLabels,
      datasets: [
        {
          label: "XAUUSD Price",
          data: xauusdData,
          borderColor: "#3b82f6", // Warna garis utama (Aksen Biru)
          backgroundColor: gradient, // Efek gradien
          borderWidth: 2,
          pointBackgroundColor: "#10b981", // Titik hijau
          pointBorderColor: "#ffffff",
          pointRadius: 3,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.4, // Membuat garis melengkung halus (spline)
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false, // Sembunyikan legenda standar
        },
        tooltip: {
          mode: "index",
          intersect: false,
          backgroundColor: "rgba(19, 24, 38, 0.9)",
          titleColor: "#8b9bb4",
          bodyColor: "#ffffff",
          borderColor: "#21293c",
          borderWidth: 1,
        },
      },
      scales: {
        x: {
          grid: {
            color: "rgba(255, 255, 255, 0.05)", // Garis vertikal samar
            drawBorder: false,
          },
          ticks: {
            color: "#8b9bb4",
            font: { size: 11 },
          },
        },
        y: {
          grid: {
            color: "rgba(255, 255, 255, 0.05)", // Garis horizontal samar
            drawBorder: false,
          },
          ticks: {
            color: "#8b9bb4",
            font: { size: 11 },
            callback: function (value) {
              return "$" + value; // Tambahkan simbol dollar di sumbu Y
            },
          },
        },
      },
      interaction: {
        mode: "nearest",
        axis: "x",
        intersect: false,
      },
    },
  });

  // ==========================================
  // 2. INTERAKTIVITAS DASHBOARD
  // ==========================================

  // Efek klik pada Watchlist Asset
  const assetItems = document.querySelectorAll(".asset-item");
  assetItems.forEach((item) => {
    item.addEventListener("click", function () {
      // Hapus class active dari semua item
      assetItems.forEach((el) => el.classList.remove("active"));
      // Tambahkan class active ke item yang diklik
      this.classList.add("active");
    });
  });

  // Simulasi eksekusi order Buy/Sell
  const btnBuy = document.querySelector(".btn-buy");
  const btnSell = document.querySelector(".btn-sell");

  function executeOrder(type) {
    const lotSize = document.querySelector(".lot-size input").value;
    const asset = document.querySelector(".asset-item.active h4").innerText;

    // Buat notifikasi sederhana
    alert(
      `EXECUTED: ${type} ${lotSize} Lot(s) of ${asset}.\nOrder sent to MetaTrader 5 server.`,
    );
  }

  btnBuy.addEventListener("click", () => executeOrder("BUY"));
  btnSell.addEventListener("click", () => executeOrder("SELL"));
});
