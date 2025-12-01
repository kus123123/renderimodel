# Rendering 3D image

* if we had a 3d iamge and we want to render it in our web-page then we can't render it using simple img tag or next.js Image component becasue 3d models have the depth in it.

* ## Why img tag can't render 3d image

  * The `<img>` tag only displays 2D pixel data (width × height).
  * It does not understand:
        depth (z-axis)
        geometry (vertices)
        3D structure
        lighting & shadows
        animation
        camera movement
  * So even if we have a 3D file (.glb / .gltf), `<img>` cannot interpret that information.

* ## Why next.js Image component can't render 3d image

  * The Next.js `<Image>` component is just an advanced version of the normal HTML `<img>` tag.
  * Its purpose:
        Optimize images automatically
        Lazy load
        Resize & compress
        Serve WebP/AVIF versions
        Prevent layout shift
  * the next.js image component understand the formats like `PNG, JPG, JPEG, WEBP, SVG, GIF, AVIF` but it does not understand 3d modal formats like `.glb , .gltf, .obj , .fbx , .stl , .usdz`
  * Because those files contain 3D geometry and material data, not pixel data.
  * **Another big diff is what next.js Image component expect `{ width: 500, height: 400, pixels: [..] }` and what .glb file includes `{ vertices, normals, meshes, materials, animations, skeleton }`**
  * so the image component has no idea how to interpret 3D geometry.

---

* ## How to render 3d images

  * ### (1) using `npm install three @react-three/fiber @react-three/drei` these library

    * ***making it vr compatible we can use *WebXR wrapper* `npm install @react-three/xr`***
    * documentation of vr/ar - [docs for vr/ar](https://pmndrs.github.io/xr/docs/getting-started/introduction)
    * **step 1** first we need a stage or plateform where 3D model will appear and this is called **canvas**.
    * **step 2** next we need lights

      ```jsx
      <ambientLight />
      <directionalLight />

      ```

    * **step 3** next we need a camera
      * Camera decides from where the user looks at object.

          ```jsx
          camera={{ position: [0, 1, 5] }}

          ```

    * **Step 4** next we place the 3D model inside the scene
      * Scene is a container for 3D objects.
      * It holds things like:
          3D models
          Lights
          Camera
          Mesh shapes
          Helpers
      * In code terms, a scene is like:

          ```jsx
          <Canvas>
          EVERYTHING inside Canvas is part of the scene
          </Canvas>

          ```

      | Concept  | Description                                        |
      | -------- | -------------------------------------------------- |
      | Canvas   | The container for rendering 3D (the room)          |
      | Scene    | Everything inside canvas (objects, lights, models) |
      | Model    | The actual 3D object                               |
      | Controls | Allow movement and rotation                        |

  ---

  * ## `<Modal>`

    * the modal is just a react component that load and return the 3d object

      ```jsx
      import { useGLTF } from "@react-three/drei";

      export default function Model() {

          const myThreeDObject = useGLTF("/Apartment-2.glb");
          console.log("the 3d object return by the useGLTF function is : \n");
          console.log(myThreeDObject);

          // destructuring the 3d object that is return by the useGLTF
          const {scene}=myThreeDObject; 

          return <primitive object={scene} scale={2} />;
      }

      // useGLTF is a function that loads 3D model and gives us the object , this function knows how to read the .glb and extract 3D info

      ```

      * the *useGLTF* function return a object that contains many things like

          ```js
          {
          scene,
          nodes,
          materials,
          animations,
          cameras,
          asset,
          parser,
          }
          ```

          | Name       | What it contains                                                  |
          | ---------- | ----------------------------------------------------------------- |
          | **scene**  | The full visible 3D object ready to display                       |
          | nodes      | Separate parts of the model (like head, wheels, door, walls etc.) |
          | materials  | Colors / textures / metal / glass details                         |
          | animations | Animation data (walk, rotate, open door etc.)                     |
          | cameras    | Pre-saved camera positions from designer software                 |

      * the reason why we take only *scene* is becasue **Everything in nodes, materials, animations etc. has already been connected together inside scene**

  ---
