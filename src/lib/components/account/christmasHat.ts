import {
  BufferGeometry,
  CubicBezierCurve3,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshStandardMaterial,
  Shape,
  SphereGeometry,
  Vector3,
} from "three";

/** A single continuous cap surface, attached in the skin head's local coordinates. */
export function createChristmasHat() {
  const hat = new Group();
  hat.name = "christmas-hat";
  const red = new MeshStandardMaterial({ color: 0xc9344a, roughness: 0.95 });
  const fur = new MeshStandardMaterial({ color: 0xfff5e5, roughness: 1 });

  // Rounded square cuff follows the Minecraft head, including its outer skin layer.
  const outline = new Shape();
  const edge = 4.8;
  const corner = 0.85;
  outline.moveTo(-edge + corner, -edge);
  outline.lineTo(edge - corner, -edge);
  outline.quadraticCurveTo(edge, -edge, edge, -edge + corner);
  outline.lineTo(edge, edge - corner);
  outline.quadraticCurveTo(edge, edge, edge - corner, edge);
  outline.lineTo(-edge + corner, edge);
  outline.quadraticCurveTo(-edge, edge, -edge, edge - corner);
  outline.lineTo(-edge, -edge + corner);
  outline.quadraticCurveTo(-edge, -edge, -edge + corner, -edge);
  const brimGeometry = new ExtrudeGeometry(outline, {
    depth: 1.2,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.25,
    bevelThickness: 0.25,
    curveSegments: 8,
  });
  brimGeometry.rotateX(-Math.PI / 2);
  const brim = new Mesh(brimGeometry, fur);
  brim.position.y = 7.9;
  hat.add(brim);

  const curve = new CubicBezierCurve3(
    new Vector3(0, 8.9, 0),
    new Vector3(0, 19, 0),
    new Vector3(7.5, 17, 0),
    new Vector3(5.4, 12.8, 0),
  );
  const rings = 48;
  const sides = 48;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let ring = 0; ring <= rings; ring++) {
    const t = ring / rings;
    const center = curve.getPoint(t);
    const tangent = curve.getTangent(t);
    const right = new Vector3(tangent.y, -tangent.x, 0).normalize();
    const radius = 4.65 * Math.pow(1 - t, 1.05) + 0.04;
    // Blend the rounded square base into a circular, softly drooping tip.
    const power = 4 - 2 * Math.min(1, t * 3);
    for (let side = 0; side <= sides; side++) {
      const angle = ((side % sides) / sides) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x = Math.sign(cos) * Math.pow(Math.abs(cos), 2 / power) * radius;
      const z = Math.sign(sin) * Math.pow(Math.abs(sin), 2 / power) * radius;
      positions.push(center.x + right.x * x, center.y + right.y * x, z);
      if (ring < rings && side < sides) {
        const a = ring * (sides + 1) + side;
        const b = a + sides + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const capGeometry = new BufferGeometry();
  capGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  capGeometry.setIndex(indices);
  capGeometry.computeVertexNormals();
  // Share normals across the duplicated seam vertices for continuous lighting.
  const normals = capGeometry.getAttribute("normal");
  for (let ring = 0; ring <= rings; ring++) {
    const first = ring * (sides + 1);
    const last = first + sides;
    const normal = new Vector3()
      .fromBufferAttribute(normals, first)
      .add(new Vector3().fromBufferAttribute(normals, last))
      .normalize();
    normals.setXYZ(first, normal.x, normal.y, normal.z);
    normals.setXYZ(last, normal.x, normal.y, normal.z);
  }
  hat.add(new Mesh(capGeometry, red));

  const pompom = new Mesh(new SphereGeometry(1.4, 24, 16), fur);
  pompom.position.copy(curve.getPoint(1));
  hat.add(pompom);

  return {
    object: hat,
    dispose() {
      hat.removeFromParent();
      hat.traverse((object) => {
        if (object instanceof Mesh) object.geometry.dispose();
      });
      red.dispose();
      fur.dispose();
    },
  };
}
