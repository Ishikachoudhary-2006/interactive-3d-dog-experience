
import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'

import {
  useGLTF,
  useAnimations,
  Center,
  OrbitControls,
  useTexture
} from '@react-three/drei'

const Dog = () => {

  // Create a reference for the dog
  const group = useRef()

  // Get the Three.js renderer
  const { gl } = useThree()

  // Set renderer settings
  useEffect(() => {
    gl.toneMapping = THREE.ReinhardToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
  }, [gl])

  // Load the dog model
  const { scene, animations } = useGLTF(
    '/models/dog.drc.glb'
  )

  // Load dog animations
  const { actions } = useAnimations(
    animations,
    group
  )

  // Load textures and set their properties
  const [normalMap, sampleMatCap, branchMap, branchNormalMap] = useTexture([
    '/dog_normals.jpg',
    '/matcap/mat-2.png',
    '/models/branches_diffuse.jpeg',
    '/models/branches_normals.jpeg'
  ])

  // Set texture properties
  normalMap.flipY = false
  normalMap.colorSpace = THREE.NoColorSpace

  sampleMatCap.flipY = false
  sampleMatCap.colorSpace = THREE.SRGBColorSpace

  branchMap.flipY = false
  branchMap.colorSpace = THREE.SRGBColorSpace

  branchNormalMap.flipY = false
  branchNormalMap.colorSpace = THREE.NoColorSpace

  // Create MatCap material
  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: sampleMatCap
  })

  // Create branch material
  const branchMaterial = new THREE.MeshStandardMaterial({
    map: branchMap,
    normalMap: branchNormalMap
  })

  // Play dog animation
  useEffect(() => {
    const animation = actions['Take 001']

    if (animation) {
      animation.reset()
      animation.play()
    }
  }, [actions])

  // Apply materials to selected dog parts
  useEffect(() => {

    scene.traverse((child) => {

      if (child.isMesh) {

        console.log('Mesh name:', child.name)

        if (child.name.includes('DOG')) {
          child.material = dogMaterial
        }

        if (
          child.name.toLowerCase().includes('branch') ||
          child.name.toLowerCase().includes('petal') ||
          child.name.toLowerCase().includes('leaf')
        ) {
          child.material = branchMaterial
        }

      }

    })

  }, [scene, dogMaterial, branchMaterial])

  return (
    <>
      <group ref={group}>

        <Center>
          <primitive
            object={scene}
            scale={2}
          />
        </Center>

      </group>

      {/* Lighting */}
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <directionalLight
        position={[-5, 3, 5]}
        intensity={2}
      />

      <hemisphereLight
        color="#ffffff"
        groundColor="#555555"
        intensity={1}
      />

      {/* Dog rotation controls */}
      <OrbitControls
        makeDefault
        enablePan={false}
      />

    </>
  )
}

export default Dog
{
  yes hehe 
  {
    ipbg
  }
}