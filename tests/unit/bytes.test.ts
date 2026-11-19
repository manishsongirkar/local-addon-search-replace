import { describe, expect, it } from 'vitest';
import { fmtBytes } from '../../src/common/bytes';

describe('fmtBytes', () => {
	it.each([
		[0, '0 B'],
		[1023, '1023 B'],
		[1024, '1 KB'],
		[1024 * 1024 - 1, '1024 KB'],
		[1024 * 1024, '1 MB'],
		[1536 * 1024, '1.5 MB'],
		[1024 ** 3, '1 GB'],
		[30.25 * 1024 ** 3, '30.25 GB'],
		[1024 ** 4, '1 TB'],
		[2048 * 1024 ** 4, '2048 TB'],
		[-5, '0 B'],
	])('%d → %s', (n, out) => expect(fmtBytes(n)).toBe(out));
});
