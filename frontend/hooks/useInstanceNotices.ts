/*
 * Copyright (C) 2026 Valentin Mesmer
 * This file is part of EmberOne.
 * SPDX-License-Identifier: Elastic-2.0
 */

'use client';

import { useEffect, useState } from 'react';
import { getRuntimeConfig } from '@/lib/runtimeConfig';

/** Operator-specific notices of this instance (runtime config); unset values are not shown. */
export type InstanceNotices = {
  imprintUrl: string | null;
  privacyUrl: string | null;
  testNotice: boolean;
};

export function useInstanceNotices(): InstanceNotices {
  const [notices, setNotices] = useState<InstanceNotices>({
    imprintUrl: null,
    privacyUrl: null,
    testNotice: false,
  });

  useEffect(() => {
    let cancelled = false;
    getRuntimeConfig().then((cfg) => {
      if (!cancelled) {
        setNotices({
          imprintUrl: cfg.NEXT_PUBLIC_IMPRINT_URL ?? null,
          privacyUrl: cfg.NEXT_PUBLIC_PRIVACY_URL ?? null,
          testNotice: cfg.NEXT_PUBLIC_TEST_NOTICE === 'true',
        });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return notices;
}
