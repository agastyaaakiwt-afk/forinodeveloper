/* ----------------------------------------------------
   FORINO DIGITAL PLATFORM - SYSTEM CONTROLLER
   ---------------------------------------------------- */

// ==========================================
// 1. MOCK DATA REGISTRY & LOCAL STATES
// ==========================================
const PROGRAM_TRACKS = [
    { id: 'software-dev', name: 'Software Development', category: 'web', desc: 'Design enterprise-level software systems using Java, C++, and Python alongside architectural patterns.', cost: 4999, duration: '12 Weeks', syllabus: ['Module 1: Systems Design', 'Module 2: Advanced OOP Principles', 'Module 3: Database Concurrency', 'Module 4: Enterprise CI/CD'] },
    { id: 'data-science', name: 'Data Science', category: 'ai', desc: 'Process bulk dataset matrices, construct vector representations, and run telemetry pipelines.', cost: 7999, duration: '12 Weeks', syllabus: ['Module 1: Statistical Telemetry', 'Module 2: Vector Modeling', 'Module 3: Feature Engineering', 'Module 4: Big Data Pipelines'] },
    { id: 'ai-specialization', name: 'Artificial Intelligence', category: 'ai', desc: 'Compile neural networks, build transformer contexts, and optimize gradient descend parameters.', cost: 8999, duration: '16 Weeks', syllabus: ['Module 1: Deep Learning Foundations', 'Module 2: NLP & Transformers', 'Module 3: Vector Indices Tuning', 'Module 4: Neural Nets Deployment'] },
    { id: 'cyber-security', name: 'Cyber Security', category: 'embedded', desc: 'Implement defense architectures, log access telemetry, and run intrusion penetration diagnostics.', cost: 6999, duration: '12 Weeks', syllabus: ['Module 1: Access Control Arrays', 'Module 2: Cryptographic Networks', 'Module 3: Intrusion Detection', 'Module 4: Penetration Audits'] },
    { id: 'cloud-computing', name: 'Cloud Computing', category: 'web', desc: 'Build scalable load-balancing arrays, deploy multi-container nodes, and manage virtual routers.', cost: 5999, duration: '12 Weeks', syllabus: ['Module 1: Docker Infrastructure', 'Module 2: Kubernetes Orchestration', 'Module 3: Load Balancing Grids', 'Module 4: Multi-region DNS Scale'] },
    { id: 'iot', name: 'Internet of Things (IoT)', category: 'embedded', desc: 'Connect distributed sensor clusters, build firmware dispatch networks, and evaluate latency vectors.', cost: 5499, duration: '12 Weeks', syllabus: ['Module 1: Distributed Sensors Arrays', 'Module 2: MQTT Communication protocols', 'Module 3: Low Energy Microgrids', 'Module 4: Edge Nodes Schedulers'] },
    { id: 'embedded-systems', name: 'Embedded Systems', category: 'embedded', desc: 'Develop low-latency microcontrollers, write assembly components, and manage hardware registers.', cost: 5499, duration: '12 Weeks', syllabus: ['Module 1: Register level architecture', 'Module 2: Real-time Operating Systems', 'Module 3: Bus Protocols & Debugging', 'Module 4: Firmware Synthesis'] },
    { id: 'full-stack', name: 'Full Stack Development', category: 'web', desc: 'Deploy unified decoupled systems linking Mongo databases with React frameworks and Express APIs.', cost: 6999, duration: '16 Weeks', syllabus: ['Module 1: Database Indices Tuning', 'Module 2: React Core & Render Cycle', 'Module 3: Decoupled RESTful APIs', 'Module 4: Client State Caching'] },
    { id: 'business-analytics', name: 'Business Analytics', category: 'ai', desc: 'Visualize corporate dataset dashboards, compile KPI indicators, and execute predictive statistics.', cost: 4999, duration: '8 Weeks', syllabus: ['Module 1: KPI Matrix Engineering', 'Module 2: Predictive Data Modeling', 'Module 3: PowerBI/Tableau Dashboards', 'Module 4: Executive Reports Dispatch'] }
];

const PROJECTS_REGISTRY = [
    { name: 'Dr. Manmohan Singh BCU Portal', category: 'web', desc: 'Unified guest faculty recruitment tracking portal handling document uploads and OTP verification layers.', tags: ['HTML5', 'Vanilla CSS', 'Decoupled JS', 'Secure DB'] },
    { name: 'Edge Nodes IoT Balancer', category: 'embedded', desc: 'A firmware prototype for distributed microcontrollers running genetic heuristics to route packet buffers.', tags: ['C++', 'MQTT', 'Edge Computing', 'Genetic Algo'] },
    { name: 'Intel Innovation Lab Console', category: 'research', desc: 'System log telemetry monitoring node allocating thread queues to test compute loads in parallel systems.', tags: ['Python', 'Docker', 'Prometheus', 'Graphana'] },
    { name: 'Neural Vectors Search Index', category: 'ai', desc: 'A custom vector database indexing client resumes to extract skill profiles semantic patterns.', tags: ['Python', 'TensorFlow', 'BERT', 'Vector Search'] }
];

const ECOSYSTEM_DETAILS = {
    core: { title: 'FORINO Operational Hub', desc: 'The central system routing academia resources to corporate solutions. Initiates skill validation blocks, monitors projects performance, and dispatches certification tokens.' },
    internships: { title: 'Internship Operations', desc: 'Bridges students into real projects. Involves source control review, trainer-supervised task files development, and corporate placements channels.' },
    courses: { title: 'Structured Courses Node', desc: 'Standard syllabus pathways scaling from basic logic files up to complex system architecture design templates.' },
    projects: { title: 'Institutional Projects Registry', desc: 'The repository of codebases developed by interns. Reused across client institutions like Dr. Manmohan Singh Bengaluru City University.' },
    research: { title: 'Research & Publications Suite', desc: 'Publishes peer-reviewed manuscripts detailing edge intelligence nodes, server optimizations, and cryptographic networks.' },
    innovation: { title: 'Innovation Labs Node', desc: 'Active environment setting up computing workstations and physical IoT nodes inside partner colleges.' },
    placements: { title: 'Placements & Verification Ledger', desc: 'Simulates student qualification verification for recruitment partners. Links student performance stats to hiring dashboards.' }
};

const TESTIMONIALS = [
    { label: 'Student', quote: "The Software Development internship at FORINO gave me hands-on systems database experience. Developing real sandboxed apps helped me clear Wipro's interview.", author: "Rajesh Kumar", role: "Intern / Software Engineer at Wipro" },
    { label: 'Principal', quote: "By setting up physical computing workstations and Innovation Labs on our campus, FORINO revolutionized our practical curriculum. Placements rose by 35%.", author: "Dr. Ramesh Prasad", role: "College Principal, VTU Cluster" },
    { label: 'Professor', quote: "FORINO's senior developers aligned our academic syllabus with production-grade engineering structures. Our labs are now fully synchronized.", author: "Prof. Anil Kumar", role: "CSE Professor, BCU" },
    { label: 'Parent', quote: "Seeing my daughter sneha design neural network models and place at Intel directly has been a proud moment. The structure at FORINO is outstanding.", author: "Suresh Sen", role: "Parent of Sneha Sen (AI Associate)" },
    { label: 'Vice Chancellor', quote: "Our BCU Guest Faculty Recruitment Portal was developed by FORINO's interns. It handles secure OTP layers and complex file indexing perfectly.", author: "Prof. K. R. Venugopal", role: "Vice Chancellor, Bengaluru City University" },
    { label: 'Tech Partner', quote: "Partnering with FORINO for Innovation Labs helps us distribute our core AI workloads and testbed hardware prototypes directly to emerging engineers.", author: "Dr. Priya Sharma", role: "Tech Partner / Principal Architect, Intel Hub" },
    { label: 'Director', quote: "The candidate validation metrics shared by FORINO make hiring extremely simple. We know we are recruiting developers with proven systems records.", author: "Rajesh Gowda", role: "Company Director, Wipro Global" }
];

