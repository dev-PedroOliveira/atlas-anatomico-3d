import { Html, OrthographicCamera, useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { getAnatomyName } from '../../i18n/localeHelpers';
import { sharedGltfCache } from './gltfCache';

const CUT_FACE_NORMAL = new THREE.Vector3(0, 0, 1);

function OrthoCoordGrid() {
  const { linesGeo, xTicks, yTicks } = useMemo(() => {
    const positions = [];
    const xMin = -0.45;
    const xMax = 0.45;
    const yMin = 0.35;
    const yMax = 1.45;
    const z = 0.55;

    const xList = [];
    for (let x = -40; x <= 40; x += 5) {
      const xv = x / 100;
      positions.push(xv, yMin, z, xv, yMax, z);
      if (x % 10 === 0) xList.push(xv);
    }
    const yList = [];
    for (let y = 40; y <= 140; y += 5) {
      const yv = y / 100;
      positions.push(xMin, yv, z, xMax, yv, z);
      if (y % 10 === 0) yList.push(yv);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return { linesGeo: geo, xTicks: xList, yTicks: yList };
  }, []);

  useEffect(() => {
    return () => {
      linesGeo.dispose();
    };
  }, [linesGeo]);

  return (
    <group>
      <lineSegments geometry={linesGeo}>
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </lineSegments>
      {xTicks.map((x) => (
        <Html key={`x-${x}`} position={[x, 1.44, 0.56]} center>
          <span className="rounded bg-black/85 px-1 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
            {x.toFixed(1)}
          </span>
        </Html>
      ))}
      {xTicks.map((x) => (
        <Html key={`xb-${x}`} position={[x, 0.36, 0.56]} center>
          <span className="rounded bg-black/85 px-1 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
            {x.toFixed(1)}
          </span>
        </Html>
      ))}
      {yTicks.map((y) => (
        <Html key={`y-${y}`} position={[-0.44, y, 0.56]} center>
          <span className="rounded bg-black/85 px-1 py-0.5 font-mono text-[10px] font-bold text-amber-300">
            {y.toFixed(1)}
          </span>
        </Html>
      ))}
      {yTicks.map((y) => (
        <Html key={`yr-${y}`} position={[0.44, y, 0.56]} center>
          <span className="rounded bg-black/85 px-1 py-0.5 font-mono text-[10px] font-bold text-amber-300">
            {y.toFixed(1)}
          </span>
        </Html>
      ))}
    </group>
  );
}

function isTransparentMesh(obj) {
  const mats = Array.isArray(obj?.material) ? obj.material : [obj?.material];
  return mats.some((m) => m?.transparent || (typeof m?.opacity === 'number' && m.opacity < 0.95));
}

function projectPinsOnSurface(structures, rootGroup) {
  const raycaster = new THREE.Raycaster();
  const origin = new THREE.Vector3();
  const dir = new THREE.Vector3(0, 0, -1);
  const worldNormal = new THREE.Vector3();
  const normalMatrix = new THREE.Matrix3();

  return (structures ?? [])
    .map((item) => {
      if (Array.isArray(item.pin2d)) {
        const [x, y] = item.pin2d;
        origin.set(x, y, 2.0);
        raycaster.set(origin, dir);
        const hits = raycaster.intersectObject(rootGroup, true);
        if (hits.length > 0) {
          const hit = item.raycastIgnoreTransparent
            ? (hits.find((h) => !isTransparentMesh(h.object)) ?? hits[0])
            : hits[0];
          if (hit.face) {
            normalMatrix.getNormalMatrix(hit.object.matrixWorld);
            worldNormal.copy(hit.face.normal).applyMatrix3(normalMatrix).normalize();
            if (worldNormal.z < 0) worldNormal.negate();
          } else {
            worldNormal.set(0, 0, 1);
          }
          return {
            ...item,
            position: [
              hit.point.x + worldNormal.x * 0.012,
              hit.point.y + worldNormal.y * 0.012,
              hit.point.z + Math.max(worldNormal.z * 0.012, 0.008),
            ],
            normal: [worldNormal.x, worldNormal.y, worldNormal.z],
          };
        }
        return {
          ...item,
          position: [x, y, 0.08],
          normal: [0, 0, 1],
        };
      }
      if (Array.isArray(item.position)) {
        return { ...item, normal: [0, 0, 1] };
      }
      return null;
    })
    .filter(Boolean);
}

function SectionPieceInner({
  piece,
  guideItems = null,
  anatomyLanguage = 'pt',
  activeStructureId,
  activeGroupId = null,
  pinVisibilityMode = 'group',
  hidePinNames,
  revealedPinIds,
  showGrid = false,
  calibrateMode = false,
  onCalibrateCapture,
  onSelectStructure,
}) {
  const modelUrl = piece.modelPath ?? piece.url;
  const piecePins = useMemo(
    () => (Array.isArray(guideItems) && guideItems.length > 0 ? guideItems : (piece.pins ?? piece.structures ?? [])),
    [guideItems, piece.pins, piece.structures],
  );
  const usePinOcclusion =
    piece.pinOcclusion !== undefined
      ? piece.pinOcclusion
      : piecePins.some((item) => Array.isArray(item.pin2d));
  const gltf = useGLTF(modelUrl, '/draco/');
  const invalidate = useThree((state) => state.invalidate);
  const camera = useThree((state) => state.camera);
  const [pinsVisible, setPinsVisible] = useState(true);
  const pinsVisibleRef = useRef(true);
  const viewVecRef = useRef(new THREE.Vector3());

  useEffect(() => {
    sharedGltfCache.acquire(modelUrl, gltf.scene, { disposeOnEvict: true });
    return () => {
      sharedGltfCache.release(modelUrl);
    };
  }, [gltf.scene, modelUrl]);

  const { normalizedGroup, projectedPins, clonedGeometries, clonedMaterials } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const scale = (piece.targetHeight ?? 1.0) / maxDim;

    const wrapper = new THREE.Group();
    const rotGroup = new THREE.Group();
    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale,
    );
    rotGroup.position.set(0, 0.9, 0);
    rotGroup.rotation.set(
      piece.rotationX ?? 0,
      piece.rotationY ?? 0,
      piece.rotationZ ?? 0,
    );
    rotGroup.add(clone);

    const tuning = piece.materialTuning;
    const minRoughness = tuning?.minRoughness ?? 0.55;
    const envMapIntensity = tuning?.envMapIntensity ?? 0.78;
    const vertexColorGamma = tuning?.vertexColorGamma ?? null;
    const vertexColorSaturation = tuning?.vertexColorSaturation ?? null;
    const hasVertexColorTuning =
      (typeof vertexColorGamma === 'number' && vertexColorGamma !== 1) ||
      (typeof vertexColorSaturation === 'number' && vertexColorSaturation !== 1);

    const nextClonedGeometries = [];
    const nextClonedMaterials = [];
    const tmpColor = new THREE.Color();
    const hsl = { h: 0, s: 0, l: 0 };

    clone.traverse((obj) => {
      obj.matrixAutoUpdate = false;
      obj.updateMatrix();
      if (!(obj instanceof THREE.Mesh)) return;

      if (hasVertexColorTuning && obj.geometry?.attributes?.color) {
        const geo = obj.geometry.clone();
        const colorAttr = geo.attributes.color;
        for (let i = 0; i < colorAttr.count; i += 1) {
          tmpColor.fromBufferAttribute(colorAttr, i);
          if (typeof vertexColorGamma === 'number' && vertexColorGamma !== 1) {
            tmpColor.r = Math.pow(Math.max(0, tmpColor.r), vertexColorGamma);
            tmpColor.g = Math.pow(Math.max(0, tmpColor.g), vertexColorGamma);
            tmpColor.b = Math.pow(Math.max(0, tmpColor.b), vertexColorGamma);
          }
          if (typeof vertexColorSaturation === 'number' && vertexColorSaturation !== 1) {
            tmpColor.getHSL(hsl);
            tmpColor.setHSL(
              hsl.h,
              THREE.MathUtils.clamp(hsl.s * vertexColorSaturation, 0, 1),
              hsl.l,
            );
          }
          if (colorAttr.normalized) {
            const scaleMax = colorAttr.array instanceof Uint16Array ? 65535 : 255;
            colorAttr.setXYZ(
              i,
              Math.round(THREE.MathUtils.clamp(tmpColor.r, 0, 1) * scaleMax),
              Math.round(THREE.MathUtils.clamp(tmpColor.g, 0, 1) * scaleMax),
              Math.round(THREE.MathUtils.clamp(tmpColor.b, 0, 1) * scaleMax),
            );
          } else {
            colorAttr.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b);
          }
        }
        colorAttr.needsUpdate = true;
        obj.geometry = geo;
        nextClonedGeometries.push(geo);
      }

      if (obj.material) {
        const isArrayMat = Array.isArray(obj.material);
        const srcMats = isArrayMat ? obj.material : [obj.material];
        const mats = tuning
          ? srcMats.map((m) => {
              const clonedMat = m.clone();
              nextClonedMaterials.push(clonedMat);
              return clonedMat;
            })
          : srcMats;
        if (tuning) {
          obj.material = isArrayMat ? mats : mats[0];
        }
        for (const mat of mats) {
          mat.side = THREE.DoubleSide;
          if ('roughness' in mat && typeof mat.roughness === 'number') {
            mat.roughness = Math.max(mat.roughness, minRoughness);
          }
          if ('metalness' in mat && typeof mat.metalness === 'number') {
            mat.metalness = Math.min(mat.metalness, 0.05);
          }
          if ('envMapIntensity' in mat) {
            mat.envMapIntensity = envMapIntensity;
          }
        }
      }
    });

    wrapper.add(rotGroup);
    wrapper.updateMatrixWorld(true);

    const pins = projectPinsOnSurface(piecePins, wrapper);
    return {
      normalizedGroup: wrapper,
      projectedPins: pins,
      clonedGeometries: nextClonedGeometries,
      clonedMaterials: nextClonedMaterials,
    };
  }, [
    gltf.scene,
    piece.materialTuning,
    piece.rotationX,
    piece.rotationY,
    piece.rotationZ,
    piece.targetHeight,
    piecePins,
  ]);

  useEffect(() => {
    return () => {
      for (const geo of clonedGeometries) {
        geo.dispose();
      }
      for (const mat of clonedMaterials) {
        mat.dispose();
      }
    };
  }, [clonedGeometries, clonedMaterials]);

  // Oclusão dos pins: oculta quando a câmera gira para o lado externo/posterior da peça
  useFrame(({ camera }) => {
    if (showGrid || !usePinOcclusion) return;
    const viewVec = viewVecRef.current;
    viewVec.set(camera.position.x, camera.position.y - 0.9, camera.position.z).normalize();
    const facingCut = viewVec.dot(CUT_FACE_NORMAL) > 0.14;
    if (facingCut !== pinsVisibleRef.current) {
      pinsVisibleRef.current = facingCut;
      setPinsVisible(facingCut);
    }
  });

  const visibleProjectedPins = useMemo(() => {
    if (pinVisibilityMode === 'hidden') return [];
    if (pinVisibilityMode === 'all' || !activeGroupId) return projectedPins;
    return projectedPins.filter(
      (item) => item.groupId === activeGroupId || item.id === activeStructureId,
    );
  }, [activeGroupId, activeStructureId, pinVisibilityMode, projectedPins]);

  const handleMeshClick = (event) => {
    if (!import.meta.env.DEV || !event.altKey) return;
    event.stopPropagation();
    // Mesmo espaço dos pins canônicos: local do wrapper normalizado (onde `pin2d` é reprojetado)
    const localPoint = normalizedGroup.worldToLocal(event.point.clone());
    if (calibrateMode) {
      if (activeStructureId) {
        onCalibrateCapture?.(activeStructureId, localPoint, {
          altKey: event.altKey,
          shiftKey: event.shiftKey,
        });
      }
      return;
    }
    const round4 = (v) => Number(v.toFixed(4));
    const pinCoord = [round4(localPoint.x), round4(localPoint.y), round4(localPoint.z)];
    const camPos = [
      round4(camera.position.x),
      round4(camera.position.y),
      round4(camera.position.z),
    ];
    const snippet = JSON.stringify(
      {
        pin: pinCoord,
        camera: {
          position: camPos,
          target: pinCoord,
        },
      },
      null,
      2,
    );
    console.info('[Morfos 3D · Pin Calibration]\n' + snippet);
    navigator.clipboard?.writeText?.(snippet).catch(() => {});
  };

  useEffect(() => {
    invalidate();
  }, [
    invalidate,
    normalizedGroup,
    activeStructureId,
    activeGroupId,
    pinVisibilityMode,
    hidePinNames,
    revealedPinIds,
    showGrid,
  ]);

  return (
    <group>
      {showGrid && (
        <OrthographicCamera
          makeDefault
          position={[0, 0.9, 2.0]}
          zoom={620}
          near={0.01}
          far={20}
        />
      )}

      <primitive object={normalizedGroup} onClick={handleMeshClick} />

      {showGrid && <OrthoCoordGrid />}

      {!showGrid &&
        (pinsVisible || !usePinOcclusion) &&
        visibleProjectedPins.map((item) => {
          const isSelected = activeStructureId === item.id;
          const isNameHidden = Boolean(hidePinNames && !revealedPinIds?.has(item.id));
          const label = getAnatomyName(item, anatomyLanguage);
          return (
            <Html
              key={item.id}
              position={item.position}
              center
              zIndexRange={isSelected ? [15, 11] : [10, 0]}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectStructure?.(item);
                }}
                title={isNameHidden ? `#${item.number}` : label}
                className={`relative flex h-6 min-w-6 items-center justify-center rounded-full border px-1.5 text-[10px] font-bold tabular-nums shadow-lg transition-all duration-150 ${
                  isSelected
                    ? 'scale-110 border-amber-200 bg-amber-300 text-zinc-950'
                    : 'border-white/50 bg-zinc-950/88 text-zinc-100 hover:border-amber-300 hover:bg-amber-300 hover:text-zinc-950'
                }`}
              >
                {isSelected && (
                  <span className="pointer-events-none absolute -inset-1 rounded-full border border-amber-300/60" />
                )}
                <span>{item.number}</span>
              </button>
            </Html>
          );
        })}
    </group>
  );
}

class SectionErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Html position={[0, 0.9, 0]} center>
          <div className="rounded-xl border border-rose-400/30 bg-zinc-900/95 px-4 py-2 text-xs text-rose-200 shadow-2xl">
            {this.props.uiLanguage === 'en'
              ? 'Could not load this 3D specimen.'
              : 'Não foi possível carregar esta peça 3D.'}
          </div>
        </Html>
      );
    }
    return this.props.children;
  }
}

export function SectionPieceScene(props) {
  return (
    <SectionErrorBoundary key={props.piece?.id} uiLanguage={props.uiLanguage}>
      <Suspense fallback={null}>
        <SectionPieceInner {...props} />
      </Suspense>
    </SectionErrorBoundary>
  );
}
