// Variable globale pour stocker la carte Leaflet
let map;
// Variable globale pour stocker les marqueurs de la carte
let markersGroup = L.layerGroup();
// Données complètes des prestataires (pour la liste et la carte)
const providersData = [
    { lat: 48.853, lng: 2.342, name: "Pharmacie Île St Louis", specialty: "Pharmacie", address: "8 Rue Jean Du Bellay 75004 Paris", open: true, closing: "20:00" },
    { lat: 48.847, lng: 2.345, name: "Pharmacie Bader", specialty: "Pharmacie", address: "10 Bd Saint Michel 75006 Paris", open: true, closing: "21:00" },
    { lat: 45.75, lng: 4.84, name: "Dr. Anne Dubois", specialty: "Médecin généraliste", address: "25 Rue du Parc, 69006 Lyon", open: true, closing: "18:00" },
    { lat: 43.60, lng: 1.44, name: "Cabinet Ophtalmo Sud", specialty: "Ophtalmologiste", address: "12 Avenue de Muret, 31300 Toulouse", open: false, closing: "Fermé" }
];


// ===========================================
// Gestion des Événements (Menu Burger & Filtres)
// ===========================================
document.addEventListener('DOMContentLoaded', function() {
    // 1. Menu Burger
    const menuToggle = document.querySelector('.menu-toggle');
    const doctorNav = document.querySelector('.doctor-nav');

    if (menuToggle && doctorNav) {
        menuToggle.addEventListener('click', function() {
            doctorNav.classList.toggle('active');
        });
        document.querySelectorAll('.doctor-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) doctorNav.classList.remove('active');
            });
        });
    }

    // 2. Initialisation de la carte et de la liste
    if (document.getElementById('teleconsultationMap')) {
        initMap();
        // Afficher tous les résultats par défaut au chargement
        updateResults("Médecin généraliste");
    }

    // 3. Gestion des filtres (boutons)
    const filterButtons = document.querySelectorAll('.pill-button');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer 'active' de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter 'active' au bouton cliqué
            this.classList.add('active');
            
            const specialty = this.textContent.trim();
            updateResults(specialty);
        });
    });
});


// ===========================================
// Fonctions de la Carte Leaflet
// ===========================================
function initMap() {
    // 1. Initialisation de la carte
    map = L.map('teleconsultationMap').setView([47.0, 2.0], 6); // Centré sur la France

    // 2. Ajout des tuiles OpenStreetMap
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    // Ajout du groupe de marqueurs à la carte
    markersGroup.addTo(map);
}

/**
 * Met à jour la carte et la liste des résultats en fonction de la spécialité sélectionnée.
 * @param {string} selectedSpecialty La spécialité à filtrer (ex: "Médecin généraliste").
 */
function updateResults(selectedSpecialty) {
    const resultsListContainer = document.querySelector('.results-list');
    resultsListContainer.innerHTML = ''; // Vider la liste actuelle
    markersGroup.clearLayers(); // Vider les marqueurs actuels de la carte
    
    let bounds = []; // Pour recentrer la carte

    // Filtrer les données
    const filteredProviders = providersData.filter(provider => 
        provider.specialty === selectedSpecialty
    );

    // Si aucun filtre n'est appliqué, afficher tout (ce qui ne devrait pas arriver avec les boutons 'pill')
    if (filteredProviders.length === 0) {
        resultsListContainer.innerHTML = '<p style="padding: 20px;">Aucun prestataire trouvé pour cette spécialité.</p>';
        return; 
    }

    // Boucle sur les prestataires filtrés pour la liste et la carte
    filteredProviders.forEach(provider => {
        
        // 1. Mise à jour de la carte (Marqueurs)
        const marker = L.marker([provider.lat, provider.lng]);
        marker.bindPopup(`<b>${provider.name}</b><br>${provider.specialty}`);
        markersGroup.addLayer(marker);
        
        bounds.push([provider.lat, provider.lng]);

        // 2. Mise à jour de la liste HTML (Création de la carte de résultat)
        
        const openStatus = provider.open 
            ? `<i class="fas fa-check-circle" style="color: var(--doctor-accent);"></i> <span>Ouvert | Ferme à ${provider.closing}</span>`
            : `<i class="fas fa-times-circle" style="color: var(--doctor-danger);"></i> <span>Fermé</span>`;

        const resultCardHTML = `
            <div class="result-card" data-specialty="${provider.specialty}">
                <h3>${provider.name}</h3>
                <div class="status">
                    ${openStatus}
                </div>
                <p class="address">${provider.address}</p>
                <div class="info-link">
                    <i class="fas fa-info-circle"></i>
                    <span>Plus d'informations</span>
                </div>
                
                <div class="actions">
                    <button class="action-button call-button">
                        <i class="fas fa-phone"></i> Appeler
                    </button>
                    <button class="action-button itinerary-button">
                        <i class="fas fa-map-marker-alt"></i> Itinéraire
                    </button>
                </div>
                <button class="appointment-button">
                    <i class="fas fa-calendar-check"></i> Rendez-vous
                </button>
            </div>
        `;
        resultsListContainer.insertAdjacentHTML('beforeend', resultCardHTML);
    });
    
    // Recentrer et zoomer la carte sur les marqueurs affichés
    if (bounds.length > 0) {
        map.fitBounds(bounds, {padding: [50, 50]});
    }
}