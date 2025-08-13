// Aero.edu - Professional Aerospace Education Platform
// Advanced JavaScript functionality with animations and interactivity

class AeroEdu {
    constructor() {
        this.currentSection = 'dashboard';
        this.userProgress = {
            level: 5,
            xp: 1240,
            totalXP: 2000,
            badges: ['flight-master', 'orbital-expert'],
            completedLessons: 26
        };
        this.achievements = {
            'flight-master': { name: 'Flight Master', description: 'Completed all aerodynamics lessons' },
            'orbital-expert': { name: 'Orbital Expert', description: 'Mastered orbital mechanics' },
            'rocket-engineer': { name: 'Rocket Engineer', description: 'Built 10 successful rockets' }
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startBackgroundAnimations();
        this.initializeComponents();
        this.loadUserProgress();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.section);
            });
        });

        // Concept cards
        document.querySelectorAll('.concept-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.loadConceptDetails(e.currentTarget.dataset.concept);
            });
        });

        // Physics tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchPhysicsTab(e.target.dataset.tab);
            });
        });

        // Interactive controls
        this.setupInteractiveControls();
        this.setupCalculators();
        this.setupSimulations();
    }

    setupInteractiveControls() {
        // Force controls
        const airspeedSlider = document.getElementById('airspeed');
        const aoaSlider = document.getElementById('aoa');
        
        if (airspeedSlider) {
            airspeedSlider.addEventListener('input', (e) => {
                document.getElementById('airspeed-value').textContent = e.target.value + ' knots';
                this.updateForceVectors(e.target.value, aoaSlider.value);
            });
        }
        
        if (aoaSlider) {
            aoaSlider.addEventListener('input', (e) => {
                document.getElementById('aoa-value').textContent = e.target.value + '°';
                this.updateForceVectors(airspeedSlider.value, e.target.value);
            });
        }

        // Orbital controls
        const launchBtn = document.getElementById('launch-satellite');
        const adjustBtn = document.getElementById('adjust-orbit');
        
        if (launchBtn) {
            launchBtn.addEventListener('click', () => this.launchSatellite());
        }
        if (adjustBtn) {
            adjustBtn.addEventListener('click', () => this.adjustOrbit());
        }
    }

    setupCalculators() {
        // Lift calculator
        const calcLiftBtn = document.getElementById('calc-lift');
        if (calcLiftBtn) {
            calcLiftBtn.addEventListener('click', () => this.calculateLift());
        }

        // Orbital velocity calculator
        const calcOrbitBtn = document.getElementById('calc-orbit');
        if (calcOrbitBtn) {
            calcOrbitBtn.addEventListener('click', () => this.calculateOrbitalVelocity());
        }

        // Delta-V calculator
        const calcDeltavBtn = document.getElementById('calc-deltav');
        if (calcDeltavBtn) {
            calcDeltavBtn.addEventListener('click', () => this.calculateDeltaV());
        }
    }

    setupSimulations() {
        // Rocket builder
        const payloadSlider = document.getElementById('payloadMass');
        const fuelSlider = document.getElementById('fuelAmount');
        const launchRocketBtn = document.getElementById('launchRocket');

        if (payloadSlider) {
            payloadSlider.addEventListener('input', (e) => {
                document.getElementById('payloadValue').textContent = e.target.value;
                this.updateRocketDesign();
            });
        }

        if (fuelSlider) {
            fuelSlider.addEventListener('input', (e) => {
                document.getElementById('fuelValue').textContent = e.target.value;
                this.updateRocketDesign();
            });
        }

        if (launchRocketBtn) {
            launchRocketBtn.addEventListener('click', () => this.launchRocket());
        }

        // Flight simulator
        const flightButtons = ['takeoff', 'climb', 'descend', 'land'];
        flightButtons.forEach(action => {
            const btn = document.getElementById(action);
            if (btn) {
                btn.addEventListener('click', () => this.flightAction(action));
            }
        });
    }

    switchSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        this.currentSection = sectionName;
        this.trackProgress('section-visit', sectionName);
    }

    switchPhysicsTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    }

    updateForceVectors(airspeed, aoa) {
        const liftForce = this.calculateLiftForce(airspeed, aoa);
        const dragForce = this.calculateDragForce(airspeed, aoa);
        
        // Animate force vectors based on calculations
        const forceVectors = document.querySelectorAll('.force-vector');
        forceVectors.forEach(vector => {
            const intensity = vector.classList.contains('lift') ? liftForce / 1000 : 
                            vector.classList.contains('drag') ? dragForce / 500 : 1;
            vector.style.transform = `scale(${Math.max(0.5, Math.min(2, intensity))})`;
        });
    }

    calculateLiftForce(airspeed, aoa) {
        // Simplified lift calculation: L = 0.5 * ρ * V² * S * CL
        const density = 1.225; // kg/m³ at sea level
        const velocity = airspeed * 0.514444; // convert knots to m/s
        const wingArea = 25; // m²
        const liftCoefficient = 0.1 * aoa + 0.4; // simplified CL curve
        
        return 0.5 * density * Math.pow(velocity, 2) * wingArea * liftCoefficient;
    }

    calculateDragForce(airspeed, aoa) {
        // Simplified drag calculation
        const density = 1.225;
        const velocity = airspeed * 0.514444;
        const wingArea = 25;
        const dragCoefficient = 0.02 + 0.001 * Math.pow(aoa, 2);
        
        return 0.5 * density * Math.pow(velocity, 2) * wingArea * dragCoefficient;
    }

    launchSatellite() {
        const satellite = document.getElementById('satellite');
        if (satellite) {
            satellite.style.animation = 'none';
            satellite.offsetHeight; // Trigger reflow
            satellite.style.animation = 'orbit 10s linear infinite';
            
            this.showNotification('Satellite launched successfully!', 'success');
            this.awardXP(50, 'Satellite Launch');
        }
    }

    adjustOrbit() {
        const altitudeElement = document.getElementById('altitude');
        const velocityElement = document.getElementById('velocity');
        const periodElement = document.getElementById('period');
        
        const newAltitude = Math.floor(Math.random() * 400) + 300;
        const newVelocity = this.calculateOrbitalVelocityFromAltitude(newAltitude);
        const newPeriod = this.calculateOrbitalPeriod(newAltitude);
        
        if (altitudeElement) altitudeElement.textContent = newAltitude + ' km';
        if (velocityElement) velocityElement.textContent = newVelocity.toFixed(2) + ' km/s';
        if (periodElement) periodElement.textContent = newPeriod.toFixed(1) + ' min';
        
        this.animateOrbitChange();
        this.awardXP(25, 'Orbit Adjustment');
    }

    calculateOrbitalVelocityFromAltitude(altitude) {
        const earthRadius = 6371; // km
        const gravitationalParameter = 398600; // km³/s²
        const orbitalRadius = earthRadius + altitude;
        
        return Math.sqrt(gravitationalParameter / orbitalRadius);
    }

    calculateOrbitalPeriod(altitude) {
        const earthRadius = 6371;
        const gravitationalParameter = 398600;
        const orbitalRadius = earthRadius + altitude;
        
        return 2 * Math.PI * Math.sqrt(Math.pow(orbitalRadius, 3) / gravitationalParameter) / 60;
    }

    animateOrbitChange() {
        const satellite = document.getElementById('satellite');
        if (satellite) {
            satellite.style.transform += ' scale(1.2)';
            setTimeout(() => {
                satellite.style.transform = satellite.style.transform.replace(' scale(1.2)', '');
            }, 500);
        }
    }

    calculateLift() {
        const weight = parseFloat(document.getElementById('weight').value);
        const wingArea = parseFloat(document.getElementById('wingArea').value);
        const airspeed = parseFloat(document.getElementById('calcAirspeed').value);
        
        const requiredCL = (weight * 9.81) / (0.5 * 1.225 * Math.pow(airspeed * 0.514444, 2) * wingArea * 0.092903);
        
        const result = document.getElementById('liftResult');
        if (result) {
            result.innerHTML = `
                <strong>Required Lift Coefficient: ${requiredCL.toFixed(3)}</strong><br>
                Total Lift Force: ${(weight * 9.81).toFixed(0)} N<br>
                Dynamic Pressure: ${(0.5 * 1.225 * Math.pow(airspeed * 0.514444, 2)).toFixed(0)} Pa
            `;
        }
        
        this.awardXP(15, 'Aerodynamics Calculation');
    }

    calculateOrbitalVelocity() {
        const altitude = parseFloat(document.getElementById('orbitAlt').value);
        const velocity = this.calculateOrbitalVelocityFromAltitude(altitude);
        const period = this.calculateOrbitalPeriod(altitude);
        
        const result = document.getElementById('orbitResult');
        if (result) {
            result.innerHTML = `
                <strong>Orbital Velocity: ${velocity.toFixed(2)} km/s</strong><br>
                Orbital Period: ${period.toFixed(1)} minutes<br>
                Orbital Circumference: ${(2 * Math.PI * (6371 + altitude)).toFixed(0)} km
            `;
        }
        
        this.awardXP(20, 'Orbital Mechanics Calculation');
    }

    calculateDeltaV() {
        const initialMass = parseFloat(document.getElementById('initialMass').value);
        const finalMass = parseFloat(document.getElementById('finalMass').value);
        const exhaustVelocity = parseFloat(document.getElementById('exhaustVel').value);
        
        const deltaV = exhaustVelocity * Math.log(initialMass / finalMass);
        
        const result = document.getElementById('deltavResult');
        if (result) {
            result.innerHTML = `
                <strong>Delta-V: ${deltaV.toFixed(0)} m/s</strong><br>
                Mass Ratio: ${(initialMass / finalMass).toFixed(2)}<br>
                Propellant Fraction: ${((initialMass - finalMass) / initialMass * 100).toFixed(1)}%
            `;
        }
        
        this.awardXP(25, 'Rocket Equation Mastery');
    }

    updateRocketDesign() {
        const payload = parseInt(document.getElementById('payloadMass').value);
        const fuel = parseInt(document.getElementById('fuelAmount').value);
        
        // Update rocket stage sizes based on mass
        const stages = document.querySelectorAll('.rocket-stage');
        stages.forEach((stage, index) => {
            const scaleFactor = 1 + (fuel / 1000) * 0.5;
            stage.style.transform = `scaleY(${Math.min(scaleFactor, 2)})`;
        });
    }

    launchRocket() {
        const payload = parseInt(document.getElementById('payloadMass').value);
        const fuel = parseInt(document.getElementById('fuelAmount').value);
        
        // Calculate rocket performance
        const totalMass = payload + fuel * 1000; // fuel in kg
        const exhaustVelocity = 3200; // m/s typical for chemical rockets
        const propellantMass = fuel * 1000 * 0.9; // 90% of fuel mass is propellant
        const dryMass = totalMass - propellantMass;
        
        const deltaV = exhaustVelocity * Math.log(totalMass / dryMass);
        const maxAltitude = this.calculateMaxAltitude(deltaV);
        const success = deltaV > 9400; // Minimum for low Earth orbit
        
        const stats = document.getElementById('launchStats');
        if (stats) {
            stats.innerHTML = `
                <div style="color: ${success ? '#00D084' : '#FF6B35'};">
                    <strong>${success ? 'SUCCESS!' : 'MISSION FAILED'}</strong>
                </div>
                Delta-V: ${deltaV.toFixed(0)} m/s<br>
                Max Altitude: ${maxAltitude.toFixed(0)} km<br>
                Mass Ratio: ${(totalMass / dryMass).toFixed(2)}<br>
                ${success ? 'Orbit achieved!' : 'Insufficient velocity for orbit'}
            `;
        }
        
        // Animate rocket launch
        this.animateRocketLaunch(success);
        
        if (success) {
            this.awardXP(100, 'Successful Rocket Launch');
            this.checkAchievements('rocket-launch');
        } else {
            this.awardXP(25, 'Rocket Launch Attempt');
        }
    }

    calculateMaxAltitude(deltaV) {
        // Simplified calculation assuming gravity losses
        const effectiveDeltaV = deltaV * 0.7; // Account for gravity and drag losses
        return Math.max(0, (Math.pow(effectiveDeltaV, 2) / (2 * 9.81)) / 1000); // Convert to km
    }

    animateRocketLaunch(success) {
        const rocket = document.getElementById('rocketPreview');
        if (rocket) {
            rocket.style.transition = 'transform 2s ease-out';
            rocket.style.transform = 'translateY(-100px) scale(0.8)';
            
            setTimeout(() => {
                rocket.style.transition = 'transform 0.5s ease-in';
                rocket.style.transform = 'translateY(0) scale(1)';
            }, 2000);
        }
    }

    flightAction(action) {
        const altitudeEl = document.getElementById('simAltitude');
        const speedEl = document.getElementById('simSpeed');
        const horizon = document.querySelector('.horizon');
        const aircraft = document.querySelector('.aircraft-indicator');
        
        let currentAltitude = parseInt(altitudeEl.textContent);
        let currentSpeed = parseInt(speedEl.textContent);
        
        switch (action) {
            case 'takeoff':
                currentAltitude = Math.max(100, currentAltitude);
                currentSpeed = Math.max(180, currentSpeed);
                if (horizon) horizon.style.transform = 'translateY(-50%) rotate(-2deg)';
                break;
            case 'climb':
                currentAltitude += 2000;
                currentSpeed = Math.min(300, currentSpeed + 20);
                if (horizon) horizon.style.transform = 'translateY(-50%) rotate(-5deg)';
                break;
            case 'descend':
                currentAltitude = Math.max(0, currentAltitude - 2000);
                currentSpeed = Math.max(150, currentSpeed - 20);
                if (horizon) horizon.style.transform = 'translateY(-50%) rotate(3deg)';
                break;
            case 'land':
                currentAltitude = 0;
                currentSpeed = 0;
                if (horizon) horizon.style.transform = 'translateY(-50%) rotate(0deg)';
                break;
        }
        
        if (altitudeEl) altitudeEl.textContent = currentAltitude;
        if (speedEl) speedEl.textContent = currentSpeed;
        
        // Animate aircraft indicator
        if (aircraft) {
            aircraft.style.transform = 'scale(1.1)';
            setTimeout(() => {
                aircraft.style.transform = 'scale(1)';
            }, 200);
        }
        
        this.awardXP(10, `Flight Simulation: ${action.charAt(0).toUpperCase() + action.slice(1)}`);
    }

    loadConceptDetails(concept) {
        const detailContainer = document.getElementById('concept-detail');
        if (!detailContainer) return;
        
        const concepts = {
            aerodynamics: {
                title: 'Aerodynamics Deep Dive',
                content: `
                    <div class="concept-detail-content">
                        <h4>Fundamentals of Aerodynamics</h4>
                        <p>Aerodynamics is the study of air in motion and the forces acting on solid bodies moving through air. The four fundamental forces are:</p>
                        <ul>
                            <li><strong>Lift:</strong> The force perpendicular to the relative wind, generated by pressure differences</li>
                            <li><strong>Drag:</strong> The force parallel to the relative wind, opposing motion</li>
                            <li><strong>Thrust:</strong> The force that propels the aircraft forward</li>
                            <li><strong>Weight:</strong> The gravitational force pulling the aircraft down</li>
                        </ul>
                        <div class="interactive-demo">
                            <h5>Bernoulli's Principle Demonstration</h5>
                            <div class="bernoulli-demo">
                                <div class="airflow-lines"></div>
                                <div class="wing-profile"></div>
                            </div>
                        </div>
                    </div>
                `
            },
            propulsion: {
                title: 'Propulsion Systems',
                content: `
                    <div class="concept-detail-content">
                        <h4>Types of Propulsion</h4>
                        <div class="propulsion-types">
                            <div class="prop-type">
                                <h5>Jet Engines</h5>
                                <p>Use the reaction principle: hot exhaust gases are expelled at high speed</p>
                            </div>
                            <div class="prop-type">
                                <h5>Rocket Engines</h5>
                                <p>Carry both fuel and oxidizer, can operate in vacuum</p>
                            </div>
                            <div class="prop-type">
                                <h5>Propeller Systems</h5>
                                <p>Convert rotational motion to thrust by accelerating air</p>
                            </div>
                        </div>
                    </div>
                `
            }
        };
        
        const selectedConcept = concepts[concept];
        if (selectedConcept) {
            detailContainer.innerHTML = `
                <div class="concept-detail-card">
                    <h3>${selectedConcept.title}</h3>
                    ${selectedConcept.content}
                    <button class="close-detail-btn" onclick="this.parentElement.parentElement.innerHTML = ''">Close</button>
                </div>
            `;
            detailContainer.scrollIntoView({ behavior: 'smooth' });
        }
    }

    startBackgroundAnimations() {
        // Animate stars
        setInterval(() => {
            this.createTwinklingStar();
        }, 3000);
        
        // Floating elements animation
        this.animateFloatingElements();
    }

    createTwinklingStar() {
        const star = document.createElement('div');
        star.className = 'twinkling-star';
        star.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: 0;
            animation: twinkle 2s ease-in-out;
            z-index: 1;
        `;
        
        document.querySelector('.space-bg').appendChild(star);
        
        setTimeout(() => {
            star.remove();
        }, 2000);
    }

    animateFloatingElements() {
        const style = document.createElement('style');
        style.textContent = `
            .twinkling-star {
                animation: twinkle 2s ease-in-out;
            }
            
            @keyframes twinkle {
                0%, 100% { opacity: 0; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    awardXP(amount, reason) {
        this.userProgress.xp += amount;
        this.updateXPDisplay();
        this.checkLevelUp();
        this.showXPNotification(amount, reason);
    }

    checkLevelUp() {
        const newLevel = Math.floor(this.userProgress.xp / 400) + 1;
        if (newLevel > this.userProgress.level) {
            this.userProgress.level = newLevel;
            this.showAchievementNotification('Level Up!', `You've reached level ${newLevel}!`);
            this.updateXPDisplay();
        }
    }

    updateXPDisplay() {
        const xpFill = document.querySelector('.xp-fill::after');
        const levelSpan = document.querySelector('.xp-bar span:first-child');
        const xpSpan = document.querySelector('.xp-bar span:last-child');
        
        if (levelSpan) levelSpan.textContent = `Level ${this.userProgress.level}`;
        if (xpSpan) xpSpan.textContent = `${this.userProgress.xp} XP`;
        
        const xpFillElement = document.querySelector('.xp-fill');
        if (xpFillElement) {
            const progress = (this.userProgress.xp % 400) / 400 * 100;
            xpFillElement.style.setProperty('--progress', `${progress}%`);
        }
    }

    showXPNotification(amount, reason) {
        const notification = document.createElement('div');
        notification.className = 'xp-notification';
        notification.innerHTML = `+${amount} XP - ${reason}`;
        notification.style.cssText = `
            position: fixed;
            top: 150px;
            right: 20px;
            background: linear-gradient(45deg, #00D084, #4CAF50);
            color: white;
            padding: 10px 20px;
            border-radius: 20px;
            font-weight: 500;
            z-index: 1000;
            transform: translateX(300px);
            transition: all 0.5s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(300px)';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }

    showAchievementNotification(title, description) {
        const notification = document.getElementById('achievementNotif');
        const titleEl = document.getElementById('achievementTitle');
        const descEl = document.getElementById('achievementDesc');
        
        if (notification && titleEl && descEl) {
            titleEl.textContent = title;
            descEl.textContent = description;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 4000);
        }
    }

    checkAchievements(type) {
        switch (type) {
            case 'rocket-launch':
                if (!this.userProgress.badges.includes('rocket-engineer')) {
                    this.userProgress.badges.push('rocket-engineer');
                    this.showAchievementNotification('Rocket Engineer', 'Built your first successful rocket!');
                }
                break;
        }
    }

    trackProgress(action, details) {
        // Analytics and progress tracking
        console.log(`Progress tracked: ${action} - ${details}`);
        this.userProgress.completedLessons++;
    }

    initializeComponents() {
        // Initialize all interactive components
        this.updateXPDisplay();
        this.loadUserProgress();
        
        // Set up glossary tooltips
        this.setupGlossaryTooltips();
        
        // Initialize physics simulations
        this.initializePhysicsSimulations();
    }

    setupGlossaryTooltips() {
        const glossaryTerms = {
            'aerodynamics': 'The study of air in motion and the forces acting on solid bodies moving through air',
            'orbital-mechanics': 'The field of study dealing with the motion of artificial satellites and space vehicles',
            'delta-v': 'Change in velocity, a measure of the impulse per unit mass required for spacecraft maneuvers',
            'lift-coefficient': 'A dimensionless coefficient relating lift force to air density and velocity'
        };
        
        // Add glossary functionality
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('glossary-term')) {
                this.showGlossaryModal(e.target.dataset.term, glossaryTerms[e.target.dataset.term]);
            }
        });
    }

    showGlossaryModal(term, definition) {
        const modal = document.getElementById('glossaryModal');
        const termEl = document.getElementById('glossaryTerm');
        const defEl = document.getElementById('glossaryDefinition');
        
        if (modal && termEl && defEl) {
            termEl.textContent = term.replace('-', ' ').toUpperCase();
            defEl.textContent = definition;
            modal.style.display = 'block';
        }
    }

    initializePhysicsSimulations() {
        // Enhanced physics simulations would go here
        // For now, we'll set up the basic orbital animation
        this.startOrbitalAnimation();
    }

    startOrbitalAnimation() {
        const satellite = document.getElementById('satellite');
        if (satellite) {
            // The CSS animation handles the orbital motion
            // We could add more complex orbital mechanics here
        }
    }

    loadUserProgress() {
        // Load progress from localStorage if available
        const savedProgress = localStorage.getItem('aero-edu-progress');
        if (savedProgress) {
            this.userProgress = { ...this.userProgress, ...JSON.parse(savedProgress) };
        }
        this.saveProgress();
    }

    saveProgress() {
        localStorage.setItem('aero-edu-progress', JSON.stringify(this.userProgress));
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'success' ? '#00D084' : '#FF6B35'};
            color: white;
            border-radius: 10px;
            z-index: 1000;
            transform: translateX(300px);
            transition: transform 0.5s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(300px)';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.aeroEdu = new AeroEdu();
});

// Close modal functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('close') || e.target.classList.contains('modal')) {
        document.getElementById('glossaryModal').style.display = 'none';
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.getElementById('glossaryModal').style.display = 'none';
    }
});

// Enhanced CSS animations (injected via JavaScript for better control)
const enhancedStyles = `
    .concept-detail-card {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 20px;
        padding: 30px;
        margin-top: 30px;
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 107, 53, 0.2);
        animation: slideIn 0.5s ease-out;
    }
    
    @keyframes slideIn {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    .concept-detail-content h4 {
        color: #FF6B35;
        margin-bottom: 20px;
        font-size: 24px;
    }
    
    .concept-detail-content ul {
        list-style: none;
        padding: 0;
        margin: 20px 0;
    }
    
    .concept-detail-content li {
        padding: 10px 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .concept-detail-content strong {
        color: #00D084;
    }
    
    .close-detail-btn {
        margin-top: 20px;
        padding: 10px 20px;
        background: linear-gradient(45deg, #FF6B35, #FF8A50);
        color: white;
        border: none;
        border-radius: 20px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.3s ease;
    }
    
    .close-detail-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(255, 107, 53, 0.4);
    }
    
    .bernoulli-demo {
        position: relative;
        height: 150px;
        background: linear-gradient(to right, #E3F2FD, #BBDEFB);
        border-radius: 10px;
        overflow: hidden;
        margin: 20px 0;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .wing-profile {
        width: 120px;
        height: 40px;
        background: #FF6B35;
        clip-path: ellipse(60px 20px at 50% 50%);
        position: relative;
        z-index: 2;
    }
    
    .airflow-lines::before,
    .airflow-lines::after {
        content: '';
        position: absolute;
        width: 100%;
        height: 2px;
        background: linear-gradient(to right, transparent, #2196F3, transparent);
        animation: airflow 2s linear infinite;
    }
    
    .airflow-lines::before {
        top: 40%;
        animation-delay: 0s;
    }
    
    .airflow-lines::after {
        bottom: 40%;
        animation-delay: 0.5s;
    }
    
    @keyframes airflow {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
    }
    
    .propulsion-types {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }
    
    .prop-type {
        background: rgba(255, 255, 255, 0.1);
        padding: 20px;
        border-radius: 10px;
        border: 1px solid rgba(255, 107, 53, 0.2);
        transition: all 0.3s ease;
    }
    
    .prop-type:hover {
        transform: translateY(-5px);
        background: rgba(255, 107, 53, 0.1);
    }
    
    .prop-type h5 {
        color: #FF6B35;
        margin-bottom: 10px;
        font-size: 18px;
    }
    
    .xp-fill::after {
        width: var(--progress, 60%);
    }
`;

// Inject enhanced styles
const styleSheet = document.createElement('style');
styleSheet.textContent = enhancedStyles;
document.head.appendChild(styleSheet);