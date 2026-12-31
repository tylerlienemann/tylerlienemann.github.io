import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// ==========================================
// 1. Portfolio Projects Data
// ==========================================
const projects = [
  {
    id: "led-wall",
    title: "Continuous Modular LED Video Wall",
    category: "cad",
    categoryLabel: "CAD & Product Design",
    badge: "3D Ready",
    badgeType: "",
    summary:
      "Designed a 4-inch PETG modular frame system with a stud-independent sliding C-channel mount and magnetic cartridge interface for a 62-foot, 234-tile display.",
    challenge:
      "Create a seamless, serviceable mounting architecture for 234 individual LED tiles spanning 62 feet without relying on fixed wall-stud spacing.",
    approach:
      "Engineered a 4-inch 3D-printed PETG frame section paired with a sliding C-channel rail for flexible stud alignment and magnetic cartridges for rapid front-side maintenance.",
    impact:
      "Delivered a scalable, repeatable mechanical layout that simplifies installation tolerances across a large-format display.",
    tags: ["SolidWorks", "PETG 3D Printing", "C-Channel Mount", "Magnetic Cartridge"],
    preset3D: "frame"
  },
  {
    id: "hydrant-sensor",
    title: "Smart Fire Hydrant Sensor (Hydrant Care System)",
    category: "cad",
    categoryLabel: "CAD & Product Design",
    badge: "3D Ready",
    badgeType: "",
    summary:
      "Engineered a hinged two-piece clamshell housing with pin-and-hole alignment and an 8-hole ring-mounted enclosure for a collaborative sonar leak-detection project.",
    challenge:
      "Protect sensitive sonar leak-detection electronics in harsh outdoor municipal environments while keeping installation fast for utility crews.",
    approach:
      "Modeled a two-piece hinged clamshell featuring integrated pin-and-hole alignment features and a secure 8-hole ring-mounted enclosure interface.",
    impact:
      "Enabled repeatable sensor alignment and durable field mounting for the team's smart water-infrastructure prototype.",
    tags: ["CAD Enclosure", "Clamshell Design", "DFM", "Sonar Leak Detection"],
    preset3D: "clamshell"
  },
  {
    id: "delivery-robot",
    title: "Autonomous Line-Following Delivery Robot",
    category: "robotics",
    categoryLabel: "Robotics & Mechatronics",
    badge: "Mechatronics",
    badgeType: "",
    summary:
      "Built an autonomous delivery robot combining a SolidWorks-designed 3D-printed chassis, hinged delivery compartments, Arduino electronics, and C++ control logic.",
    challenge:
      "Integrate mechanical cargo handling with reliable autonomous navigation in a compact, lightweight platform.",
    approach:
      "Designed the custom chassis and hinged compartments in SolidWorks, fabricated components via 3D printing, and programmed closed-loop line-following and delivery routines in C++ on Arduino.",
    impact:
      "Successfully demonstrated end-to-end autonomous navigation and controlled payload drop-off.",
    tags: ["SolidWorks", "Arduino", "C++", "3D Printing", "Mechatronics"]
  },
  {
    id: "mitsubishi-internship",
    title: "Mitsubishi Electric Power Products Internship",
    category: "industry",
    categoryLabel: "Industry Experience",
    badge: "NDA Protected",
    badgeType: "nda",
    summary:
      "Redesigned an HVAC inverter heatsink mount, authored transit power unit transport/overhaul procedures, and migrated engineering workflows from SharePoint to YouTrack.",
    challenge:
      "Improve hardware mounting reliability, standardize heavy transit power equipment handling, and modernize cross-team engineering tracking.",
    approach:
      "Executed CAD redesigns for the inverter heatsink mount, documented step-by-step transport and overhaul procedures, and structured issue-tracking pipelines in YouTrack.",
    impact:
      "Streamlined engineering documentation and maintenance workflows. (Note: Proprietary 3D CAD files are omitted to respect NDA requirements.)",
    tags: ["HVAC Inverter", "Heatsink Mount", "YouTrack", "SyteLine", "Procedures"]
  },
  {
    id: "trim-clip",
    title: "Automotive Trim Clip Reverse Engineering",
    category: "cad",
    categoryLabel: "CAD & Product Design",
    badge: "Meehl Commons",
    badgeType: "",
    summary:
      "Reverse-engineered and iteratively 3D-printed obsolete replacement trim clips for a classic car restoration at Meehl Innovation Commons.",
    challenge:
      "Replace brittle, discontinued OEM automotive clips where exact snap-fit retention and dimensional tolerances were critical.",
    approach:
      "Measured worn sample geometry, recreated parametric CAD models, and ran rapid print-test iterations to dial in clip flex and retention force.",
    impact:
      "Produced functional drop-in replacement parts that saved the restoration project from costly custom tooling.",
    tags: ["Reverse Engineering", "Snap-Fit CAD", "Rapid Prototyping", "3D Printing"]
  },
  {
    id: "wheeled-launcher",
    title: "Team-Built Wheeled Launcher",
    category: "robotics",
    categoryLabel: "Robotics & Hardware",
    badge: "1st Place",
    badgeType: "award",
    summary:
      "Designed and built an adjustable motorized basketball and bowling ball launcher that earned 1st place in engineering competition.",
    challenge:
      "Achieve repeatable launch trajectories and adjustable power across different ball weights and competition targets.",
    approach:
      "Collaborated on the structural frame, motorized flywheel drive, and adjustable launch angle mechanism, tuning wheel speed and grip through iterative testing.",
    impact:
      "Secured 1st place overall for accuracy, reliability, and mechanical robustness.",
    tags: ["Mechanical Design", "Motorized Flywheel", "Prototyping", "Competition"]
  }
];

