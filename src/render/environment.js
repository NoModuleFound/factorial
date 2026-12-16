// Image-based lighting: a CC0 HDRI (Poly Haven "Autumn Hill View") prefiltered into scene.environment.
// Standard materials pick up its soft sky and bounce light; Sky scales it with daylight.
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

export const HDRI_URL = 'assets/hdri/autumn_hill_view_1k.hdr';

export class Environment {
  constructor(renderer, scene) {
    this.scene = scene;
    this.ready = false;
    const pmrem = new THREE.PMREMGenerator(renderer);
    new RGBELoader().load(HDRI_URL, (hdr) => {
      this.target = pmrem.fromEquirectangular(hdr);
      scene.environment = this.target.texture;
      hdr.dispose(); pmrem.dispose();
      this.ready = true;
    }, undefined, () => { pmrem.dispose(); });      // no HDRI: hemisphere light alone still lights the scene
  }

  dispose() {
    if (this.scene.environment === this.target?.texture) this.scene.environment = null;
    this.target?.dispose();
  }
}
