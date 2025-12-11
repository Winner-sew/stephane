// Configuration de la base de données
const API_BASE_URL = 'http://localhost:3000/api'; // Remplacez par l'URL de votre API

// Variables globales
let currentPatientId = null;
let patientData = {};

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Récupérer l'ID du patient depuis l'URL ou le localStorage
    const urlParams = new URLSearchParams(window.location.search);
    currentPatientId = urlParams.get('patientId') || localStorage.getItem('patientId') || 'PAT-2025-OKEMBA';
    
    // Charger les données du patient
    chargerDonneesPatient();
    
    // Navigation sidebar
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    const contentSections = document.querySelectorAll('.content-section');
    
    sidebarItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Retirer la classe active de tous les items
            sidebarItems.forEach(i => i.classList.remove('active'));
            
            // Ajouter la classe active à l'item cliqué
            this.classList.add('active');
            
            // Masquer toutes les sections
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Afficher la section correspondante
            const sectionId = this.getAttribute('data-section');
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
    
    // Initialiser la première section
    const firstSection = document.querySelector('.sidebar-item.active');
    if (firstSection) {
        const sectionId = firstSection.getAttribute('data-section');
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }
    
    // Gestion des filtres de documents
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filtrerDocuments(filter);
        });
    });
});

// Fonction principale pour charger les données du patient
async function chargerDonneesPatient() {
    try {
        // Simulation d'appel API
        // En production, vous utiliseriez :
        // const response = await fetch(`${API_BASE_URL}/patients/${currentPatientId}`);
        // patientData = await response.json();
        
        // Données de simulation
        patientData = {
            id: currentPatientId,
            nom: "OKEMBA",
            prenom: "Allegra",
            date_naissance: "2000-08-15",
            sexe: "F",
            adresse: "Avenue Stephane TCHITCHELE, Pointe-Noire",
            telephone: "+242 05 599 05 05",
            email: "allegra.okemba@email.cg",
            medecin_traitant: "Dr. Stevens LIKIBI",
            medecin_telephone: "+242 05 599 05 05",
            contact_urgence: "Jean OKEMBA (+242 06 123 45 67)",
            
            // Données médicales
            groupe_sanguin: "A+",
            date_verification_sang: "2025-05-10",
            allergies: [
                { id: 1, substance: "Pollen", reaction: "Rhinite, conjonctivite", severite: "sévère" },
                { id: 2, substance: "Acariens", reaction: "Éternuements", severite: "modérée" }
            ],
            antecedents: [
                "Asthme diagnostiqué en 2015",
                "Appendicectomie en 2018",
                "Antécédents familiaux: Hypertension maternelle",
                "Suivi régulier depuis 2020"
            ],
            donnees_physiques: {
                poids: 62,
                taille: 1.68,
                imc: 22.0,
                tension: "120/80"
            },
            
            // Consultations
            consultations: [
                {
                    id: 1,
                    date: "2025-06-15",
                    type: "Consultation cardiologie",
                    medecin: "Dr. Stephane PANDY",
                    motif: "Contrôle tension artérielle",
                    diagnostic: "Stable sous traitement",
                    statut: "terminée",
                    documents: ["ordonnance", "compte-rendu"]
                },
                {
                    id: 2,
                    date: "2025-05-10",
                    type: "Bilan annuel",
                    medecin: "Dr. Erwin SIASSIA",
                    motif: "Examen de routine",
                    diagnostic: "Résultats dans les normes",
                    statut: "terminée",
                    documents: ["resultats"]
                }
            ],
            
            // Traitements
            traitements: [
                {
                    id: 1,
                    medicament: "Lisinopril 10mg",
                    posologie: "1 comprimé par jour (matin)",
                    date_debut: "2025-06-15",
                    date_fin: "2025-09-15",
                    statut: "actif",
                    indication: "Hypertension artérielle",
                    prescripteur: "Dr. Stephane PANDY"
                },
                {
                    id: 2,
                    medicament: "Ventoline (Salbutamol)",
                    posologie: "2 inhalations en cas de crise",
                    date_debut: "2025-05-10",
                    date_fin: null,
                    statut: "au besoin",
                    indication: "Asthme bronchique",
                    prescripteur: "Dr. Stevens LIKIBI"
                }
            ],
            
            // Documents
            documents: [
                { id: 1, type: "ordonnance", nom: "Prescription Lisinopril.pdf", date: "2025-06-15", taille: "250 KB" },
                { id: 2, type: "compte-rendu", nom: "CR Consultation cardiologie.pdf", date: "2025-06-15", taille: "180 KB" },
                { id: 3, type: "imagerie", nom: "Radio thoracique.jpg", date: "2025-04-02", taille: "1.2 MB" }
            ],
            
            // Vaccinations
            vaccinations: [
                { id: 1, nom: "COVID-19 (3ème dose)", date: "2022-01-15", lot: "PFIZER-BNT162b2-45678", lieu: "Centre de vaccination de Pointe-Noire" },
                { id: 2, nom: "Grippe saisonnière 2023-2024", date: "2023-10-10", lot: "VAXIGRIP-2023-789", lieu: "Pharmacie du Centre" }
            ],
            
            // Analyses
            analyses: [
                { id: 1, type: "Bilan sanguin complet", date: "2025-05-10", laboratoire: "Laboratoire BioMed Pointe-Noire", statut: "normal" },
                { id: 2, type: "ECG (Électrocardiogramme)", date: "2025-06-15", laboratoire: "Clinique du Cœur", statut: "normal" }
            ],
            
            // Rendez-vous à venir
            prochain_rdv: {
                date: "2025-09-15",
                medecin: "Dr. Stevens LIKIBI",
                type: "Contrôle"
            }
        };
        
        // Mettre à jour l'interface avec les données
        mettreAJourInterface();
        
    } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        afficherErreur('Impossible de charger les données du patient');
    }
}

