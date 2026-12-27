(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mount = document.querySelector(".orbit");
  const hero = document.querySelector("#home");
  if (!window.gsap || reduced.matches) return;
  const motion = gsap.matchMedia();
  motion.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from("#home small,#home h1,#home p,.actions", {
      y: 16,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: "power2.out",
    });
    gsap.from(".badge3d", {
      scale: 0.65,
      duration: 0.75,
      stagger: 0.1,
      ease: "back.out(1.5)",
    });
  });
  if (!window.THREE) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return;
  }
  const scene = new THREE.Scene(),
    camera = new THREE.OrthographicCamera(-3, 3, 3, -3, 0.1, 20);
  camera.position.z = 8;
  const group = new THREE.Group();
  scene.add(group, new THREE.HemisphereLight(0xffffff, 0x25786e, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 3);
  key.position.set(3, 5, 5);
  scene.add(key);
  function ring(radius, size, color, x, z) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, size, 16, 128),
      new THREE.MeshStandardMaterial({
        color,
        metalness: 0.38,
        roughness: 0.27,
      }),
    );
    mesh.rotation.order = "ZXY";
    mesh.rotation.set(x, 0, z);
    group.add(mesh);
  }
  ring(2.48, 0.065, 0x21b59e, 0.65, -0.65);
  ring(2.65, 0.022, 0x50bbad, 0.6, 0.78);
  ring(2.33, 0.024, 0xafffee, 0.28, 0);
  function draw() {
    renderer.render(scene, camera);
  }
  function resize() {
    const n = Math.min(900, Math.round(mount.clientWidth * devicePixelRatio));
    renderer.setSize(n, n, false);
    draw();
  }
  resize();
  mount.append(renderer.domElement);
  new ResizeObserver(resize).observe(mount);
  function tilt(x, y) {
    gsap.to(group.rotation, {
      x,
      y,
      duration: 0.7,
      ease: "power2.out",
      overwrite: true,
      onUpdate: draw,
    });
  }
  hero.addEventListener("pointermove", (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const rect = hero.getBoundingClientRect();
    tilt(
      ((e.clientY - rect.top) / rect.height) * 0.6 - 0.3,
      (e.clientX / rect.width) * 0.7 - 0.35,
    );
  });
  hero.addEventListener("pointerleave", () => tilt(0, 0));
  reduced.addEventListener("change", () => {
    gsap.killTweensOf(group.rotation);
    group.rotation.set(0, 0, 0);
    draw();
  });
})();
