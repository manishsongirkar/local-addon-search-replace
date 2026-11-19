import { fallbackJson } from './fallback';
import type { WpRuntime } from './wpRunner';

/** Size of the database (data plus indexes) in bytes, read with mysqli. `null` when it cannot be reached. */
export async function readDbSize(rt: WpRuntime): Promise<number | null> {
	if (!rt.db) return null;
	const res = await fallbackJson<{ bytes: number }>(rt, { mode: 'dbsize' });
	const bytes = res.data?.bytes;
	return typeof bytes === 'number' && Number.isFinite(bytes) ? bytes : null;
}