// Mettre à jour l'interface avec les données
function mettreAJourInterface() {
    // Mettre à jour les informations personnelles
    document.getElementById('patient-nom').textContent = patientData.nom;
    document.getElementById('patient-prenom').textContent = patientData.prenom;
    
    // Calculer l'âge
    const naissance = new Date(patientData.date_naissance);
    const aujourdhui = new Date();
    let age = aujourdhui.getFullYear() - naissance.getFullYear();
    const mois = aujourdhui.getMonth() - naissance.getMonth();
    if (mois < 0 || (mois === 0 && aujourdhui.getDate() < naissance.getDate())) {
        age--;
    }
    
    const dateFormatee = new Date(patientData.date_naissance).toLocaleDateString('fr-FR');
    document.getElementById('patient-naissance').textContent = `${dateFormatee} (${age} ans)`;
    document.getElementById('patient-sexe').textContent = patientData.sexe === 'F' ? 'Féminin' : 'Masculin';
    
    // Coordonnées
    document.getElementById('patient-adresse').textContent = patientData.adresse;
    document.getElementById('patient-telephone').textContent = patientData.telephone;
    document.getElementById('patient-email').textContent = patientData.email;
    
    // Contacts médicaux
    document.getElementById('medecin-traitant').textContent = patientData.medecin_traitant;
    document.getElementById('medecin-telephone').textContent = patientData.medecin_telephone;
    document.getElementById('contact-urgence').textContent = patientData.contact_urgence;
    
    // Données médicales
    document.getElementById('blood-type').textContent = patientData.groupe_sanguin;
    document.getElementById('blood-group-display').textContent = patientData.groupe_sanguin;
    document.getElementById('blood-verification').textContent = new Date(patientData.date_verification_sang).toLocaleDateString('fr-FR');
    
    // Allergies
    afficherAllergies(patientData.allergies);
    
    // Antécédents
    afficherAntecedents(patientData.antecedents);
    
    // Données physiques
    afficherDonneesPhysiques(patientData.donnees_physiques);
    
    // Consultations
    afficherConsultations(patientData.consultations);
    
    // Traitements
    afficherTraitements(patientData.traitements);
    
    // Documents
    afficherDocuments(patientData.documents);
    
    // Vaccinations
    afficherVaccinations(patientData.vaccinations);
    
    // Analyses
    afficherAnalyses(patientData.analyses);
    
    // Alertes
    mettreAJourAlertes();
    
    // Mettre à jour les compteurs
    mettreAJourCompteurs();
}