const COURSE_CATALOG = [
    {
        id: 'py-foundations',
        level: 'beginner',
        name: 'Python Systems Logic',
        duration: '4 Weeks',
        desc: 'Master basic programming paradigms, variables, data structure nodes, file operations, and algorithms structures.',
        price: 3999,
        syllabus: ['Module 1: Syntax & Variables', 'Module 2: Structures & Arrays', 'Module 3: File Input/Output Operations', 'Module 4: Big-O Complexity Foundations']
    },
    {
        id: 'web-foundations',
        level: 'beginner',
        name: 'Foundations of Web Engineering',
        duration: '4 Weeks',
        desc: 'Master the document object model (DOM), semantic HTML5 elements, CSS responsive layouts, and modern ES6 scripting.',
        price: 3999,
        syllabus: ['Module 1: Semantic Structure & HTML5', 'Module 2: CSS Flexbox & Responsive Layouts', 'Module 3: JS Event Handlers', 'Module 4: DOM Trees Manipulation']
    },
    {
        id: 'mern-stack',
        level: 'intermediate',
        name: 'MERN Stack Architectures',
        duration: '8 Weeks',
        desc: 'Develop multi-tenant web systems by connecting Mongo database indexes with Express APIs, React interfaces, and Node.js servers.',
        price: 6999,
        syllabus: ['Module 1: MongoDB Schema & Indices Design', 'Module 2: Express Restful Routers', 'Module 3: React Components Render Lifecycle', 'Module 4: JWT Session Authentication Guard']
    },
    {
        id: 'linux-bash',
        level: 'intermediate',
        name: 'Linux System & Bash Automation',
        duration: '6 Weeks',
        desc: 'Learn scripting automations, file system structures, process trackers, socket controllers, and cron scheduling.',
        price: 4999,
        syllabus: ['Module 1: Shell Execution environments', 'Module 2: Text Parsing & Regular Expressions', 'Module 3: Process Telemetry & Signals', 'Module 4: Cron Job Schedulers']
    },
    {
        id: 'ml-pipelines',
        level: 'advanced',
        name: 'Machine Learning Pipelines',
        duration: '12 Weeks',
        desc: 'Pre-process bulk datasets, tune feature models, implement classification arrays, and execute predictive statistics.',
        price: 8999,
        syllabus: ['Module 1: NumPy & Pandas Vectors', 'Module 2: Regression & Classification Models', 'Module 3: Feature Engineering Heuristics', 'Module 4: Model Telemetry & Validation']
    },
    {
        id: 'cyber-def',
        level: 'advanced',
        name: 'Defensive Cyber Security',
        duration: '10 Weeks',
        desc: 'Implement secure firewalls, encrypt channel telemetry, log access audits, and detect active intrusion matrices.',
        price: 7999,
        syllabus: ['Module 1: Network Topology & Firewalls', 'Module 2: Symmetric/Asymmetric Encryption', 'Module 3: Logs Analysis & Telemetry', 'Module 4: Threat Simulation Diagnostics']
    },
    {
        id: 'embedded-micro',
        level: 'advanced',
        name: 'Embedded Microcontrollers',
        duration: '12 Weeks',
        desc: 'Program low-latency devices, write hardware drivers, configure registers, and evaluate timer interrupts.',
        price: 7999,
        syllabus: ['Module 1: Register Map Configuration', 'Module 2: GPIO & Timer Interrupt handlers', 'Module 3: I2C & SPI Serial buses', 'Module 4: RTOS Kernel Scheduling']
    },
    {
        id: 'deep-learning',
        level: 'expert',
        name: 'Deep Learning & Transformers',
        duration: '16 Weeks',
        desc: 'Compile deep multi-layer neural networks, train transformer attention layers, and deploy semantic search pipelines.',
        price: 9999,
        syllabus: ['Module 1: PyTorch Tensors & Gradients', 'Module 2: Neural Nets & Backpropagation', 'Module 3: Transformer Attention Vectors', 'Module 4: LLM Scale Inferences']
    },
    {
        id: 'cloud-scale',
        level: 'expert',
        name: 'Cloud-Scale Architecture',
        duration: '16 Weeks',
        desc: 'Configure Docker grids, manage Kubernetes orchestration grids, configure reverse proxies, and deploy autoscalers.',
        price: 9999,
        syllabus: ['Module 1: Multi-Container Docker setups', 'Module 2: Kubernetes Pod Allocation', 'Module 3: Nginx Reverse Proxy routing', 'Module 4: Auto-scaling under compute loads']
    }
];

// App States (persisted in Memory, backed by LocalStorage)
let appState = {
    currentUser: null,
    currentRole: null,
    pendingPayments: [], // { appId, studentName, programName, price, refHash }
    approvedStudents: [], // { id, name, program, batch, grade, attendance }
    materials: [], // { batch, title, url }
    auditLogs: [], // { timestamp, type, msg, user }
    studentApplications: [], // { program, price, status }
    revenueHistory: [45000, 78000, 112000, 154000, 185000] // simulated historic revenue
};

// Initialize Dummy Data in state
function initMockData() {
    // Add default approved students
    appState.approvedStudents = [
        { id: 'FOR-001', name: 'Amit Roy', program: 'Software Development Internship', batch: 'Batch-A', grade: 'A', attendance: 92 },
        { id: 'FOR-002', name: 'Sarah Khan', program: 'Artificial Intelligence Course', batch: 'Batch-D', grade: 'Pending', attendance: 85 }
    ];
    
    // Add some default audit logs
    appState.auditLogs = [
        { time: '10:15:23', type: 'SECURE_LOGIN', msg: 'OAuth Node initialized for Director Dashboard.', user: 'director@forino.com' },
        { time: '10:18:42', type: 'BATCH_CREATE', msg: 'Batch-D allocation confirmed under Prof. Anil Kumar.', user: 'manager@forino.com' }
    ];

    // Check localStorage
    if (localStorage.getItem('forino_state')) {
        const local = JSON.parse(localStorage.getItem('forino_state'));
        appState = { ...appState, ...local };
    } else {
        saveState();
    }
}

function saveState() {
    localStorage.setItem('forino_state', JSON.stringify(appState));
}

// Log Security Audit
function logAudit(type, msg, user = 'System') {
    const timestamp = new Date().toLocaleTimeString();
    appState.auditLogs.unshift({ time: timestamp, type, msg, user });
    saveState();
    renderAuditLogs();
}

// ==========================================
// 2. INTERACTIVE CANVAS PARTICLE ENGINE (LIGHT THEME)
// ==========================================
const canvas = document.getElementById('cyber-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
        // Light Theme: Brighter, slightly more opaque particles
        this.color = Math.random() > 0.5 ? 'rgba(37, 99, 235, 0.3)' : 'rgba(124, 58, 237, 0.3)';
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce edges
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Mouse attraction/repulsion
        if (mouse.x && mouse.y) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouse.radius) {
                // Subtle pull towards cursor
                this.x += dx * 0.01;
                this.y += dy * 0.01;
            }
        }
    }
}

