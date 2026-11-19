"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DbSize;
const react_1 = __importDefault(require("react"));
const bytes_1 = require("../common/bytes");
const types_1 = require("../common/types");
const util_1 = require("./util");
/**
 * Local's own `TableListRow`, so the row has the same layout as the rows above it. An add-on has no copy of
 * `@getflywheel/local-components`, so it is taken from Local itself: first by name, then from the app's own folder.
 */
function localRow() {
    var _a;
    const tries = [
        () => require('@getflywheel/local-components'),
        () => { var _a; return (_a = require.main) === null || _a === void 0 ? void 0 : _a.require('@getflywheel/local-components'); },
        () => require(`${process.resourcesPath}/app.asar/node_modules/@getflywheel/local-components`),
    ];
    for (const t of tries) {
        try {
            const row = (_a = t()) === null || _a === void 0 ? void 0 : _a.TableListRow;
            if (row)
                return row;
        }
        catch (_b) {
            // Try the next way.
        }
    }
    return undefined;
}
const TableListRow = localRow();
/** Falls back to a plain row when Local's row is not found, so this row can never break the tab. */
function Row({ children }) {
    return TableListRow ? (react_1.default.createElement(TableListRow, { label: "Database Size", selectable: true }, children)) : (react_1.default.createElement("div", { style: { display: 'flex', gap: 16 } },
        react_1.default.createElement("strong", null, "Database Size"),
        react_1.default.createElement("span", null, children)));
}
function DbSize({ siteId }) {
    // `undefined` is loading, `null` is "could not be read".
    const [bytes, setBytes] = react_1.default.useState(undefined);
    react_1.default.useEffect(() => {
        let alive = true;
        setBytes(undefined);
        // A stuck call (an older main process without this channel) ends as "not available" and never hangs.
        Promise.race([
            (0, util_1.call)(types_1.CH.dbSize, siteId),
            new Promise((resolve) => setTimeout(() => resolve(null), 15000)),
        ])
            .then((b) => alive && setBytes(b))
            .catch(() => alive && setBytes(null));
        return () => {
            alive = false;
        };
    }, [siteId]);
    return (react_1.default.createElement(Row, null, bytes === undefined
        ? 'Loading…'
        : bytes === null
            ? 'Not available (start the site)'
            : (0, bytes_1.fmtBytes)(bytes)));
}
