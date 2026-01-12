export function Plant({ nodes, materials }) {
  return (
    <group name="FlowerPot4" position={[-1.57, 0.562, -1.515]}>
      <mesh
        name="FlowerPot4_1"
        geometry={nodes.FlowerPot4_1.geometry}
        material={materials}
      />
      <mesh
        name="FlowerPot4_2"
        geometry={nodes.FlowerPot4_2.geometry}
        material={materials}
      />
    </group>
  );
}
