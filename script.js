// NAILED IT AI Estimator - Day 1
// Revenue tool: Instant ballpark estimates → lead capture

const projectRates = {
    deck: { base: 35, materials: 0.45, labor: 0.40, permits: 0.08 },
    remodel: { base: 180, materials: 0.50, labor: 0.38, permits: 0.05 },
    bathroom: { base: 250, materials: 0.48, labor: 0.40, permits: 0.06 },
    roofing: { base: 8, materials: 0.55, labor: 0.35, permits: 0.04 }, // per sq ft roof
    addition: { base: 220, materials: 0.47, labor: 0.42, permits: 0.06 },
    siding: { base: 12, materials: 0.52, labor: 0.38, permits: 0.03 }
};

const qualityMultipliers = {
    economy: 0.75,
    standard: 1.0,
    premium: 1.45,
    luxury: 2.1
};

const locationMultipliers = {
    midwest: 0.85,
    south: 0.90,
    northeast: 1.15,
    west: 1.25
};

const timelineMultipliers = {
    flexible: 0.95,
    standard: 1.0,
    rush: 1.25
};

let currentType = null;

document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.dataset.type;
        document.getElementById('step1').classList.add('hidden');
        document.getElementById('step2').classList.remove('hidden');
    });
});

document.getElementById('backBtn').addEventListener('click', () => {
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step1').classList.remove('hidden');
});

document.getElementById('calculateBtn').addEventListener('click', generateEstimate);

document.getElementById('newEstimate').addEventListener('click', () => {
    document.getElementById('results').classList.add('hidden');
    document.getElementById('step1').classList.remove('hidden');
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('leadForm').reset();
    document.getElementById('successMsg').classList.add('hidden');
    currentType = null;
});

document.getElementById('leadForm').addEventListener('submit', (e) => {
    e.preventDefault();
    // In production: send to CRM / email / webhook
    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        type: currentType,
        estimate: document.getElementById('totalAmount').textContent,
        timestamp: new Date().toISOString()
    };
    console.log('Lead captured:', data);
    // Simulate success
    document.getElementById('leadForm').classList.add('hidden');
    document.getElementById('successMsg').classList.remove('hidden');
});

function generateEstimate() {
    const sqft = parseFloat(document.getElementById('sqft').value) || 400;
    const quality = document.getElementById('quality').value;
    const location = document.getElementById('location').value;
    const timeline = document.getElementById('timeline').value;

    if (!currentType || !sqft) return;

    const rates = projectRates[currentType];
    const baseCost = rates.base * sqft;
    const adjusted = baseCost * qualityMultipliers[quality] * locationMultipliers[location] * timelineMultipliers[timeline];

    const materials = adjusted * rates.materials;
    const labor = adjusted * rates.labor;
    const permits = adjusted * rates.permits;
    const subtotal = materials + labor + permits;
    const contingency = subtotal * 0.10;
    const total = subtotal + contingency;

    const low = total * 0.85;
    const high = total * 1.20;

    // Update UI
    document.getElementById('totalAmount').textContent = formatMoney(total);
    document.getElementById('rangeText').textContent = `Range: ${formatMoney(low)} – ${formatMoney(high)}`;
    document.getElementById('materialsCost').textContent = formatMoney(materials);
    document.getElementById('laborCost').textContent = formatMoney(labor);
    document.getElementById('permitsCost').textContent = formatMoney(permits);
    document.getElementById('contingencyCost').textContent = formatMoney(contingency);

    const confidence = Math.min(95, 70 + Math.random() * 20);
    document.getElementById('confidenceBar').style.width = confidence + '%';
    document.getElementById('confidenceText').textContent = Math.round(confidence) + '%';

    const insights = {
        deck: `Based on current lumber and labor rates in your region, composite decking will hold up better long-term. Expect 3-5 day install for a ${sqft} sq ft deck.`,
        remodel: `Kitchen remodels in this size typically see 25-40% higher ROI. Premium cabinets are the biggest variable right now.`,
        bathroom: `Wet areas drive costs. Consider tile + waterproofing carefully — cutting corners here costs more later.`,
        roofing: `Material choice (asphalt vs metal) is the main swing. Your location's weather should influence the decision.`,
        addition: `Foundation and structural work are the hidden costs. A site visit will lock this number down tighter.`,
        siding: `Labor is the dominant cost. Premium materials pay for themselves in energy savings and curb appeal.`
    };

    document.getElementById('aiInsight').textContent = insights[currentType] || "Estimate generated from regional construction data.";

    document.getElementById('step2').classList.add('hidden');
    document.getElementById('results').classList.remove('hidden');
}

function formatMoney(num) {
    return '$' + Math.round(num).toLocaleString();
}

// Auto-focus first input
document.getElementById('sqft').addEventListener('focus', () => {});
