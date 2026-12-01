
import { useRef, useEffect } from 'react'

import {
  useGLTF,
  useAnimations,
  Center,
  OrbitControls,
  useTexture
} from '@react-three/drei'

const Dog = () => {
  

  const group = useRef()

  const { scene, animations } = useGLTF(
    '/models/dog.drc.glb'
  )

  const { actions } = useAnimations(
    animations,
    group
  )

  const textures = useTexture({
    normalMap: 'dog_normals.jpg'
  })

  useEffect(() => {
    const animation = actions['Take 001']

    if (animation) {
      animation.reset()
      animation.play()
    }
  }, [actions])

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material.normalMap = textures.normalMap
        child.material.needsUpdate = true

        console.log(child.name, child.material)
      }
    })
  }, [scene, textures])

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

      <OrbitControls
        makeDefault
        enablePan={false}
      />
    </>
  )
}

export default Dog
