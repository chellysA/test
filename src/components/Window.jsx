// Window.jsx
export function Window({ nodes, materials }) {
  return (
    <group name="window" position={[-1.96, 1.435, -0.331]}>
      <mesh
        name="mesh1192423041"
        geometry={nodes.mesh1192423041.geometry}
        material={materials}
      />
      <mesh
        name="mesh1192423041_1"
        geometry={nodes.mesh1192423041_1.geometry}
        material={materials}
      />
      <mesh
        name="mesh1192423041_2"
        geometry={nodes.mesh1192423041_2.geometry}
        material={materials}
      />
      <mesh
        name="mesh1192423041_3"
        geometry={nodes.mesh1192423041_3.geometry}
        material={materials}
      />
      <mesh
        name="mesh1192423041_4"
        geometry={nodes.mesh1192423041_4.geometry}
        material={materials}
      />
    </group>
  );
}
