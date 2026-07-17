/* ============================================================
   TYPED.JS — Hero Typing Animation
   ============================================================ */

new Typed('#typing', {
  strings: [
    'Data Analyst',
    'Machine Learning Enthusiast',
    'UI/UX Designer',
  ],
  typeSpeed: 55,
  backSpeed: 35,
  backDelay: 1400,
  loop: true,
});

/* ============================================================
   INTERSECTION OBSERVER — Reveal Sections on Scroll
   ============================================================ */

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ============================================================
   INTERSECTION OBSERVER — Animated Counter (Hero Stats)
   ============================================================ */

const counterElements = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target  = Number(counter.dataset.target);
      const step    = target / 80;
      let count     = 0;

      function update() {
        count += step;
        if (count < target) {
          counter.innerText = Math.floor(count);
          requestAnimationFrame(update);
        } else {
          counter.innerText = target;
        }
      }

      update();
      counterObserver.unobserve(counter); // run once
    });
  },
  { threshold: 0.5 }
);

counterElements.forEach((el) => counterObserver.observe(el));

/* ============================================================
   PARTICLE BACKGROUND — Canvas Animation
   ============================================================ */

const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');

const PARTICLE_COUNT  = 70;
const PARTICLE_COLOR  = 'rgba(96, 165, 250, 0.45)';
const PARTICLE_SHADOW = '#60a5fa';

let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.25,
      dy: (Math.random() - 0.5) * 0.25,
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    // Move
    p.x += p.dx;
    p.y += p.dy;

    // Bounce off edges
    if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    // Draw
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle   = PARTICLE_COLOR;
    ctx.shadowBlur  = 15;
    ctx.shadowColor = PARTICLE_SHADOW;
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

// Initialise
resizeCanvas();
createParticles();
animateParticles();

// Recreate on resize for correct bounds
window.addEventListener('resize', () => {
  resizeCanvas();
  createParticles();
});

/* ============================================================
   CHART.JS — Project Charts
   ============================================================ */

const accentColor = '#60a5fa';
const mutedFill   = 'rgba(96, 165, 250, 0.12)';
const mutedBar    = 'rgba(148, 163, 184, 0.25)';
const tickColor   = '#94a3b8';

// ======================
// CHART 1 — Rising Star Product Analysis
// ======================

new Chart(document.getElementById('chart1'), {
  type: 'line',

  data: {
    labels: [
      '2025-02-01','2025-02-03','2025-02-05','2025-02-07',
      '2025-02-09','2025-02-11','2025-02-13','2025-02-15',
      '2025-02-17','2025-02-19','2025-02-21','2025-02-23',
      '2025-02-25','2025-02-27','2025-03-01','2025-03-03'
    ],

    datasets: [

      {
        label:'Wajan Enamel Anti Lengket',
        data:[200000,350000,700000,950000,1200000,1500000,1800000,1900000,2200000,2400000,2500000,2700000,3000000,3050000,3200000,3400000],
        borderColor:'#14b8a6',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      },

      {
        label:'Sabun Cuci Cair 1.5L',
        data:[500000,900000,1500000,1900000,2300000,2600000,3000000,3400000,3900000,4500000,5000000,5300000,5600000,6000000,6300000,6100000],
        borderColor:'#f97316',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      },

      {
        label:'Beras Premium 5kg',
        data:[200000,400000,700000,900000,1200000,1400000,1600000,1800000,2000000,2400000,2800000,2900000,3100000,3500000,3400000,3000000],
        borderColor:'#94a3b8',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      },

      {
        label:'Minyak Goreng Refill 1L',
        data:[100000,300000,650000,850000,1100000,1350000,1600000,1800000,1850000,2200000,2550000,2700000,2900000,3200000,3500000,3600000],
        borderColor:'#ec4899',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      },

      {
        label:'Deodoran Spray',
        data:[1500000,800000,2700000,1000000,1900000,1200000,3000000,1700000,3700000,3600000,1200000,2400000,900000,2300000,1000000,3200000],
        borderColor:'#65a30d',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      },

      {
        label:'Kaos Kaki (3 Pasang)',
        data:[12700000,13200000,12900000,10200000,9900000,12400000,9800000,10800000,8900000,11600000,10800000,9500000,8100000,9800000,8000000,9200000],
        borderColor:'#eab308',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      },

      {
        label:'Teko Listrik',
        data:[9100000,10800000,9700000,10300000,9500000,7600000,8200000,7700000,7500000,6300000,7200000,5200000,6500000,5600000,5500000,5100000],
        borderColor:'#8b6b4f',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      },

      {
        label:'Kabel Data Fast Charge',
        data:[11500000,11500000,10200000,12000000,11000000,10100000,9800000,8600000,6700000,6600000,5600000,4900000,5000000,5100000,3600000,3300000],
        borderColor:'#64748b',
        tension:.35,
        pointRadius:2,
        borderWidth:2
      }

    ]
  },

  options: {
    responsive:true,
    maintainAspectRatio:false,

    plugins:{
      legend:{
        position:'right',
        labels:{
          color:'#94a3b8',
          boxWidth:18
        }
      }
    },

    scales:{
      x:{
        grid:{
          color:'rgba(255,255,255,.03)'
        },
        ticks:{
          color:'#94a3b8'
        }
      },

      y:{
        grid:{
          color:'rgba(255,255,255,.03)'
        },
        ticks:{
          color:'#94a3b8'
        }
      }
    },

    animation:{
      duration:2000
    }
  }
});

// ======================
// CHART 2 — Customer Acquisition Per Year
// ======================

new Chart(document.getElementById('chart2'), {
  type: 'bar',

  data: {
    labels: [
      '2013',
      '2014',
      '2015',
      '2016',
      '2017',
      '2018',
      '2019'
    ],

    datasets: [{
      label: 'Customer Acquisition',

      data: [
        1000,
        5000,
        11200,
        17600,
        31800,
        30300,
        3000
      ],

      backgroundColor:
        'rgba(94, 234, 212, .75)',

      borderColor:
        '#5eead4',

      borderWidth:1,
      borderRadius:10,
      hoverBackgroundColor:
        '#5eead4'
    }]
  },

  options: {
    responsive:true,
    maintainAspectRatio:false,

    plugins: {
      legend: {
        display:false
      }
    },

    scales: {

      x: {
        grid: {
          display:false
        },

        ticks: {
          color:'#94a3b8'
        }
      },

      y: {
        grid: {
          color:'rgba(255,255,255,.03)'
        },

        ticks: {
          color:'#94a3b8'
        },

        beginAtZero:true
      }
    },

    animation: {
      duration:1800
    }
  }
});

/* ======================
   PDF COVER - BERMUTU
====================== */

pdfjsLib.GlobalWorkerOptions.workerSrc =
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const pdfUrl = 'BERMUTU.pdf';

const pdfCanvas =
document.getElementById('chart4');

const pdfContext =
pdfCanvas.getContext('2d');

pdfjsLib.getDocument(pdfUrl).promise
.then(pdf => pdf.getPage(1))
.then(page => {

  // render lebih tajam (HD)
  const scale = 2.2;

  const viewport =
    page.getViewport({ scale });

  pdfCanvas.width =
    viewport.width;

  pdfCanvas.height =
    viewport.height;

  page.render({
    canvasContext: pdfContext,
    viewport: viewport
  });

})
.catch(err =>
  console.log('PDF gagal dimuat:', err)
);