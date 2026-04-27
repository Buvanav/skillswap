// SkillSwap Core Logic

// State Management
let skillSwaps = [
    {
        id: '1',
        name: 'Alex Chen',
        teach: 'Python Development',
        want: 'Graphic Design',
        experience: 'Expert',
        initials: 'AC'
    },
    {
        id: '2',
        name: 'Sarah Miller',
        teach: 'Classical Piano',
        want: 'Italian Cooking',
        experience: 'Expert',
        initials: 'SM'
    },
    {
        id: '3',
        name: 'Jordan Smith',
        teach: 'UI/UX Design',
        want: 'React JS',
        experience: 'Intermediate',
        initials: 'JS'
    }
];

// Navigation
function showSection(sectionId) {
    const sections = document.querySelectorAll('.view');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);

    // Initial load for browse section
    if (sectionId === 'browse') {
        renderSkills();
    }
}

// Render Skills to Grid
function renderSkills(filteredSkills = skillSwaps) {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = '';
    
    filteredSkills.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'card skill-card';
        card.innerHTML = `
            <div class="avatar">${skill.initials}</div>
            <h3>${skill.name}</h3>
            <div class="skill-info">
                <div class="info-item">
                    <span>Teaches:</span>
                    <span class="tag">${skill.teach}</span>
                </div>
                <div class="info-item">
                    <span>Wants:</span>
                    <span class="tag">${skill.want}</span>
                </div>
                <div class="info-item">
                    <span>Level:</span>
                    <span>${skill.experience}</span>
                </div>
            </div>
            <button class="btn btn-primary btn-block" onclick="openConnectModal('${skill.id}')">Connect</button>
        `;
        grid.appendChild(card);
    });
}

// Search Functionality
const searchInput = document.getElementById('skill-search');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = skillSwaps.filter(s => 
            s.teach.toLowerCase().includes(term) || 
            s.want.toLowerCase().includes(term) ||
            s.name.toLowerCase().includes(term)
        );
        renderSkills(filtered);
    });
}

// Form Handling
const skillForm = document.getElementById('skill-form');
if (skillForm) {
    skillForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const teach = document.getElementById('offer-skill').value;
        const want = document.getElementById('want-skill').value;
        const experience = document.getElementById('experience').value;
        
        if (!name || !teach || !want || !experience) {
            showToast('Please fill in all fields', 'error');
            return;
        }

        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        
        const newSkill = {
            id: Date.now().toString(),
            name,
            teach,
            want,
            experience,
            initials
        };
        
        skillSwaps.unshift(newSkill);
        skillForm.reset();
        
        showToast('Skill swap posted successfully!', 'success');
        setTimeout(() => {
            showSection('browse');
        }, 1500);
    });
}

// Modal Handling
function openConnectModal(skillId) {
    const skill = skillSwaps.find(s => s.id === skillId);
    if (!skill) return;
    
    const modal = document.getElementById('connect-modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <div class="avatar" style="margin: 0 auto 1.5rem">${skill.initials}</div>
        <h2 style="text-align: center; margin-bottom: 1rem">Connect with ${skill.name}</h2>
        <p style="text-align: center; color: var(--text-muted); margin-bottom: 2rem">
            ${skill.name} is looking to learn <strong>${skill.want}</strong> and can teach you <strong>${skill.teach}</strong>.
        </p>
        <div class="form-group">
            <label>Message</label>
            <textarea id="connect-message" placeholder="Hi ${skill.name.split(' ')[0]}, I'd love to swap skills! I can help you with ${skill.want}..." style="width: 100%; min-height: 120px; padding: 1rem; background: rgba(0,0,0,0.3); border: 1px solid var(--glass-border); border-radius: var(--radius-md); color: var(--white); font-family: inherit;"></textarea>
        </div>
        <button class="btn btn-primary btn-block" onclick="sendConnectionRequest()">Send Swap Request</button>
    `;
    
    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('connect-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('connect-modal');
    if (event.target == modal) {
        closeModal();
    }
}

function sendConnectionRequest() {
    showToast('Request sent! Waiting for response.', 'success');
    closeModal();
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.style.background = type === 'success' ? 'var(--success)' : 'var(--error)';
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Handle Logo Click
const navLogo = document.getElementById('nav-logo');
if (navLogo) {
    navLogo.addEventListener('click', () => {
        showSection('home');
    });
}

// Initialize with some animations
document.addEventListener('DOMContentLoaded', () => {
    // Reveal hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        setTimeout(() => {
            heroContent.style.transition = 'all 0.8s ease-out';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
});