// ─── useTableSelection ───────────────────────────────────────────────────────
// Her tablo için local satır seçim state yönetimi.
// Zustand'a gitmez — her tablo kendi seçimini yönetir.

import { useState, useCallback } from "react";

export interface TableSelectionReturn {
  seciliIds: Set<string>;
  toggleOne: (id: string) => void;
  toggleTum: (ids: string[]) => void;
  temizle: () => void;
  tumSeciliMi: (ids: string[]) => boolean;
  belirsizMi: (ids: string[]) => boolean;
  seciliCount: number;
}

export function useTableSelection(): TableSelectionReturn {
  const [seciliIds, setSeciliIds] = useState<Set<string>>(new Set());

  const toggleOne = useCallback((id: string) => {
    setSeciliIds((prev) => {
      const sonraki = new Set(prev);
      if (sonraki.has(id)) {
        sonraki.delete(id);
      } else {
        sonraki.add(id);
      }
      return sonraki;
    });
  }, []);

  const toggleTum = useCallback((ids: string[]) => {
    setSeciliIds((prev) => {
      const hepsiSecili = ids.length > 0 && ids.every((id) => prev.has(id));
      return hepsiSecili ? new Set() : new Set(ids);
    });
  }, []);

  const temizle = useCallback(() => {
    setSeciliIds(new Set());
  }, []);

  const tumSeciliMi = useCallback(
    (ids: string[]) => ids.length > 0 && ids.every((id) => seciliIds.has(id)),
    [seciliIds]
  );

  const belirsizMi = useCallback(
    (ids: string[]) => {
      const seciliSayisi = ids.filter((id) => seciliIds.has(id)).length;
      return seciliSayisi > 0 && seciliSayisi < ids.length;
    },
    [seciliIds]
  );

  return {
    seciliIds,
    toggleOne,
    toggleTum,
    temizle,
    tumSeciliMi,
    belirsizMi,
    seciliCount: seciliIds.size,
  };
}
