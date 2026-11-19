import React from 'react';
import { fmtBytes } from '../common/bytes';
import { CH } from '../common/types';
import { call } from './util';

/**
 * Row for the Database tab of Local. Local draws its own `TableListRow`; it is loaded by name from Local at run time.
 * When it is not there, a plain row is shown, so this row can never break the tab.
 */
type RowType = React.ComponentType<{ label: string; selectable?: boolean }>;

/**
 * Local's own `TableListRow`, so the row has the same layout as the rows above it. An add-on has no copy of
 * `@getflywheel/local-components`, so it is taken from Local itself: first by name, then from the app's own folder.
 */
function localRow(): RowType | undefined {
	const tries: Array<() => unknown> = [
		() => require('@getflywheel/local-components'),
		() => require.main?.require('@getflywheel/local-components'),
		() =>
			require(
				`${(process as { resourcesPath?: string }).resourcesPath}/app.asar/node_modules/@getflywheel/local-components`,
			),
	];
	for (const t of tries) {
		try {
			const row = (t() as { TableListRow?: RowType } | undefined)?.TableListRow;
			if (row) return row;
		} catch {
			// Try the next way.
		}
	}
	return undefined;
}

const TableListRow = localRow();

/** Falls back to a plain row when Local's row is not found, so this row can never break the tab. */
function Row({ children }: { children: React.ReactNode }) {
	return TableListRow ? (
		<TableListRow label="Database Size" selectable>
			{children}
		</TableListRow>
	) : (
		<div style={{ display: 'flex', gap: 16 }}>
			<strong>Database Size</strong>
			<span>{children}</span>
		</div>
	);
}

export default function DbSize({ siteId }: { siteId: string }) {
	// `undefined` is loading, `null` is "could not be read".
	const [bytes, setBytes] = React.useState<number | null | undefined>(undefined);
	React.useEffect(() => {
		let alive = true;
		setBytes(undefined);
		// A stuck call (an older main process without this channel) ends as "not available" and never hangs.
		Promise.race([
			call<number | null>(CH.dbSize, siteId),
			new Promise<null>((resolve) => setTimeout(() => resolve(null), 15000)),
		])
			.then((b) => alive && setBytes(b))
			.catch(() => alive && setBytes(null));
		return () => {
			alive = false;
		};
	}, [siteId]);
	return (
		<Row>
			{bytes === undefined
				? 'Loading…'
				: bytes === null
					? 'Not available (start the site)'
					: fmtBytes(bytes)}
		</Row>
	);
}