// Fonctions d'affichage spécifiques
function afficherAllergies(allergies) {
    const container = document.getElementById('allergies-container');
    container.innerHTML = '';
    
    if (allergies.length === 0) {
        container.innerHTML = '<p class="no-data">Aucune allergie déclarée</p>';
        return;
    }
    
    allergies.forEach(allergie => {
        const div = document.createElement('div');
        div.className = `allergy-item ${allergie.severite}`;
        div.innerHTML = `
            <div class="allergy-name">${allergie.substance}</div>
            <div class="allergy-details">
                <span class="severity">${allergie.severite}</span>
                <span class="reaction">${allergie.reaction}</span>
            </div>
        `;
        container.appendChild(div);
    });
}

function afficherAntecedents(antecedents) {
    const container = document.getElementById('antecedents-container');
    container.innerHTML = '';
    
    antecedents.forEach(antecedent => {
        const li = document.createElement('li');
        li.textContent = antecedent;
        container.appendChild(li);
    });
}

function afficherDonneesPhysiques(donnees) {
    const container = document.getElementById('physical-data-container');
    container.innerHTML = '';
    
    const imc = donnees.imc;
    let statutImc = 'normal';
    if (imc < 18.5) statutImc = 'insuffisance';
    else if (imc >= 25 && imc < 30) statutImc = 'surpoids';
    else if (imc >= 30) statutImc = 'obesite';
    
    const html = `
        <div class="data-item">
            <span class="data-label">Poids :</span>
            <span class="data-value">${donnees.poids} kg</span>
        </div>
        <div class="data-item">
            <span class="data-label">Taille :</span>
            <span class="data-value">${donnees.taille} m</span>
        </div>
        <div class="data-item">
            <span class="data-label">IMC :</span>
            <span class="data-value">${imc.toFixed(1)}</span>
            <span class="data-status ${statutImc}">${getStatutIMC(imc)}</span>
        </div>
        <div class="data-item">
            <span class="data-label">Tension artérielle :</span>
            <span class="data-value">${donnees.tension} mmHg</span>
        </div>
    `;
    
    container.innerHTML = html;
}

function getStatutIMC(imc) {
    if (imc < 18.5) return 'Insuffisance';
    if (imc < 25) return 'Normal';
    if (imc < 30) return 'Surpoids';
    return 'Obésité';
}

