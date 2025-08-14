// Initialize map
var map = L.map('map').setView([53.3498, -6.2603], 13);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Bigger lifebuoy emoji for individual markers
var lifebuoyIcon = L.divIcon({
  html: "<div style='font-size:50px;'>🛟</div>", // bigger emoji
  className: '',
  iconSize: [50, 50],
  iconAnchor: [25, 50],
  popupAnchor: [0, -50]
});

// Custom cluster icon (lifebuoy)
var lifebuoyCluster = function(cluster) {
  return L.divIcon({
    html: `<div style="background:white;border:2px solid #EE1C25;border-radius:50%;width:70px;height:70px;display:flex;align-items:center;justify-content:center;font-size:36px;">
             🛟
           </div>
           <span style="position:absolute;top:0;right:0;background:#EE1C25;color:white;font-weight:bold;border-radius:50%;padding:2px 6px;font-size:0.9rem;">
             ${cluster.getChildCount()}
           </span>`,
    className: '',
    iconSize: [70, 70]
  });
};

// Marker cluster group
var markers = L.markerClusterGroup({
  iconCreateFunction: lifebuoyCluster
});

// Sample lifebuoy data
var lifebuoys = [
  { lat: 53.346, lng: -6.258, name: "Lifebuoy at River Liffey - Location 1" },
  { lat: 53.3475, lng: -6.262, name: "Lifebuoy near Ha'penny Bridge" },
  { lat: 53.350, lng: -6.267, name: "Lifebuoy at Boardwalk" }
];

// Add lifebuoy markers
lifebuoys.forEach(function(lb) {
  var marker = L.marker([lb.lat, lb.lng], { icon: lifebuoyIcon })
    .bindPopup(`<b>${lb.name}</b>`);
  markers.addLayer(marker);
});
map.addLayer(markers);

// Find My Location button
L.control.locate = function() {
  var control = L.control({position: 'topleft'});
  control.onAdd = function(map) {
    var btn = L.DomUtil.create('button', '');
    btn.innerHTML = '<span style="font-size:24px;">📍</span>'; // location cursor emoji
    btn.style.background = 'white';
    btn.style.border = 'none';
    btn.style.padding = '0.4rem 0.6rem';
    btn.style.borderRadius = '4px';
    btn.style.cursor = 'pointer';
    btn.onclick = function() {
      map.locate({setView: true, maxZoom: 16});
    };
    return btn;
  };
  return control;
};
L.control.locate().addTo(map);

// Location found event (no blue circle)
map.on('locationfound', function(e) {
  L.marker(e.latlng, { icon: L.divIcon({
      html: "<div style='font-size:36px;'>📍</div>",
      className: '',
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -36]
    }) 
  })
    .addTo(map)
    .bindPopup("You are here")
    .openPopup();
});

// Header shrink on scroll
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('shrink');
  } else {
    header.classList.remove('shrink');
  }
});

// Menu toggle
document.getElementById('menu-button').addEventListener('click', function() {
  document.getElementById('menu-dropdown').classList.toggle('show');
});

// Search functionality
document.getElementById('search').addEventListener('keydown', function(e){
  if (e.key === 'Enter') {
    var query = e.target.value;
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}`)
      .then(response => response.json())
      .then(data => {
        if (data.length > 0) {
          var loc = data[0];
          map.setView([loc.lat, loc.lon], 15);
        } else {
          alert('Location not found.');
        }
      });
  }
});

// Floating report button
var reportBtn = document.createElement("a");
reportBtn.id = "report-btn";
reportBtn.href = "https://watersafety.ie/ringbuoys/";
reportBtn.target = "_blank";
reportBtn.innerText = "Report Lifebuoy";
document.body.appendChild(reportBtn);