// ==========================================
// 2. Render Projects & Filtering
// ==========================================
const projectsGrid = document.getElementById("projectsGrid");
const filterBar = document.getElementById("filterBar");

function renderProjects(filter = "all") {
  projectsGrid.innerHTML = "";
  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-top">
        <span class="project-cat">${project.categoryLabel}</span>
        <span class="badge-pill ${project.badgeType}">${project.badge}</span>
      </div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="tag-list">
        ${project.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
      <div class="card-cta">View Engineering Breakdown →</div>
    `;
    card.addEventListener("click", () => openModal(project));
    projectsGrid.appendChild(card);
  });
}

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

renderProjects();

// ==========================================
// 3. Project Detail Modal
// ==========================================
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openModal(project) {
  modalBody.innerHTML = `
    <span class="project-cat">${project.categoryLabel}</span>
    <h2 id="modalTitle" style="margin: 6px 0 12px;">${project.title}</h2>
    <div class="tag-list" style="margin-bottom: 16px;">
      ${project.tags.map((t) => `<span>${t}</span>`).join("")}
    </div>
    <div class="modal-section">
      <h4>Challenge</h4>
      <p>${project.challenge}</p>
    </div>
    <div class="modal-section">
      <h4>Engineering Approach</h4>
      <p>${project.approach}</p>
    </div>
    <div class="modal-section">
      <h4>Result &amp; Impact</h4>
      <p>${project.impact}</p>
    </div>
    ${
      project.preset3D
        ? `<div style="margin-top: 22px;">
             <button class="btn btn-primary btn-sm" id="modalLoad3DBtn">Inspect Demo in 3D Lab →</button>
           </div>`
        : ""
    }
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  const btn3d = document.getElementById("modalLoad3DBtn");
  if (btn3d) {
    btn3d.addEventListener("click", () => {
      closeModal();
      loadPresetModel(project.preset3D);
      document.getElementById("cad-viewer").scrollIntoView({ behavior: "smooth" });
    });
  }
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ==========================================
// 4. Mobile Nav & Footer Year
// ==========================================
document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ==========================================
// 5. Interactive Three.js 3D CAD Viewer
// ==========================================
const container = document.getElementById("threeCanvasContainer");
const statusEl = document.getElementById("viewerStatus");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);
camera.position.set(4.5, 3.2, 5.2);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.6;

// Studio CAD Lighting
scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
keyLight.position.set(6, 10, 7);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.9);
fillLight.position.set(-6, 4, -5);
scene.add(fillLight);

// Reference Engineering Grid
const gridHelper = new THREE.GridHelper(10, 20, 0x38bdf8, 0x1e293b);
gridHelper.position.y = -1.6;
scene.add(gridHelper);

let activeGroup = new THREE.Group();
scene.add(activeGroup);

let wireframeEnabled = false;

const primaryMat = new THREE.MeshStandardMaterial({
  color: 0x38bdf8,
  metalness: 0.35,
  roughness: 0.35
});
const accentMat = new THREE.MeshStandardMaterial({
  color: 0x94a3b8,
  metalness: 0.65,
  roughness: 0.25
});
const darkMat = new THREE.MeshStandardMaterial({
  color: 0x1e293b,
  metalness: 0.4,
  roughness: 0.5
});

function clearActiveGroup() {
  while (activeGroup.children.length > 0) {
    activeGroup.remove(activeGroup.children[0]);
  }
}

function applyWireframe(obj, enabled) {
  obj.traverse((child) => {
    if (child.isMesh && child.material) {
      child.material.wireframe = enabled;
    }
  });
}

// Procedural Demo 1: Modular LED Wall Frame + C-Channel Mount
function buildFrameDemo() {
  const g = new THREE.Group();

  // Outer 4-inch style modular frame
  const barH = new THREE.BoxGeometry(3.2, 0.25, 0.45);
  const barV = new THREE.BoxGeometry(0.25, 2.2, 0.45);

  const topBar = new THREE.Mesh(barH, primaryMat);
  topBar.position.y = 1.1;
  const botBar = new THREE.Mesh(barH, primaryMat);
  botBar.position.y = -1.1;
  const leftBar = new THREE.Mesh(barV, primaryMat);
  leftBar.position.x = -1.475;
  const rightBar = new THREE.Mesh(barV, primaryMat);
  rightBar.position.x = 1.475;

  // Rear sliding C-channel rail
  const rail = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.35, 0.22), accentMat);
  rail.position.set(0, 0, -0.42);

  // Magnetic cartridge corner pucks
  const puckGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.12, 24);
  const corners = [
    [-1.15, 0.78],
    [1.15, 0.78],
    [-1.15, -0.78],
    [1.15, -0.78]
  ];
  corners.forEach(([x, y]) => {
    const puck = new THREE.Mesh(puckGeo, accentMat);
    puck.rotation.x = Math.PI / 2;
    puck.position.set(x, y, 0.22);
    g.add(puck);
  });

  // Inner backing plate
  const plate = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.85, 0.08), darkMat);
  plate.position.z = -0.1;

  g.add(topBar, botBar, leftBar, rightBar, rail, plate);
  return g;
}

