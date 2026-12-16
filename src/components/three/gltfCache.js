import { useGLTF } from '@react-three/drei';
import { createGltfCacheManager } from '../../utils/webglLifecycle';

export const sharedGltfCache = createGltfCacheManager({
  clearCache: (url) => useGLTF.clear(url),
});
