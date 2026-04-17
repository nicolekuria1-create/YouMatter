/**
 * emergency-services.js
 * You Matter .Co — Kenya Mental Health Platform
 *
 * Centralised data source for all crisis helplines.
 * Rendered dynamically so updates here instantly reflect site-wide.
 * Hospital live data is fetched from Google Places API in app.js.
 */

'use strict';

// ─────────────────────────────────────────────────────────────────
//  KENYA CRISIS HELPLINES
// ─────────────────────────────────────────────────────────────────
const EMERGENCY_SERVICES = {
    helplines: [
        {
            id: 'befrienders',
            name: 'Befrienders Kenya',
            number: '0722 178 177',
            tel: 'tel:0722178177',
            description: 'Free, 24/7 — Emotional support & suicide prevention',
            sheng: 'Wako 24/7, bure kabisa',
            icon: 'fas fa-phone-volume',
            gradient: 'linear-gradient(135deg, #065f46, #059669)',
            priority: 1,
        },
        {
            id: 'niskize',
            name: 'Niskize Helpline',
            number: '0900 620 800',
            tel: 'tel:0900620800',
            description: 'Psychosocial support — available weekdays',
            sheng: 'Piga simu ukijisikia chini',
            icon: 'fas fa-comment-sms',
            gradient: 'linear-gradient(135deg, #1e40af, #2563eb)',
            priority: 2,
        },
        {
            id: 'nacada',
            name: 'NACADA Hotline',
            number: '1192',
            tel: 'tel:1192',
            description: 'Addiction support — uraibu wa dawa za kulevya',
            sheng: 'Support ya addiction, free',
            icon: 'fas fa-shield-alt',
            gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
            priority: 3,
        },
        {
            id: 'redcross',
            name: 'Kenya Red Cross',
            number: '1199',
            tel: 'tel:1199',
            description: 'Psychosocial first aid — community counselling',
            sheng: 'Msaada wa haraka wa akili',
            icon: 'fas fa-hands-holding-heart',
            gradient: 'linear-gradient(135deg, #c2410c, #f97316)',
            priority: 4,
        },
        {
            id: 'emergency',
            name: 'Emergency / Dharura',
            number: '999',
            tel: 'tel:999',
            description: 'Police, ambulance, immediate danger',
            sheng: 'Hatari ya haraka — piga 999',
            icon: 'fas fa-ambulance',
            gradient: 'linear-gradient(135deg, #991b1b, #ef4444)',
            priority: 5,
        },
        {
            id: 'mathari',
            name: 'Mathari Hospital A&E',
            number: '+254 20 2723 031',
            tel: 'tel:+254202723031',
            description: 'Psychiatric emergency unit — Nairobi',
            sheng: 'Emergency ya akili, Nairobi',
            icon: 'fas fa-hospital',
            gradient: 'linear-gradient(135deg, #0369a1, #0ea5e9)',
            priority: 6,
        },
    ],
};

// ─────────────────────────────────────────────────────────────────
//  RENDER HELPLINES
//  Populates the #hotlinesGrid container from the data above.
// ─────────────────────────────────────────────────────────────────
function renderHelplines() {
    const grid = document.getElementById('hotlinesGrid');
    if (!grid) return;

    const sorted = [...EMERGENCY_SERVICES.helplines].sort((a, b) => a.priority - b.priority);

    grid.innerHTML = sorted.map(line => `
        <a class="hotline-card" href="${line.tel}" style="background:${line.gradient}" aria-label="Call ${line.name}">
            <i class="${line.icon}"></i>
            <div>
                <strong>${escHtmlES(line.name)}</strong>
                <span>${escHtmlES(line.number)} — ${escHtmlES(line.description)}</span>
                <em class="hotline-sheng">${escHtmlES(line.sheng)}</em>
            </div>
        </a>`).join('');
}

// ─────────────────────────────────────────────────────────────────
//  LIVE HOSPITAL SEARCH — Google Places API
//  Called from app.js when the hospital tab opens.
// ─────────────────────────────────────────────────────────────────
function fetchLiveHospitals(placesService, location, onSuccess, onFallback) {
    if (!placesService) { onFallback('No map service available.'); return; }

    const queries = [
        'mental health hospital Kenya',
        'psychiatric hospital Kenya',
        'counselling clinic Nairobi',
    ];

    const collected = [];
    let pending = queries.length;

    queries.forEach(query => {
        placesService.textSearch(
            {
                query,
                location,
                radius: 50000,
                type: ['hospital', 'health'],
            },
            (results, status) => {
                if (
                    status === google.maps.places.PlacesServiceStatus.OK &&
                    results && results.length > 0
                ) {
                    results.slice(0, 5).forEach(place => {
                        if (!collected.find(c => c.place_id === place.place_id)) {
                            collected.push(place);
                        }
                    });
                }
                pending--;
                if (pending === 0) {
                    if (collected.length > 0) {
                        onSuccess(collected);
                    } else {
                        onFallback('No live results found — showing verified list.');
                    }
                }
            }
        );
    });
}

function renderLiveHospitalCards(places) {
    const grid = document.getElementById('hospitalGrid');
    if (!grid) return;

    grid.innerHTML = places.map(place => {
        const mapsUrl = `https://www.google.com/maps/place/?q=place_id:${place.place_id}`;
        const rating = place.rating ? `<span class="hc-rating">⭐ ${place.rating} / 5</span>` : '';
        const status = place.opening_hours
            ? `<span class="hc-open ${place.opening_hours.open_now ? 'open' : 'closed'}">${place.opening_hours.open_now ? '● Open now' : '● Closed'}</span>`
            : '';
        return `
        <div class="hospital-card live-result">
            <div class="hc-live-badge"><i class="fas fa-circle-check"></i> Live result</div>
            <h5>${escHtmlES(place.name)}</h5>
            <div class="hc-address"><i class="fas fa-location-dot"></i><span>${escHtmlES(place.vicinity || place.formatted_address || 'Kenya')}</span></div>
            <div class="hc-meta">${rating}${status}</div>
            <div class="hc-actions">
                <a class="hc-btn primary-h" href="${mapsUrl}" target="_blank" rel="noopener noreferrer"><i class="fas fa-map"></i> Directions</a>
                <a class="hc-btn" href="https://www.google.com/search?q=${encodeURIComponent(place.name + ' Kenya phone number')}" target="_blank" rel="noopener noreferrer"><i class="fas fa-phone"></i> Find Number</a>
            </div>
        </div>`;
    }).join('');
}

function renderHospitalFallback(message) {
    const grid = document.getElementById('hospitalGrid');
    if (!grid) return;
    // Keep static list rendered by app.js — just show a note
    const note = document.createElement('p');
    note.style.cssText = 'color:var(--text-mid);font-size:.85rem;margin-bottom:1rem;';
    note.textContent = message;
    grid.prepend(note);
}

// ─────────────────────────────────────────────────────────────────
//  UTILITY — safe HTML escape (local copy for this module)
// ─────────────────────────────────────────────────────────────────
function escHtmlES(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