function initParticles() {
    particles = [];
    let count = Math.min(80, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw cyber grids gridlines (soft slate color for light theme)
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.007)';
    ctx.lineWidth = 1;
    let gridSpace = 60;
    for (let x = 0; x < canvas.width; x += gridSpace) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSpace) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    // Draw connection lines
    ctx.lineWidth = 0.8;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x;
            let dy = particles[i].y - particles[j].y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                let alpha = (1 - dist / 120) * 0.18;
                // Soft blue connector paths
                ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animateParticles);
}

// Attach Background Engine Listeners
window.addEventListener('resize', resizeCanvas);
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// ==========================================
// 3. UI VIEWS CONTROLLER (SPA ROUTING)
// ==========================================
function showView(viewId) {
    const landing = document.getElementById('landing-view');
    const portals = document.getElementById('portal-view');
    const links = document.querySelectorAll('.nav-link, .drawer-link');

    // Remove active state
    links.forEach(l => l.classList.remove('active'));
    
    if (viewId === 'home') {
        landing.classList.add('active');
        portals.classList.remove('active');
        // Activate navbar home link
        const hl = document.querySelector(`.nav-link[href="#home"]`);
        if (hl) hl.classList.add('active');
    } else if (viewId === 'portals') {
        landing.classList.remove('active');
        portals.classList.add('active');
        
        // Default student role auth initially if none selected
        if (!appState.currentRole) {
            switchPortalTab('auth');
        } else {
            switchPortalTab('dashboard');
        }
    }
    
    // Close mobile drawer on route click
    document.getElementById('mobile-drawer').classList.remove('active');
}

