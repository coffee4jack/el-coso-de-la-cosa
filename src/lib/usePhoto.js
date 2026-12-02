import { useEffect, useState } from 'react';
import { fetchRemotePhoto, getProvider, IMAGE_QUERIES } from './imageApi';
import { pic } from './photos';

/** Devuelve la foto de la clave: remota si hay proveedor configurado y responde; si no, la local. */
export function usePhoto(key) {
  const local = pic(key);
  const [remote, setRemote] = useState(null);
  useEffect(() => {
    let alive = true;
    if (getProvider() === 'local' || !IMAGE_QUERIES[key]) return undefined;
    fetchRemotePhoto(key).then((r) => alive && r && setRemote(r));
    return () => { alive = false; };
  }, [key]);
  return { src: remote?.src || local, fallback: local, credit: remote?.credit ? `Foto: ${remote.credit}` : undefined };
}
