/* =======================
   3D BACKGROUND (THREE.JS)
======================= */

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg"),
  antialias: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 30;

/* Geometry */
const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
const material = new THREE.MeshStandardMaterial({
  color: 0x00c6ff,
  wireframe: true
});

const torus = new THREE.Mesh(geometry, material);
scene.add(torus);

/* Lights */
const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(20, 20, 20);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(pointLight, ambientLight);

/* Stars */
function addStar() {
  const geometry = new THREE.SphereGeometry(0.25, 24, 24);
  const material = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const star = new THREE.Mesh(geometry, material);

  const [x, y, z] = Array(3)
    .fill()
    .map(() => THREE.MathUtils.randFloatSpread(100));

  star.position.set(x, y, z);
  scene.add(star);
}

Array(300).fill().forEach(addStar);

/* Animation */
function animate() {
  requestAnimationFrame(animate);

  torus.rotation.x += 0.003;
  torus.rotation.y += 0.002;

  renderer.render(scene, camera);
}

animate();

/* Resize */
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

/* =======================
   FORM VALIDATION
======================= */

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  clearErrors();

  const user = username.value.trim();
  const emailVal = email.value.trim();
  const pass = password.value.trim();

  let valid = true;

  if (user.length < 3) {
    showError("userError", "Username must be at least 3 characters");
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    showError("emailError", "Invalid email format");
    valid = false;
  }

  if (!/^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(pass)) {
    showError(
      "passError",
      "Password must have 6+ chars, letter & number"
    );
    valid = false;
  }

  if (valid) {
    document.getElementById("success").innerText =
      "Registration Successful 🚀";
    this.reset();
  }
});

function showError(id, msg) {
  document.getElementById(id).innerText = msg;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(e => e.innerText = "");
  document.getElementById("success").innerText = "";
}