function scrollToId(id) {
    const landing = document.getElementById('landing-view');
    if (!landing.classList.contains('active')) {
        showView('home');
        setTimeout(() => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
}

// Side-bar tab switcher inside portal central workspace
function switchPortalTab(tabId) {
    const tabs = document.querySelectorAll('.portal-tab-content');
    const links = document.querySelectorAll('.sidebar-tab-link');
    
    tabs.forEach(t => t.classList.remove('active'));
    links.forEach(l => l.classList.remove('active'));
    
    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.add('active');
    
    // Highlight sidebar active tab
    const activeLink = Array.from(links).find(link => link.getAttribute('onclick').includes(tabId));
    if (activeLink) activeLink.classList.add('active');
}

// ==========================================
// 4. HOME PAGE DYNAMIC LOADERS
// ==========================================
function renderInternships() {
    const grid = document.getElementById('internships-grid');
    grid.innerHTML = '';
    
    PROGRAM_TRACKS.forEach(track => {
        const card = document.createElement('div');
        card.className = 'program-card';
        card.innerHTML = `
            <div class="card-icon"><i data-lucide="${getIconName(track.id)}"></i></div>
            <h3>${track.name}</h3>
            <p>${track.desc}</p>
            <div class="card-footer-flex">
                <span class="card-info-lbl">${track.duration} // Specialization</span>
                <button class="btn btn-outline btn-small" onclick="openProgramDetails('${track.id}')">Inspect</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function getIconName(id) {
    switch (id) {
        case 'software-dev': return 'code-2';
        case 'data-science': return 'database';
        case 'ai-specialization': return 'brain';
        case 'cyber-security': return 'shield-alert';
        case 'cloud-computing': return 'cloud';
        case 'iot': return 'cpu';
        case 'embedded-systems': return 'cpu';
        case 'full-stack': return 'layers';
        case 'business-analytics': return 'bar-chart-3';
        default: return 'check-circle';
    }
}

// Program Details Modal Inspector
function openProgramDetails(id) {
    const track = PROGRAM_TRACKS.find(t => t.id === id);
    if (!track) return;
    
    const modal = document.getElementById('detail-modal');
    const body = document.getElementById('detail-modal-body');
    document.getElementById('detail-modal-title').textContent = track.name;
    
    body.innerHTML = `
        <p style="margin-bottom: 20px; font-size:1.05rem;">${track.desc}</p>
        <h4 style="margin-bottom: 10px; color:var(--text-main);">Curriculum Modules:</h4>
        <ul style="list-style: none; display:flex; flex-direction:column; gap:8px; font-family:var(--font-mono); font-size:0.85rem; color:var(--text-muted);">
            ${track.syllabus.map((m, i) => `<li>[0${i+1}] ${m}</li>`).join('')}
        </ul>
        <div style="margin-top: 30px; display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); padding-top:20px;">
            <div>
                <span class="detail-label">Training Fee</span>
                <strong style="color:var(--primary); font-size:1.2rem;">₹${track.cost.toLocaleString()} + GST</strong>
            </div>
            <button class="btn btn-glowing btn-small" onclick="closeDetailsAndApply('${track.name}', ${track.cost})">Apply Program</button>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeDetailsAndApply(name, cost) {
    document.getElementById('detail-modal').classList.remove('active');
    showView('portals');
    authenticateAs('student');
    initiatePayment(name, cost);
}

// Render Skills Development Courses dynamic tabs grid
function renderCourses(level = 'beginner') {
    const grid = document.getElementById('courses-catalog-grid');
    if (!grid) return;
    grid.innerHTML = '';
    
    // Toggle active filters in courses-filter-bar
    const buttons = document.querySelectorAll('.courses-filter-bar .filter-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(level)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const filtered = COURSE_CATALOG.filter(c => c.level === level);
    
    filtered.forEach(c => {
        const card = document.createElement('div');
        card.className = 'program-card course-catalog-card';
        card.innerHTML = `
            <div class="card-icon"><i data-lucide="graduation-cap"></i></div>
            <div class="course-badge">${c.level.toUpperCase()}</div>
            <h3>${c.name}</h3>
            <p>${c.desc}</p>
            <div class="card-footer-flex">
                <span class="card-info-lbl">${c.duration} // Training</span>
                <button class="btn btn-outline btn-small" onclick="openCourseDetails('${c.id}')">Inspect</button>
            </div>
        `;
        grid.appendChild(card);
    });
    lucide.createIcons();
}

function openCourseDetails(id) {
    const course = COURSE_CATALOG.find(c => c.id === id);
    if (!course) return;
    
    const modal = document.getElementById('detail-modal');
    const body = document.getElementById('detail-modal-body');
    document.getElementById('detail-modal-title').textContent = course.name;
    
    body.innerHTML = `
        <p style="margin-bottom: 20px; font-size:1.05rem;">${course.desc}</p>
        <h4 style="margin-bottom: 10px; color:var(--text-main);">Course Curriculum:</h4>
        <ul style="list-style: none; display:flex; flex-direction:column; gap:8px; font-family:var(--font-mono); font-size:0.85rem; color:var(--text-muted);">
            ${course.syllabus.map((m, i) => `<li>[0${i+1}] ${m}</li>`).join('')}
        </ul>
        <div style="margin-top: 30px; display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); padding-top:20px;">
            <div>
                <span class="detail-label">Training Fee</span>
                <strong style="color:var(--primary); font-size:1.2rem;">₹${course.price.toLocaleString()} + GST</strong>
            </div>
            <button class="btn btn-glowing btn-small" onclick="closeDetailsAndApply('${course.name}', ${course.price})">Apply Course</button>
        </div>
    `;
    
    modal.classList.add('active');
}

// Bind to window to support inline onclick triggers in index.html
window.filterCourses = renderCourses;
window.openCourseDetails = openCourseDetails;

// Project Showcase Gallery filter
function renderProjects(filter = 'all') {
    const gallery = document.getElementById('projects-gallery');
    gallery.innerHTML = '';
    
    const filtered = filter === 'all' ? PROJECTS_REGISTRY : PROJECTS_REGISTRY.filter(p => p.category === filter);
    
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div>
                <div class="proj-head">
                    <span class="proj-tag">${p.category.toUpperCase()}</span>
                    <i data-lucide="git-branch" style="width:14px; color:var(--text-dim);"></i>
                </div>
                <h4>${p.name}</h4>
                <p>${p.desc}</p>
            </div>
            <div class="proj-footer-flex">
                <span>VERIFICATION: OK</span>
                <span>BUILD STATE: ACTIVE</span>
            </div>
        `;
        gallery.appendChild(card);
    });
    lucide.createIcons();
}

// Toggles active state for project filters
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.getAttribute('data-filter'));
    });
});

// Success stories infinite marquee loader
function renderTestimonials() {
    const track = document.getElementById('testimonial-track');
    if (!track) return;
    track.innerHTML = '';
    
    // Duplicate testimonials dataset list to enable infinite loop offsets
    const doubleList = [...TESTIMONIALS, ...TESTIMONIALS];
    
    doubleList.forEach(t => {
        const card = document.createElement('div');
        card.className = 'testimonial-card-item';
        card.innerHTML = `
            <blockquote class="testimonial-card-quote">"${t.quote}"</blockquote>
            <div class="testimonial-card-author">
                <h4>${t.author}</h4>
                <span>${t.role.toUpperCase()}</span>
            </div>
        `;
        track.appendChild(card);
    });
}

// Animated counters observer
function triggerCounters() {
    const countEls = document.querySelectorAll('.counter-val');
    countEls.forEach(el => {
        if (el.animationFrameId) {
            cancelAnimationFrame(el.animationFrameId);
        }
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 1500;
        let startTime = null;
        
        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const val = Math.floor(progress * target);
            el.textContent = val.toLocaleString() + '+';
            if (progress < 1) {
                el.animationFrameId = requestAnimationFrame(step);
            } else {
                el.animationFrameId = null;
            }
        }
        el.animationFrameId = requestAnimationFrame(step);
    });
}

function resetCounters() {
    const countEls = document.querySelectorAll('.counter-val');
    countEls.forEach(el => {
        if (el.animationFrameId) {
            cancelAnimationFrame(el.animationFrameId);
            el.animationFrameId = null;
        }
        el.textContent = '0';
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            triggerCounters();
        } else {
            resetCounters();
        }
    });
}, { threshold: 0.15 });
observer.observe(document.querySelector('.hero-counters-grid'));

// Ecosystem Node Hover Info display
document.querySelectorAll('.eco-node').forEach(node => {
    node.addEventListener('mouseover', () => {
        document.querySelectorAll('.eco-node').forEach(n => n.classList.remove('active'));
        node.classList.add('active');
        
        const infoKey = node.getAttribute('data-info');
        const data = ECOSYSTEM_DETAILS[infoKey];
        if (data) {
            document.getElementById('eco-info-display').innerHTML = `
                <h3>${data.title}</h3>
                <p>${data.desc}</p>
                <div class="hud-stats-small">
                    <span>Node Status: <strong style="color:var(--accent);">ONLINE</strong></span>
                    <span>Buffer: <strong>Verified</strong></span>
                </div>
            `;
        }
    });
});

// ==========================================
// 5. SECURE PORTAL USER AUTHENTICATION
// ==========================================
function authenticateAs(role) {
    appState.currentRole = role;
    
    // Select display names
    let name = 'Guest Profile';
    if (role === 'student') name = 'Demo Student Node';
    else if (role === 'trainer') name = 'Prof. Priya Sen';
    else if (role === 'college') name = 'Director, VTU Tech';
    else if (role === 'manager') name = 'Registry Manager';
    else if (role === 'director') name = 'Executive Director';
    
    appState.currentUser = name;
    saveState();
    
    // Update sidebar HUD
    document.getElementById('hud-user-name').textContent = name;
    const badge = document.getElementById('hud-user-role');
    badge.textContent = role.toUpperCase();
    badge.className = `hud-role-badge role-${role}`;
    
    // Toggle active tabs visibility in sidebar
    document.querySelectorAll('.role-specific-tabs').forEach(el => el.style.display = 'none');
    const roleTabs = document.querySelector(`.${role}-only`);
    if (roleTabs) roleTabs.style.display = 'flex';
    
    // Toggle dashboard segments
    document.querySelectorAll('.dashboard-segment').forEach(seg => seg.classList.remove('active-segment'));
    const targetDashboard = document.querySelector(`.${role}-only-view`);
    if (targetDashboard) targetDashboard.classList.add('active-segment');
    
    // Toggle dynamic tables loaders
    if (role === 'trainer') renderTrainerBatches();
    if (role === 'manager') renderManagerQueue();
    if (role === 'college') renderCollegePanel();
    if (role === 'student') syncStudentDashboard();
    
    // Initialize specific Charts
    setTimeout(() => {
        if (role === 'college') renderCollegeCharts();
        if (role === 'director') renderDirectorCharts();
    }, 100);

    // Dynamic JWT visual
    document.getElementById('jwt-indicator').textContent = 'JWT_SESSION_ACTIVE';
    document.getElementById('jwt-indicator').className = 'term-green';
    
    logAudit('SECURE_AUTH', `Authenticated successfully as ${role.toUpperCase()}. Session credentials stored.`, name);
    
    // Trigger transition tab
    switchPortalTab('dashboard');
    lucide.createIcons();
    showToast(`Access granted: logged in as ${role.toUpperCase()}`);
}

// ==========================================
// 6. PORTAL SUB-LOGIC: STUDENT FLOWS
// ==========================================
function syncStudentDashboard() {
    // Sync UI to look at active student applications
    const activeApps = appState.studentApplications;
    const countEl = document.getElementById('application-status-count');
    const labelEl = document.getElementById('application-status-lbl');
    const studentName = document.getElementById('student-name-display');
    const studentBatch = document.getElementById('student-batch-display');
    
    studentName.textContent = appState.currentUser;
    
    if (activeApps.length > 0) {
        const lastApp = activeApps[activeApps.length - 1];
        countEl.textContent = activeApps.length;
        labelEl.innerHTML = `${lastApp.program} : <strong style="color:var(--primary);">${lastApp.status.toUpperCase()}</strong>`;
        
        // If approved, show assigned batch
        const approved = appState.approvedStudents.find(s => s.name === appState.currentUser && s.program === lastApp.program);
        if (approved) {
            studentBatch.textContent = approved.batch;
            // Unlock certificates box in ERP
            document.getElementById('cert-box').classList.remove('disabled');
            document.getElementById('cert-download-btn').disabled = false;
            document.getElementById('cert-status-lbl').textContent = 'Program Completed. Verification signature matches.';
        } else {
            studentBatch.textContent = 'Awaiting Manager Verification';
        }
    } else {
        countEl.textContent = '0';
        labelEl.textContent = 'No current specializations';
        studentBatch.textContent = 'Not Registered';
    }
    
    renderLmsSyllabus();
}

function renderLmsSyllabus() {
    const list = document.getElementById('lms-syllabus-list');
    list.innerHTML = '';
    
    // Default software development modules if student hasn't purchased yet
    const activeApps = appState.studentApplications.filter(a => a.status === 'approved');
    let syllabusModules = PROGRAM_TRACKS[0].syllabus; // default
    
    if (activeApps.length > 0) {
        const match = PROGRAM_TRACKS.find(t => t.name === activeApps[0].program);
        if (match) syllabusModules = match.syllabus;
    }
    
    syllabusModules.forEach((mod, idx) => {
        const item = document.createElement('div');
        item.className = `syllabus-item ${idx === 0 ? 'active' : ''}`;
        item.onclick = () => selectLmsLesson(mod, idx);
        item.innerHTML = `
            <span>MODULE 0${idx+1}</span>
            <h4>${mod}</h4>
        `;
        list.appendChild(item);
    });
}

function selectLmsLesson(title, index) {
    document.querySelectorAll('.syllabus-item').forEach((item, idx) => {
        if (idx === index) item.classList.add('active');
        else item.classList.remove('active');
    });
    
    document.getElementById('video-title').textContent = `Module 0${index+1}: ${title}`;
    document.getElementById('lesson-h3').textContent = title;
    document.getElementById('lesson-p').textContent = `Active lecture node explaining the parameters of ${title}. Complete training assignments to finalize evaluation indices.`;
    
    // Reset video mock play
    const videoBox = document.getElementById('video-box');
    videoBox.style.backgroundImage = 'none';
    const overlay = videoBox.querySelector('.video-play-overlay');
    overlay.style.display = 'flex';
}

function startVideoMock() {
    const videoBox = document.getElementById('video-box');
    const overlay = videoBox.querySelector('.video-play-overlay');
    overlay.style.display = 'none';
    
    // Load high tech visualization background on video box
    videoBox.style.backgroundImage = 'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)';
    showToast("Buffering video lesson stream...");
}

// Quiz interactive evaluation
function selectQuizAnswer(btn, isCorrect) {
    const feedback = document.getElementById('quiz-feedback');
    const options = btn.parentElement.querySelectorAll('.btn');
    options.forEach(o => o.disabled = true);
    
    if (isCorrect) {
        btn.style.borderColor = 'var(--accent)';
        btn.style.color = 'var(--accent)';
        feedback.textContent = '✓ Correct option selected! Performance score registered.';
        feedback.className = 'term-green';
    } else {
        btn.style.borderColor = 'var(--danger)';
        btn.style.color = 'var(--danger)';
        feedback.textContent = '✗ Incorrect. Telemetry spikes indicate cache overflow under load spikes.';
        feedback.className = 'term-red';
    }
}

// Simulated Certification download
function downloadMockCert() {
    showToast("Generating certificate hash parameters...");
    setTimeout(() => {
        alert("Verification Success:\nCertificate Hash: SHA256:0F8E3C...C2\nVerified By: FORINO Developers Executive Council.");
    }, 1000);
}

// ==========================================
// 7. PORTAL SUB-LOGIC: PAYMENTS MODULE
// ==========================================
let activePaymentDetails = null;

function initiatePayment(name, price) {
    activePaymentDetails = { name, price };
    
    document.getElementById('pay-item-name').textContent = name;
    
    // Calculate 18% GST
    const basePrice = price;
    const gst = Math.round(basePrice * 0.18);
    const total = basePrice + gst;
    
    document.getElementById('pay-item-price').textContent = `₹${total.toLocaleString()}`;
    
    // Show payment modal drawer
    document.getElementById('payment-modal').classList.add('active');
    switchPayMethod('upi');
}

function switchPayMethod(method) {
    document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.pay-method-panel').forEach(p => p.classList.remove('active'));
    
    const activeTab = Array.from(document.querySelectorAll('.pay-tab')).find(t => t.getAttribute('onclick').includes(method));
    if (activeTab) activeTab.classList.add('active');
    
    document.getElementById(`pay-${method}`).classList.add('active');
}

// Close checkout modal
document.getElementById('payment-close').addEventListener('click', () => {
    document.getElementById('payment-modal').classList.remove('active');
});

// Process Razorpay Mock checkout
function processMockPayment() {
    if (!activePaymentDetails) return;
    
    const basePrice = activePaymentDetails.price;
    const gst = Math.round(basePrice * 0.18);
    const total = basePrice + gst;
    const refHash = 'TXN-' + Math.floor(100000 + Math.random() * 90000);
    
    // Close payment portal drawer
    document.getElementById('payment-modal').classList.remove('active');
    
    // Render printable GST invoice
    const invoiceModal = document.getElementById('invoice-modal');
    const invoiceBody = document.getElementById('invoice-modal-body');
    
    invoiceBody.innerHTML = `
        <div style="font-family:var(--font-mono); font-size:0.8rem; margin-bottom:20px;">
            <p><strong>Invoice Number:</strong> INV-${Date.now().toString().slice(-6)}</p>
            <p><strong>Transaction Ref:</strong> ${refHash}</p>
            <p><strong>Date:</strong> 2026-07-20 // 10:22:31</p>
            <p><strong>Billing Node:</strong> ${appState.currentUser}</p>
        </div>
        <table>
            <thead>
                <tr>
                    <th>Item Description</th>
                    <th>Base Price</th>
                    <th>GST (18%)</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${activePaymentDetails.name}</td>
                    <td>₹${basePrice.toLocaleString()}.00</td>
                    <td>₹${gst.toLocaleString()}.00</td>
                    <td>₹${total.toLocaleString()}.00</td>
                </tr>
            </tbody>
        </table>
        <div style="text-align:right; font-weight:bold; margin-top:20px; font-size:1.1rem;">
            Total Collected: ₹${total.toLocaleString()}.00
        </div>
        <div style="border-top:1px solid #e2e8f0; padding-top:15px; margin-top:30px; font-size:0.75rem; text-align:center; color:#64748b;">
            This is a simulated secure digital invoice generated by FORINO Developers Private Limited under the Central GST Act 2017.
        </div>
        <button class="btn btn-glowing" style="width:100%; margin-top:20px; color:#ffffff;" onclick="closeInvoiceAndSave('${activePaymentDetails.name}', ${total}, '${refHash}')">Acknowledge Invoice</button>
    `;
    
    invoiceModal.classList.add('active');
}

function closeInvoiceModal() {
    document.getElementById('invoice-modal').classList.remove('active');
}

function closeInvoiceAndSave(programName, total, refHash) {
    closeInvoiceModal();
    
    // Add pending payment verification inside Manager list
    appState.pendingPayments.push({
        appId: 'APP-' + Math.floor(1000 + Math.random() * 9000),
        studentName: appState.currentUser,
        programName: programName,
        price: total,
        refHash: refHash
    });
    
    // Register application as pending student-side
    appState.studentApplications.push({
        program: programName,
        price: total,
        status: 'pending'
    });
    
    saveState();
    syncStudentDashboard();
    
    logAudit('PAYMENT_INIT', `Mock payment processed for ${programName}. Total: ₹${total.toLocaleString()}. Transaction reference logged.`, appState.currentUser);
    showToast("Payment details submitted. Awaiting manager approval.");
}

// ==========================================
// 8. PORTAL SUB-LOGIC: MANAGER PORTAL
// ==========================================
function renderManagerQueue() {
    const list = document.getElementById('manager-pending-table-body');
    list.innerHTML = '';
    
    const pending = appState.pendingPayments;
    
    if (pending.length === 0) {
        list.innerHTML = '<tr><td colspan="6" style="text-align:center;">No pending payment verifications found.</td></tr>';
        return;
    }
    
    pending.forEach((p, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.appId}</td>
            <td><strong>${p.studentName}</strong></td>
            <td>${p.programName}</td>
            <td><code style="font-family:var(--font-mono);">${p.refHash}</code></td>
            <td><span style="color:var(--primary);">Awaiting Check</span></td>
            <td>
                <button class="btn btn-outline btn-small" style="border-color:var(--accent); color:var(--accent);" onclick="approveManagerPayment(${idx})">Approve Access</button>
            </td>
        `;
        list.appendChild(tr);
    });
}

function approveManagerPayment(index) {
    const item = appState.pendingPayments[index];
    if (!item) return;
    
    // Change Student application status to approved
    const studAppIndex = appState.studentApplications.findIndex(a => a.program === item.programName && a.status === 'pending');
    if (studAppIndex !== -1) {
        appState.studentApplications[studAppIndex].status = 'approved';
    }
    
    // Allocate to Student profile database
    const batchId = item.programName.includes('AI') ? 'Batch-D' : 'Batch-A';
    appState.approvedStudents.push({
        id: 'FOR-' + Math.floor(100 + Math.random() * 900),
        name: item.studentName,
        program: item.programName,
        batch: batchId,
        grade: 'Pending',
        attendance: 100
    });
    
    // Add to Director simulated revenue history
    appState.revenueHistory.push(appState.revenueHistory[appState.revenueHistory.length - 1] + item.price);
    
    // Remove from pending payment queue
    appState.pendingPayments.splice(index, 1);
    saveState();
    
    logAudit('APP_VERIFICATION', `Approved credentials access parameters for ${item.studentName} on track: ${item.programName}. Batch allocated.`, appState.currentUser);
    showToast("Student specialization credentials unlocked successfully.");
    renderManagerQueue();
}

function handleManagerCreateBatch(e) {
    e.preventDefault();
    const id = document.getElementById('manager-batch-id').value;
    const program = document.getElementById('manager-batch-program').value;
    const trainer = document.getElementById('manager-batch-trainer').value;
    
    logAudit('BATCH_ALLOCATION', `Constructed new batch node: ${id} allocated for program track: ${program}. Assigned Trainer: ${trainer}`, appState.currentUser);
    showToast(`Batch cohort ${id} successfully initialized.`);
    document.getElementById('manager-batch-form').reset();
}

// ==========================================
// 9. PORTAL SUB-LOGIC: TRAINER FLOWS
// ==========================================
function renderTrainerBatches() {
    const list = document.getElementById('trainer-batches-table-body');
    list.innerHTML = '';
    
    // Fetch distinct batches assigned
    const rows = [
        { batch: 'Batch-A', program: 'Software Development Internship', schedule: 'MWF // 10:00 AM', strength: 24, status: 'ONLINE' },
        { batch: 'Batch-D', program: 'Artificial Intelligence Specialization', schedule: 'TTS // 02:00 PM', strength: 24, status: 'ONLINE' }
    ];
    
    rows.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${r.batch}</strong></td>
            <td>${r.program}</td>
            <td>${r.schedule}</td>
            <td>${r.strength} Students</td>
            <td><span class="term-green">${r.status}</span></td>
        `;
        list.appendChild(tr);
    });
    
    // Load student grading rows
    const gradingBody = document.getElementById('trainer-grading-table-body');
    gradingBody.innerHTML = '';
    
    const pendingStudents = appState.approvedStudents.filter(s => s.grade === 'Pending');
    if (pendingStudents.length === 0) {
        gradingBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No pending student evaluations queue found.</td></tr>';
        return;
    }
    
    pendingStudents.forEach((s, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${s.id}</td>
            <td><strong>${s.name}</strong></td>
            <td>Module 01: Core Systems Setup</td>
            <td><code style="font-family:var(--font-mono);">setup.py</code></td>
            <td>Awaiting Grading</td>
            <td>
                <button class="btn btn-outline btn-small" onclick="assignTrainerScore('${s.name}', 'A')">Score: A</button>
                <button class="btn btn-outline btn-small" onclick="assignTrainerScore('${s.name}', 'B')">Score: B</button>
            </td>
        `;
        gradingBody.appendChild(tr);
    });
}

function assignTrainerScore(studentName, score) {
    const match = appState.approvedStudents.find(s => s.name === studentName && s.grade === 'Pending');
    if (match) {
        match.grade = score;
        saveState();
        logAudit('EVALUATION_INDEX', `Assigned grade score [${score}] to student: ${studentName}. Verified.`, appState.currentUser);
        showToast(`Grade marked successfully: Score ${score}`);
        renderTrainerBatches();
    }
}

function handleTrainerUpload(e) {
    e.preventDefault();
    const batch = document.getElementById('trainer-upload-batch').value;
    const title = document.getElementById('trainer-upload-title').value;
    const url = document.getElementById('trainer-upload-url').value;
    
    appState.materials.push({ batch, title, url });
    saveState();
    logAudit('LMS_DISPATCH', `Uploaded new study syllabus slide files to Batch ${batch}: ${title}.`, appState.currentUser);
    showToast("Course materials compiled and published successfully.");
    document.getElementById('trainer-upload-form').reset();
}

// ==========================================
// 10. PORTAL SUB-LOGIC: COLLEGE FLOWS
// ==========================================
function renderCollegePanel() {
    const list = document.getElementById('college-students-table-body');
    list.innerHTML = '';
    
    // Fetch all approved students
    appState.approvedStudents.forEach(s => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${s.id}</td>
            <td><strong>${s.name}</strong></td>
            <td>${s.program}</td>
            <td><strong style="color:var(--primary);">${s.grade}</strong></td>
            <td>${s.attendance}%</td>
            <td><span class="term-green">ENROLLED</span></td>
        `;
        list.appendChild(tr);
    });
}

// ==========================================
// 11. PORTAL SUB-LOGIC: DIRECTOR AUDIT
// ==========================================
function renderAuditLogs() {
    const logBox = document.getElementById('audit-logs-display');
    if (!logBox) return;
    
    logBox.innerHTML = '';
    appState.auditLogs.forEach(log => {
        const p = document.createElement('p');
        p.innerHTML = `
            <span class="term-blue">[${log.time}]</span> 
            <strong class="${log.type.includes('AUTH') ? 'term-red' : 'term-green'}">[${log.type}]</strong> 
            ${log.msg} 
            <span class="term-muted">(${log.user})</span>
        `;
        logBox.appendChild(p);
    });
}

// ==========================================
// 12. DYNAMIC CHART.JS GRAPH VISUALIZATIONS (LIGHT THEME)
// ==========================================
let collegePlacementChart = null;
let directorRevenueChart = null;
let directorEnrollmentChart = null;

function renderCollegeCharts() {
    const ctx = document.getElementById('college-placement-chart');
    if (!ctx) return;
    
    if (collegePlacementChart) collegePlacementChart.destroy();
    
    collegePlacementChart = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['2023 Batch', '2024 Batch', '2025 Summer', '2026 Active'],
            datasets: [{
                label: 'Hiring Placements Rate (%)',
                data: [65, 78, 85, 92],
                backgroundColor: 'rgba(37, 99, 235, 0.45)', // royal blue
                borderColor: '#2563eb',
                borderWidth: 2,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(15, 23, 42, 0.05)' }, ticks: { color: '#475569' } },
                x: { grid: { display: false }, ticks: { color: '#475569' } }
            },
            plugins: { 
                legend: { labels: { color: '#0f172a' } }
            }
        }
    });
}

function renderDirectorCharts() {
    const revCtx = document.getElementById('director-revenue-chart');
    const enrollCtx = document.getElementById('director-enrollment-chart');
    
    if (!revCtx || !enrollCtx) return;
    
    if (directorRevenueChart) directorRevenueChart.destroy();
    if (directorEnrollmentChart) directorEnrollmentChart.destroy();
    
    // Revenue Line Chart
    directorRevenueChart = new Chart(revCtx.getContext('2d'), {
        type: 'line',
        data: {
            labels: ['Node Q1', 'Node Q2', 'Node Q3', 'Node Q4', 'Node Q5'],
            datasets: [{
                label: 'Revenue Index (₹)',
                data: appState.revenueHistory,
                borderColor: '#7c3aed', // Violet
                backgroundColor: 'rgba(124, 58, 237, 0.06)',
                fill: true,
                tension: 0.4,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: 'rgba(15, 23, 42, 0.05)' }, ticks: { color: '#475569' } },
                x: { grid: { display: false }, ticks: { color: '#475569' } }
            },
            plugins: { legend: { labels: { color: '#0f172a' } } }
        }
    });
    
    // Enrollment distribution pie
    directorEnrollmentChart = new Chart(enrollCtx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Software Dev', 'AI Nodes', 'IoT/Embedded', 'Cloud Grids'],
            datasets: [{
                data: [45, 30, 15, 10],
                backgroundColor: [
                    'rgba(37, 99, 235, 0.65)',
                    'rgba(124, 58, 237, 0.65)',
                    'rgba(5, 150, 105, 0.65)',
                    'rgba(217, 119, 6, 0.65)'
                ],
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#0f172a' } } }
        }
    });
    
    // Sync Director numbers
    document.getElementById('director-total-students').textContent = (4820 + appState.approvedStudents.length).toLocaleString();
    const lastRevVal = appState.revenueHistory[appState.revenueHistory.length - 1];
    document.getElementById('director-total-revenue').textContent = `₹${lastRevVal.toLocaleString()}`;
    
    renderAuditLogs();
}

// ==========================================
// 12.5. INTERACTIVE COLLABORATION PATHWAY CONSOLE
// ==========================================
const INTEGRATION_PHASE_DETAILS = {
    init: {
        title: 'Phase 01: Node Initialization',
        badge: 'SETUP COMPLETE',
        statusColor: '#059669', // green
        desc: 'FORINO collaborates with client colleges to set up physics/IoT compute workstations. MOU signing establishes dedicated on-campus Innovation Lab environments.',
        deliverables: ['Physical workspace allocation', 'Intel computing nodes setup', 'High-speed network configurations'],
        metrics: { key: 'Active Labs Configured', val: '15+ Campus Units' }
    },
    align: {
        title: 'Phase 02: Syllabus Alignment',
        badge: 'SYNCHRONIZED',
        statusColor: '#2563eb', // blue
        desc: 'Curriculum requirements are customized to bridge specific college needs. We sync LMS accounts for students and assign senior developer trainers to the cohort.',
        deliverables: ['Custom syllabus integration', 'LMS portal accounts synchronization', 'Dedicated expert trainer allocations'],
        metrics: { key: 'Student Accounts Synchronized', val: '2,400+ Nodes' }
    },
    sandbox: {
        title: 'Phase 03: Sandbox Prototyping',
        badge: 'ACTIVE RUNNING',
        statusColor: '#7c3aed', // purple
        desc: 'Students transition from theory to building live sandbox systems. Projects like the BCU Guest Recruitment Portal are developed under strict source control audits.',
        deliverables: ['GitHub organization setup', 'Codebase review milestones', 'Weekly sprint demos evaluation'],
        metrics: { key: 'Delivered Projects Repositories', val: '850+ Repositories' }
    },
    dispatch: {
        title: 'Phase 04: Placement Dispatch',
        badge: 'ONGOING DRIVE',
        statusColor: '#d97706', // amber
        desc: 'Qualified candidates with verified project metrics are dispatched to our corporate placement partners (including Wipro, Intel, and Tech Mahindra) for final hiring rounds.',
        deliverables: ['Resume semantic evaluations', 'Direct mock interviews grading', 'Hiring ledger confirmation'],
        metrics: { key: 'Successful Hiring Rate', val: '92% Placed' }
    }
};

function selectIntegrationPhase(id) {
    const data = INTEGRATION_PHASE_DETAILS[id];
    if (!data) return;
    
    // Toggle active row styling
    const rows = document.querySelectorAll('.integration-step-row');
    rows.forEach(row => {
        if (row.getAttribute('onclick').includes(id)) {
            row.classList.add('active');
        } else {
            row.classList.remove('active');
        }
    });
    
    // Update Console panel
    const consolePanel = document.getElementById('integration-phase-details');
    if (!consolePanel) return;
    
    consolePanel.innerHTML = `
        <span class="hud-tag" style="color:${data.statusColor}; border-color:${data.statusColor};">${data.badge}</span>
        <h3 style="margin-top: 14px; font-family:var(--font-header); font-size:1.6rem; color:var(--text-main);">${data.title}</h3>
        <p style="font-size:0.95rem; color:var(--text-muted); line-height:1.5; margin-bottom:20px;">${data.desc}</p>
        
        <h4 style="font-size:0.85rem; text-transform:uppercase; color:var(--text-main); font-family:var(--font-mono); margin-bottom:10px;">Phase Milestones:</h4>
        <ul style="list-style:none; padding-left:0; display:flex; flex-direction:column; gap:8px; margin-bottom:24px;">
            ${data.deliverables.map(item => `<li style="font-size:0.88rem; color:var(--text-muted); display:flex; align-items:center; gap:8px;"><span style="color:${data.statusColor}; font-weight:bold;">&check;</span> ${item}</li>`).join('')}
        </ul>

        <div class="console-metric-row" style="border-top:1px solid var(--glass-border); padding-top:20px;">
            <div class="console-metric-box" style="width:100%;">
                <div class="console-metric-val" style="color:${data.statusColor};">${data.metrics.val}</div>
                <div class="console-metric-lbl">${data.metrics.key}</div>
            </div>
        </div>
    `;
}

// Bind to window context
window.selectIntegrationPhase = selectIntegrationPhase;

// ==========================================
// 13. AI COCKPIT WIDGETS
// ==========================================

// Career Advisor simulated messages responses
const AI_REPLY_VECTORS = {
    'ai': "I recommend starting with our AI Specialization Track. It covers neural net architectures, transformer models, and semantic lookup configurations. This track has high placement outcomes in data teams.",
    'software': "Our Software Development program is ideal for core systems engineers. It details OOP blueprints, design patterns, and compiled database index architectures.",
    'embedded': "If you wish to program microcontrollers or manage physical sensor arrays, look at our Embedded Systems and IoT pathways.",
    'help': "You can ask me about our courses, career growth in Software engineering, or tips to clear developer interviews."
};

function sendAiChatMessage() {
    const input = document.getElementById('ai-chat-input');
    const msg = input.value.trim().toLowerCase();
    if (!msg) return;
    
    const chat = document.getElementById('ai-chat-window');
    
    // Render user message
    const userMsg = document.createElement('div');
    userMsg.className = 'ai-chat-msg user';
    userMsg.innerHTML = `<strong>You:</strong> ${input.value}`;
    chat.appendChild(userMsg);
    
    // Scroll chat down
    chat.scrollTop = chat.scrollHeight;
    input.value = '';
    
    // Generate simulated AI reply
    let reply = "I am mapping your request to our course schemas. Try asking about 'AI courses', 'Software tracks', or 'Embedded systems'.";
    
    for (const key in AI_REPLY_VECTORS) {
        if (msg.includes(key)) {
            reply = AI_REPLY_VECTORS[key];
            break;
        }
    }
    
    setTimeout(() => {
        const systemMsg = document.createElement('div');
        systemMsg.className = 'ai-chat-msg system';
        systemMsg.innerHTML = `<strong>AI Core Advisor:</strong> ${reply}`;
        chat.appendChild(systemMsg);
        chat.scrollTop = chat.scrollHeight;
    }, 800);
}

// AI Resume analyzer scanning animation
function triggerResumeScan() {
    const dropzone = document.querySelector('.resume-dropzone');
    const result = document.getElementById('resume-scan-result');
    
    dropzone.innerHTML = `<i data-lucide="loader" class="pulse-dot" style="width:36px; height:36px;"></i><span>Processing semantic segments...</span>`;
    lucide.createIcons();
    result.style.display = 'none';
    
    setTimeout(() => {
        dropzone.innerHTML = `<i data-lucide="scan-face"></i><span>Select Resume Profile</span>`;
        lucide.createIcons();
        
        result.innerHTML = `
            <h5 style="color:var(--text-main); margin-bottom:10px;">Resume Audit Complete</h5>
            <p><strong>Computed Match Score:</strong> <strong class="term-green">84 / 100</strong></p>
            <p><strong>Keyword Matches:</strong> Python, OOP, React, Git, CI/CD</p>
            <p style="color:var(--primary); margin-top:8px;"><strong>Optimization Suggestion:</strong> Add database concurrency telemetry keywords to increase candidate filtering score by 12%.</p>
        `;
        result.style.display = 'block';
    }, 2000);
}

// AI Interview Prep
function evaluateInterviewAnswer() {
    const answer = document.getElementById('interview-answer').value.trim();
    const feedback = document.getElementById('interview-feedback');
    
    if (!answer) return;
    
    feedback.innerHTML = `Evaluating semantic answer vectors...`;
    feedback.style.display = 'block';
    
    setTimeout(() => {
        feedback.innerHTML = `
            <h5 style="color:var(--text-main); margin-bottom:8px;">Interview Grader Telemetry</h5>
            <p><strong>Answer Alignment:</strong> <strong class="term-green">HIGH</strong></p>
            <p>Your answer successfully highlighted that Transformers manage dependencies through parallel Self-Attention heads, avoiding the sequential loop delays found in LSTM cells.</p>
            <p><strong>Next Question:</strong> Q: Explain the architectural role of a Database Connection Pool under load spikes.</p>
        `;
        document.getElementById('interview-question').textContent = "Q: Explain the architectural role of a Database Connection Pool under load spikes.";
        document.getElementById('interview-answer').value = '';
    }, 1800);
}

// ==========================================
// 14. MOCK SYSTEM SHELL (LAB TERMINAL - LIGHT THEME)
// ==========================================
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('lab-terminal-output');

const TERMINAL_COMMANDS = {
    'help': "List of available command lines:<br>- <code>list papers</code> : Show registered manuscripts in IEEE/IJCSIS.<br>- <code>run simulation</code> : Run Edge node thread load simulator.<br>- <code>clear</code> : Wipe terminal registers.",
    'list papers': "Retrieving publication registry logs...<br>- [IEEE-2026] Distributed Edge Intelligence in IoT Clusters.<br>- [IJCSIS-2026] Concurrency balancing in DMS Bengaluru City Univ recruitment.",
    'run simulation': "Constructing thread clusters...<br>Allocating memory index registers...<br>Thread [01] state: SECURE<br>Thread [02] state: RUNNING<br>Average transaction latency: <span class='term-green'>12 ms</span>. Uptime: 99.99%.",
    'optimize buffer': "Scanning database pool channels...<br>Thread buffer allocations optimized from 500 to 1200 indexes.<br>Pool state: <span class='term-green'>EXCELLENT STATUS</span>."
};

terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim().toLowerCase();
        terminalInput.value = '';
        
        // Print Prompt line
        const promptLine = document.createElement('p');
        promptLine.innerHTML = `<span class="term-prompt">forino@guest:~$</span> ${cmd}`;
        terminalOutput.appendChild(promptLine);
        
        if (cmd === 'clear') {
            terminalOutput.innerHTML = '';
            return;
        }
        
        const reply = TERMINAL_COMMANDS[cmd] || `<span class="term-red">Command not recognized. Type "help" to view parameters.</span>`;
        const replyLine = document.createElement('p');
        replyLine.innerHTML = reply;
        terminalOutput.appendChild(replyLine);
        
        // Scroll terminal bottom
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
});

// ==========================================
// 15. TOAST NOTIFICATIONS
// ==========================================
function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span style="margin-right:12px; color:var(--primary); font-weight:bold;">&check;</span>
        <span style="font-size:0.85rem; font-family:var(--font-mono);">${msg}</span>
    `;
    container.appendChild(toast);
    
    // Trigger transition
    requestAnimationFrame(() => toast.classList.add('show'));
    
    setTimeout(() => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove());
    }, 3500);
}

// ==========================================
// 16. CORE INITIALIZATION HOOKS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Particle Canvas Setup
    resizeCanvas();
    initParticles();
    animateParticles();
    
    // 2. Load lists
    initMockData();
    renderInternships();
    renderCourses('beginner');
    renderProjects();
    renderTestimonials();
    selectIntegrationPhase('init');
    
    // 3. Icons
    lucide.createIcons();

    // Mobile Navigation Drawer actions
    const burger = document.getElementById('mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const closeDrawerBtn = document.getElementById('drawer-close');
    
    burger.addEventListener('click', () => drawer.classList.add('active'));
    closeDrawerBtn.addEventListener('click', () => drawer.classList.remove('active'));

    // Modal Close Triggers
    const detailModal = document.getElementById('detail-modal');
    const detailModalClose = document.getElementById('detail-modal-close');
    const detailModalBackdrop = document.getElementById('detail-modal-backdrop');
    
    if (detailModalClose) {
        detailModalClose.addEventListener('click', () => {
            detailModal.classList.remove('active');
        });
    }
    if (detailModalBackdrop) {
        detailModalBackdrop.addEventListener('click', () => {
            detailModal.classList.remove('active');
        });
    }

    // Payment Backdrop Close
    const payBackdrop = document.getElementById('payment-backdrop');
    if (payBackdrop) {
        payBackdrop.addEventListener('click', () => {
            document.getElementById('payment-modal').classList.remove('active');
        });
    }

    // General Escape Key Dismissal
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (detailModal) detailModal.classList.remove('active');
            const payModal = document.getElementById('payment-modal');
            if (payModal) payModal.classList.remove('active');
            const invoiceModal = document.getElementById('invoice-modal');
            if (invoiceModal) invoiceModal.classList.remove('active');
        }
    });

    // ==========================================
    // Intersection Observer for Scroll Trigger Animations
    // ==========================================
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            } else {
                entry.target.classList.remove('in-view');
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.section-container, .hero-section, .final-cta-section').forEach(sec => {
        scrollObserver.observe(sec);
    });

    // ==========================================
    // Intersection Observer for Typewriter Effect
    // ==========================================
    const typingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const el = entry.target;
            if (entry.isIntersecting) {
                if (!el.classList.contains('typed-done')) {
                    el.classList.add('typed-done');
                    const text = el.getAttribute('data-type-text') || el.textContent;
                    el.setAttribute('data-type-text', text);
                    el.textContent = '';
                    let i = 0;
                    const speed = parseInt(el.getAttribute('data-type-speed') || '40', 10);
                    function type() {
                        if (i < text.length) {
                            el.textContent += text.charAt(i);
                            i++;
                            setTimeout(type, speed);
                        }
                    }
                    type();
                }
            } else {
                el.classList.remove('typed-done');
                el.textContent = el.getAttribute('data-type-text') || el.textContent;
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.typing-text').forEach(el => {
        if (!el.getAttribute('data-type-text')) {
            el.setAttribute('data-type-text', el.textContent.trim());
        }
        typingObserver.observe(el);
    });
});
