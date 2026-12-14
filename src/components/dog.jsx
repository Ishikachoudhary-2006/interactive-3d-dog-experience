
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

  const group = useRef()

  const { gl } = useThree()

  // Renderer settings
  useEffect(() => {
    gl.toneMapping = THREE.NoToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
  }, [gl])

  // Load dog model
  const { scene, animations } = useGLTF(
    '/models/dog.drc.glb'
  )

  // Load animations
  const { actions } = useAnimations(
    animations,
    group
  )

  // Load textures
  const [normalMap, sampleMatCap, branchMap, branchNormalMap] = useTexture([
    '/dog_normals.jpg',
    '/matcap/mat-2.png',
    '/models/branches_diffuse.jpeg',
    '/models/branches_normals.jpeg'
  ])

  // Texture settings
  normalMap.flipY = false
  normalMap.colorSpace = THREE.NoColorSpace

  sampleMatCap.flipY = false
  sampleMatCap.colorSpace = THREE.SRGBColorSpace

  branchMap.flipY = false
  branchMap.colorSpace = THREE.SRGBColorSpace

  branchNormalMap.flipY = false
  branchNormalMap.colorSpace = THREE.NoColorSpace

  // Dog material
  const dogMaterial = new THREE.MeshMatcapMaterial({
    color: new THREE.Color(1.35, 1.35, 1.35),
    normalMap: normalMap,
    matcap: sampleMatCap
  })

  // Branch material
  const branchMaterial = new THREE.MeshStandardMaterial({
    map: branchMap,
    normalMap: branchNormalMap
  })

  // Play animation
  useEffect(() => {

    console.log('Available animations:', Object.keys(actions))

    const animation = actions['Take 001']

    if (animation) {
      animation.reset()
      animation.setLoop(THREE.LoopRepeat)
      animation.play()
    }

  }, [actions])

  // Apply materials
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
            scale={2.4}
          />
        </Center>

      </group>

      {/* Lighting */}
      <ambientLight intensity={2} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={4}
      />

      <directionalLight
        position={[-5, 3, 5]}
        intensity={3}
      />

      <hemisphereLight
        color="#ffffff"
        groundColor="#555555"
        intensity={1.5}
      />

      {/* Rotation controls */}
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
      />

    </>
  )
}
{
  cameraposition =0 , <a href="
  light"></a>
}

export default Dog

useGLTF.preload('/models/dog.drc.glb')