function afficherConsultations(consultations) {
    const container = document.getElementById('consultations-container');
    container.innerHTML = '';
    
    if (consultations.length === 0) {
        container.innerHTML = '<p class="no-data">Aucune consultation enregistrée</p>';
        return;
    }
    
    consultations.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    consultations.forEach(consult => {
        const date = new Date(consult.date);
        const jour = date.getDate();
        const mois = date.toLocaleDateString('fr-FR', { month: 'short' });
        const annee = date.getFullYear();
        
        const div = document.createElement('div');
        div.className = 'consultation-item';
        div.innerHTML = `
            <div class="consultation-date">
                <span class="day">${jour}</span>
                <span class="month">${mois}</span>
                <span class="year">${annee}</span>
            </div>
            <div class="consultation-content">
                <div class="consultation-header">
                    <h3>${consult.type}</h3>
                    <span class="status ${consult.statut}">${consult.statut === 'terminée' ? 'Terminée' : 'À venir'}</span>
                </div>
                <div class="consultation-details">
                    <p><i class="fas fa-user-md"></i> <strong>Médecin :</strong> ${consult.medecin}</p>
                    <p><i class="fas fa-stethoscope"></i> <strong>Motif :</strong> ${consult.motif}</p>
                    <p><i class="fas fa-file-medical"></i> <strong>Diagnostic :</strong> ${consult.diagnostic}</p>
                </div>
                <div class="consultation-actions">
                    ${consult.documents && consult.documents.includes('ordonnance') ? 
                        '<button class="btn-small" onclick="voirOrdonnance(' + consult.id + ')"><i class="fas fa-file-prescription"></i> Ordonnance</button>' : ''}
                    ${consult.documents && consult.documents.includes('compte-rendu') ? 
                        '<button class="btn-small" onclick="voirCompteRendu(' + consult.id + ')"><i class="fas fa-file-alt"></i> Compte rendu</button>' : ''}
                    ${consult.documents && consult.documents.includes('resultats') ? 
                        '<button class="btn-small" onclick="voirResultats(' + consult.id + ')"><i class="fas fa-vial"></i> Résultats</button>' : ''}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function afficherTraitements(traitements) {
    const container = document.getElementById('treatments-container');
    container.innerHTML = '';
    
    if (traitements.length === 0) {
        container.innerHTML = '<div class="no-data"><i class="fas fa-check-circle"></i><p>Aucun traitement en cours</p></div>';
        return;
    }
    
    traitements.forEach(traitement => {
        const dateDebut = new Date(traitement.date_debut).toLocaleDateString('fr-FR');
        const dateFin = traitement.date_fin ? new Date(traitement.date_fin).toLocaleDateString('fr-FR') : '-';
        
        const div = document.createElement('div');
        div.className = `treatment-card ${traitement.statut === 'actif' ? 'active' : ''}`;
        div.innerHTML = `
            <div class="treatment-header">
                <h3>${traitement.medicament}</h3>
                <span class="treatment-status ${traitement.statut}">${traitement.statut === 'actif' ? 'Actif' : 'Au besoin'}</span>
            </div>
            <div class="treatment-body">
                <div class="treatment-details">
                    <p><i class="fas fa-capsules"></i> <strong>Posologie :</strong> ${traitement.posologie}</p>
                    <p><i class="fas fa-calendar-alt"></i> <strong>Durée :</strong> Du ${dateDebut} au ${dateFin}</p>
                    <p><i class="fas fa-user-md"></i> <strong>Prescripteur :</strong> ${traitement.prescripteur}</p>
                    <p><i class="fas fa-stethoscope"></i> <strong>Indication :</strong> ${traitement.indication}</p>
                </div>
                <div class="treatment-actions">
                    <button class="btn-small" onclick="voirOrdonnanceTraitement(${traitement.id})">
                        <i class="fas fa-file-prescription"></i> Ordonnance
                    </button>
                    <button class="btn-small" onclick="ajouterRappel(${traitement.id})">
                        <i class="fas fa-bell"></i> Rappel
                    </button>
                    ${traitement.statut === 'actif' ? 
                        '<button class="btn-small warning" onclick="signalerEffetSecondaire(' + traitement.id + ')">' +
                        '<i class="fas fa-exclamation-circle"></i> Effet secondaire</button>' : ''}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function afficherDocuments(documents) {
    const container = document.getElementById('documents-list-container');
    container.innerHTML = '';
    
    if (documents.length === 0) {
        container.innerHTML = '<p class="no-data">Aucun document disponible</p>';
        return;
    }
    
    documents.forEach(doc => {
        const date = new Date(doc.date).toLocaleDateString('fr-FR');
        const icon = getDocumentIcon(doc.type);
        
        const div = document.createElement('div');
        div.className = 'doc-item';
        div.setAttribute('data-type', doc.type);
        div.innerHTML = `
            <div class="doc-icon">
                <i class="${icon}"></i>
            </div>
            <div class="doc-info">
                <div class="doc-name">${doc.nom}</div>
                <div class="doc-details">
                    <span class="doc-type"><i class="fas fa-tag"></i> ${getTypeDocument(doc.type)}</span>
                    <span class="doc-date"><i class="fas fa-calendar"></i> ${date}</span>
                    <span class="doc-size"><i class="fas fa-hdd"></i> ${doc.taille}</span>
                </div>
            </div>
            <div class="doc-actions">
                <button class="doc-btn" title="Visualiser" onclick="visualiserDocument(${doc.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="doc-btn" title="Télécharger" onclick="telechargerDocument(${doc.id})">
                    <i class="fas fa-download"></i>
                </button>
                <button class="doc-btn" title="Partager" onclick="partagerDocument(${doc.id})">
                    <i class="fas fa-share-alt"></i>
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}

function getDocumentIcon(type) {
    switch(type) {
        case 'ordonnance': return 'fas fa-file-prescription';
        case 'compte-rendu': return 'fas fa-file-medical';
        case 'imagerie': return 'fas fa-file-image';
        case 'resultat': return 'fas fa-vial';
        default: return 'fas fa-file';
    }
}

function getTypeDocument(type) {
    switch(type) {
        case 'ordonnance': return 'Ordonnance';
        case 'compte-rendu': return 'Compte rendu';
        case 'imagerie': return 'Imagerie médicale';
        case 'resultat': return 'Résultat d\'analyse';
        default: return 'Document';
    }
}

function afficherVaccinations(vaccinations) {
    const container = document.getElementById('vaccinations-container');
    container.innerHTML = '';
    
    if (vaccinations.length === 0) {
        container.innerHTML = '<p class="no-data">Aucune vaccination enregistrée</p>';
        return;
    }
    
    vaccinations.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    vaccinations.forEach(vaccin => {
        const date = new Date(vaccin.date).toLocaleDateString('fr-FR');
        
        const div = document.createElement('div');
        div.className = 'vaccine-item';
        div.innerHTML = `
            <div class="vaccine-header">
                <div class="vaccine-name">${vaccin.nom}</div>
                <div class="vaccine-date">${date}</div>
            </div>
            <div class="vaccine-details">
                <div class="vaccine-info">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${vaccin.lieu}</span>
                </div>
                <div class="vaccine-lot">${vaccin.lot}</div>
            </div>
        `;
        container.appendChild(div);
    });
}

function afficherAnalyses(analyses) {
    const container = document.getElementById('analyses-container');
    container.innerHTML = '';
    
    if (analyses.length === 0) {
        container.innerHTML = '<p class="no-data">Aucun résultat d\'analyse disponible</p>';
        return;
    }
    
    analyses.forEach(analyse => {
        const date = new Date(analyse.date).toLocaleDateString('fr-FR');
        const statutIcon = analyse.statut === 'normal' ? 'fas fa-check' : 'fas fa-exclamation-triangle';
        const statutClass = analyse.statut === 'normal' ? 'normal' : 'abnormal';
        
        const div = document.createElement('div');
        div.className = `analyse-item ${statutClass}`;
        div.innerHTML = `
            <div class="analyse-header">
                <div class="analyse-type">${analyse.type}</div>
                <div class="analyse-date">${date}</div>
            </div>
            <div class="analyse-details">
                <div class="analyse-lab">
                    <i class="fas fa-flask"></i>
                    ${analyse.laboratoire}
                </div>
                <div class="analyse-status">
                    <i class="${statutIcon}"></i>
                    ${analyse.statut === 'normal' ? 'Résultats normaux' : 'Résultats anormaux'}
                </div>
            </div>
            <div class="analyse-actions">
                <button class="btn-small primary" onclick="voirResultatsDetail(${analyse.id})">
                    <i class="fas fa-chart-line"></i> Voir détail
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}

function mettreAJourAlertes() {
    // Alertes d'urgence
    const allergiesSeveres = patientData.allergies.filter(a => a.severite === 'sévère');
    if (allergiesSeveres.length > 0) {
        document.getElementById('alert-title').textContent = `Allergie sévère : ${allergiesSeveres[0].substance}`;
        document.getElementById('urgent-alert').style.display = 'flex';
    } else {
        document.getElementById('urgent-alert').style.display = 'none';
    }
    
    // Prochain RDV
    if (patientData.prochain_rdv) {
        document.getElementById('next-rdv-date').textContent = new Date(patientData.prochain_rdv.date).toLocaleDateString('fr-FR');
        document.getElementById('next-rdv-doctor').textContent = patientData.prochain_rdv.medecin;
        document.getElementById('info-alert').style.display = 'flex';
    } else {
        document.getElementById('info-alert').style.display = 'none';
    }
}

function mettreAJourCompteurs() {
    document.getElementById('consultations-count').textContent = patientData.consultations.length;
    document.getElementById('traitements-count').textContent = patientData.traitements.filter(t => t.statut === 'actif').length;
    document.getElementById('documents-count').textContent = patientData.documents.length;
    document.getElementById('allergies-count').textContent = patientData.allergies.length;
    document.getElementById('consult-year-count').textContent = patientData.consultations.filter(c => {
        const date = new Date(c.date);
        return date.getFullYear() === new Date().getFullYear();
    }).length;
}

function filtrerDocuments(filter) {
    const items = document.querySelectorAll('.doc-item');
    
    items.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-type') === filter) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Fonctions pour les boutons
function editerInfosPersonnelles() {
    ouvrirModal('Modifier les informations personnelles', `
        <form id="edit-infos-form" onsubmit="enregistrerModifications(event)">
            <div class="form-group">
                <label for="edit-adresse">Adresse</label>
                <input type="text" id="edit-adresse" value="${patientData.adresse}" required>
            </div>
            <div class="form-group">
                <label for="edit-telephone">Téléphone</label>
                <input type="tel" id="edit-telephone" value="${patientData.telephone}" required>
            </div>
            <div class="form-group">
                <label for="edit-email">Email</label>
                <input type="email" id="edit-email" value="${patientData.email}" required>
            </div>
            <div class="form-group">
                <label for="edit-contact-urgence">Contact d'urgence</label>
                <input type="text" id="edit-contact-urgence" value="${patientData.contact_urgence}" required>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="fermerModal()">Annuler</button>
                <button type="submit" class="btn-primary">Enregistrer</button>
            </div>
        </form>
    `);
}

async function enregistrerModifications(event) {
    event.preventDefault();
    
    const updatedData = {
        adresse: document.getElementById('edit-adresse').value,
        telephone: document.getElementById('edit-telephone').value,
        email: document.getElementById('edit-email').value,
        contact_urgence: document.getElementById('edit-contact-urgence').value
    };
    
    try {
        // Simulation d'appel API pour mettre à jour
        // En production :
        // const response = await fetch(`${API_BASE_URL}/patients/${currentPatientId}`, {
        //     method: 'PUT',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(updatedData)
        // });
        
        // if (response.ok) {
            // Mettre à jour les données locales
            Object.assign(patientData, updatedData);
            mettreAJourInterface();
            fermerModal();
            afficherMessage('Modifications enregistrées avec succès', 'success');
        // }
    } catch (error) {
        console.error('Erreur lors de la mise à jour:', error);
        afficherMessage('Erreur lors de l\'enregistrement', 'error');
    }
}

function declarerDonneeMedicale() {
    ouvrirModal('Déclarer une nouvelle donnée médicale', `
        <form id="new-medical-data-form" onsubmit="enregistrerDonneeMedicale(event)">
            <div class="form-group">
                <label for="data-type">Type de donnée</label>
                <select id="data-type" required>
                    <option value="">Sélectionner...</option>
                    <option value="allergie">Allergie</option>
                    <option value="antecedent">Antécédent</option>
                    <option value="traitement">Traitement personnel</option>
                </select>
            </div>
            <div class="form-group">
                <label for="data-description">Description</label>
                <textarea id="data-description" rows="3" required placeholder="Décrivez la donnée médicale..."></textarea>
            </div>
            <div class="form-group">
                <label for="data-severite">Sévérité (pour allergie)</label>
                <select id="data-severite">
                    <option value="legere">Légère</option>
                    <option value="moderee">Modérée</option>
                    <option value="severe">Sévère</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="fermerModal()">Annuler</button>
                <button type="submit" class="btn-primary">Enregistrer</button>
            </div>
        </form>
    `);
}

function prendreRdv() {
    alert('Redirection vers la prise de rendez-vous...');
    // window.location.href = 'prendre-rdv.html?patientId=' + currentPatientId;
}

function renouvelerOrdonnance() {
    ouvrirModal('Demander le renouvellement d\'une ordonnance', `
        <form id="renew-prescription-form" onsubmit="soumettreRenouvellement(event)">
            <div class="form-group">
                <label for="medicament-renouveler">Médicament à renouveler</label>
                <select id="medicament-renouveler" required>
                    <option value="">Sélectionner un médicament...</option>
                    ${patientData.traitements.filter(t => t.statut === 'actif').map(t => 
                        `<option value="${t.id}">${t.medicament}</option>`
                    ).join('')}
                </select>
            </div>
            <div class="form-group">
                <label for="message-medecin">Message pour le médecin</label>
                <textarea id="message-medecin" rows="4" placeholder="Expliquez pourquoi vous avez besoin d'un renouvellement..."></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn-secondary" onclick="fermerModal()">Annuler</button>
                <button type="submit" class="btn-primary">Envoyer la demande</button>
            </div>
        </form>
    `);
}

function demanderDocument() {
    alert('Demande de document - Cette fonctionnalité sera disponible prochainement');
}

function ajouterVaccination() {
    alert('Ajout de vaccination - À implémenter avec le médecin');
}

function prendreRdvAnalyse() {
    alert('Prise de rendez-vous pour analyse - Redirection...');
}

function imprimerFicheUrgence() {
    const content = `
        <div style="padding: 20px;">
            <h2 style="color: #e74c3c;">FICHE D'URGENCE</h2>
            <h3>${patientData.prenom} ${patientData.nom}</h3>
            <p><strong>ID Patient:</strong> ${patientData.id}</p>
            <p><strong>Groupe sanguin:</strong> ${patientData.groupe_sanguin}</p>
            <p><strong>Allergies sévères:</strong> ${patientData.allergies.filter(a => a.severite === 'sévère').map(a => a.substance).join(', ')}</p>
            <p><strong>Contact d'urgence:</strong> ${patientData.contact_urgence}</p>
            <p><strong>Médecin traitant:</strong> ${patientData.medecin_traitant} (${patientData.medecin_telephone})</p>
        </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write('<html><head><title>Fiche d\'urgence</title></head><body>' + content + '</body></html>');
    printWindow.document.close();
    printWindow.print();
}

// Fonctions utilitaires
function ouvrirModal(titre, contenu) {
    document.getElementById('modal-body').innerHTML = `<h3>${titre}</h3>${contenu}`;
    document.getElementById('modal-container').style.display = 'block';
}

function fermerModal() {
    document.getElementById('modal-container').style.display = 'none';
    document.getElementById('modal-body').innerHTML = '';
}

function afficherMessage(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert ${type === 'success' ? 'info-alert' : 'emergency-alert'}`;
    alertDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <div>${message}</div>
    `;
    
    document.querySelector('.main-header').appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function afficherErreur(message) {
    afficherMessage(message, 'error');
}

// Fonctions de visualisation (simulation)
function visualiserDocument(docId) {
    const doc = patientData.documents.find(d => d.id === docId);
    if (doc) {
        alert(`Visualisation du document: ${doc.nom}\n\nEn production, cette fonction ouvrirait le document dans un visualisateur PDF.`);
    }
}

function telechargerDocument(docId) {
    const doc = patientData.documents.find(d => d.id === docId);
    if (doc) {
        // Simulation de téléchargement
        const link = document.createElement('a');
        link.href = '#'; // En production, l'URL du document
        link.download = doc.nom;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        afficherMessage(`Téléchargement de "${doc.nom}" lancé`, 'success');
    }
}

function voirOrdonnance(consultId) {
    alert('Visualisation de l\'ordonnance de la consultation ' + consultId);
}

function voirOrdonnanceTraitement(traitementId) {
    alert('Visualisation de l\'ordonnance du traitement ' + traitementId);
}

function voirResultatsDetail(analyseId) {
    alert('Visualisation détaillée des résultats de l\'analyse ' + analyseId);
}

// Fermer la modal en cliquant à l'extérieur
window.onclick = function(event) {
    const modal = document.getElementById('modal-container');
    if (event.target === modal) {
        fermerModal();
    }
};