
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Model from "./Model";

function ThreeDScene() {
    return (
        <div className="w-full h-screen">
            {/* first we need a canvas where we will put everything inorder to render the 3d model */}
            <Canvas camera={{ position: [0, 1, 5] }}>
                <ambientLight intensity={0.6} />
                {/* it like sunlight - light from top,right,outside or out of plane */}
                <directionalLight position={[0, 1, 0]} />

                {/* modal is a recat component that we create which load and return a 3d object */}
                <Model />

                <OrbitControls />
            </Canvas>
        </div>
    );
}
export default ThreeDScene;