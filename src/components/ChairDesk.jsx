export function ChairDesk({ nodes, materials }) {
  return (
    <group name="chairDesk" position={[0.351, 0, -1.299]}>
      <mesh
        name="chairDesk_2"
        geometry={nodes.chairDesk_2.geometry}
        material={materials.metalMedium}
      />
      <mesh
        name="chairDesk_2_1"
        geometry={nodes.chairDesk_2_1.geometry}
        material={materials.carpet}
      />
    </group>
  );
}
