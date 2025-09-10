import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, OrbitControls, Environment } from '@react-three/drei'
import { Suspense, useRef, useMemo } from 'react'
import * as THREE from 'three'

function CenterScene() {
  const { scene } = useGLTF('/house_elf/scene.gltf')
  
  useMemo(() => {
    const bbox = new THREE.Box3()
    scene.traverse((child) => {
      if (child.isMesh) {
        child.geometry.computeBoundingBox()
        const childBox = child.geometry.boundingBox.clone()
        childBox.applyMatrix4(child.matrixWorld)
        bbox.union(childBox)
      }
    })

    const center = new THREE.Vector3()
    bbox.getCenter(center)
    scene.position.sub(center) 

    const size = new THREE.Vector3()
    bbox.getSize(size)
    const maxDim = Math.max(size.x, size.y, size.z)
    const scaleFactor = 5 / maxDim
    scene.scale.set(scaleFactor, scaleFactor, scaleFactor)
  }, [scene])

  return <primitive object={scene} />
}

function Jeep() {
  const { scene } = useGLTF('/2023_jeep_wrangler_rubicon_392_20th_anniversary/scene.gltf')
  const jeepRef = useRef()
  const angleRef = useRef(0)

  useMemo(() => {
    const bbox = new THREE.Box3()
    scene.traverse((child) => {
      if (child.isMesh) {
        child.geometry.computeBoundingBox()
        const childBox = child.geometry.boundingBox.clone()
        childBox.applyMatrix4(child.matrixWorld)
        bbox.union(childBox)
      }
    })

    const center = new THREE.Vector3()
    bbox.getCenter(center)
    scene.position.sub(center)

    const size = new THREE.Vector3()
    bbox.getSize(size)
    const maxDim = Math.max(size.x, size.y, size.z)
    const scaleFactor = 2.0 / maxDim 
    scene.scale.set(scaleFactor, scaleFactor, scaleFactor)
  }, [scene])

  useFrame(() => {
    if (jeepRef.current) {
      angleRef.current += 0.01
      const radius = 8
      jeepRef.current.position.x = Math.cos(angleRef.current) * radius
      jeepRef.current.position.z = Math.sin(angleRef.current) * radius
      jeepRef.current.position.y = 0.5
      jeepRef.current.rotation.y = -angleRef.current
    }
  })

  return <primitive ref={jeepRef} object={scene} />
}

export default function App() {
  return (
    <Canvas style={{ width: '100vw', height: '100vh' }} camera={{ position: [0, 10, 25], fov: 50 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 10]} />
      <Environment preset="city" />

      <Suspense fallback={null}>
        <CenterScene />  
        <Jeep />         
      </Suspense>

      <gridHelper args={[20, 20]} />
      <axesHelper args={[5]} />
      <OrbitControls makeDefault />
    </Canvas>
  )
}
