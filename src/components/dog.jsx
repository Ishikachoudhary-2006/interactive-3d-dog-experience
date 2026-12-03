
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

  // Set how the 3D model colors appear
  useEffect(() => {
    gl.toneMapping = THREE.ReinhardToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
  }, [gl])

  // Load the dog 3D model
  const { scene, animations } = useGLTF(
    '/models/dog.drc.glb'
  )

  // Connect the dog animations
  const { actions } = useAnimations(
    animations,
    group
  )

  // Load the normal map and MatCap image
  const textures = useTexture({
    normalMap: '/dog_normals.jpg',
    sampleMatCap: '/matcap/mat-2.png'
  })

  // Set the MatCap color and normal map direction
  textures.sampleMatCap.colorSpace = THREE.SRGBColorSpace
  textures.normalMap.flipY = false

  // Play the dog animation
  useEffect(() => {
    const animation = actions['Take 001']

    if (animation) {
      animation.reset()
      animation.play()
    }
  }, [actions])

  // Apply MatCap and normal map to the dog
  useEffect(() => {

    // Check every part of the dog model
    scene.traverse((child) => {

      // Check if the part is a 3D mesh
      if (child.isMesh) {

        // Give that part the MatCap material
        child.material = new THREE.MeshMatcapMaterial({
          matcap: textures.sampleMatCap,
          normalMap: textures.normalMap,
          normalScale: new THREE.Vector2(1, 1)
        })

        // Update the material
        child.material.needsUpdate = true

        console.log('MatCap Applied:', child.name)
      }

    })

  }, [scene, textures])

  return (
    <>
      {/* Main group containing the dog */}
      <group ref={group}>

        {/* Put the dog in the center */}
        <Center>
          <primitive
            object={scene}
            scale={2}
          />
        </Center>

      </group>

      {/* Add lights to the scene */}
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

      {/* Allow the user to rotate the dog */}
      <OrbitControls
        makeDefault
        enablePan={false}
      />
      addded  A MAT <CAP>
        {
          ITEM = 20
        }
      </CAP>

    </>
  )
}

export default Dog