// Procedural Demo 2: Smart Fire Hydrant Ring & Clamshell Concept
function buildClamshellDemo() {
  const g = new THREE.Group();

  // Outer 8-hole mounting flange
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.22, 20, 48), primaryMat);
  ring.rotation.x = Math.PI / 2;
  g.add(ring);

  // 8 bolt bosses around the ring
  const boltGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.48, 16);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const bolt = new THREE.Mesh(boltGeo, accentMat);
    bolt.position.set(Math.cos(angle) * 1.35, 0.04, Math.sin(angle) * 1.35);
    g.add(bolt);
  }

  // Clamshell sensor dome
  const dome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.05, 1.0, 32),
    darkMat
  );
  dome.position.y = 0.45;
  g.add(dome);

  // Hinge pin detail
  const hinge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.9, 16),
    accentMat
  );
  hinge.position.set(1.08, 0.45, 0);
  g.add(hinge);

  return g;
}

function fitCameraToObject(object) {
  const box = new THREE.Box3().setFromObject(object);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  object.position.sub(center);

  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = 3.2 / maxDim;
  object.scale.multiplyScalar(scale);

  camera.position.set(4.5, 3.2, 5.2);
  controls.target.set(0, 0, 0);
  controls.update();
}

function loadPresetModel(type) {
  clearActiveGroup();
  const model = type === "clamshell" ? buildClamshellDemo() : buildFrameDemo();
  activeGroup.add(model);
  fitCameraToObject(model);
  applyWireframe(activeGroup, wireframeEnabled);

  document.getElementById("presetFrameBtn").classList.toggle("active", type === "frame");
  document.getElementById("presetClamshellBtn").classList.toggle("active", type === "clamshell");
  statusEl.textContent =
    type === "clamshell"
      ? "Loaded: Hydrant 8-Hole Ring & Clamshell Concept • Drag to Orbit"
      : "Loaded: Modular LED Wall Frame Concept • Drag to Orbit";
}

// Load initial preset
loadPresetModel("frame");

// Toolbar Events
document.getElementById("presetFrameBtn").addEventListener("click", () => loadPresetModel("frame"));
document.getElementById("presetClamshellBtn").addEventListener("click", () => loadPresetModel("clamshell"));

const wireBtn = document.getElementById("toggleWireframeBtn");
wireBtn.addEventListener("click", () => {
  wireframeEnabled = !wireframeEnabled;
  applyWireframe(activeGroup, wireframeEnabled);
  wireBtn.classList.toggle("active", wireframeEnabled);
  wireBtn.textContent = `Wireframe: ${wireframeEnabled ? "On" : "Off"}`;
});

const rotBtn = document.getElementById("toggleRotateBtn");
rotBtn.addEventListener("click", () => {
  controls.autoRotate = !controls.autoRotate;
  rotBtn.classList.toggle("active", controls.autoRotate);
  rotBtn.textContent = `Auto-Rotate: ${controls.autoRotate ? "On" : "Off"}`;
});

document.getElementById("resetCameraBtn").addEventListener("click", () => {
  camera.position.set(4.5, 3.2, 5.2);
  controls.target.set(0, 0, 0);
  controls.update();
});

// Load Local .STL or .GLB File in Browser
document.getElementById("cadFileInput").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  const ext = file.name.split(".").pop().toLowerCase();

  if (ext === "stl") {
    const loader = new STLLoader();
    loader.load(url, (geometry) => {
      clearActiveGroup();
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry, primaryMat.clone());
      activeGroup.add(mesh);
      fitCameraToObject(mesh);
      applyWireframe(activeGroup, wireframeEnabled);
      statusEl.textContent = `Loaded STL: ${file.name} • Drag to Orbit`;
      URL.revokeObjectURL(url);
    });
  } else if (ext === "glb" || ext === "gltf") {
    const loader = new GLTFLoader();
    loader.load(url, (gltf) => {
      clearActiveGroup();
      activeGroup.add(gltf.scene);
      fitCameraToObject(gltf.scene);
      applyWireframe(activeGroup, wireframeEnabled);
      statusEl.textContent = `Loaded GLB: ${file.name} • Drag to Orbit`;
      URL.revokeObjectURL(url);
    });
  } else {
    statusEl.textContent = "Unsupported file. Please export your CAD part as .STL or .GLB.";
  }
});

// Handle Window Resize
window.addEventListener("resize", () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

// Animation Loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
