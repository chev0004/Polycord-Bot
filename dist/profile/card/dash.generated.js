// @ts-nocheck
// src/features/Profile/DiscordCard/image/measure.ts
var readFont = (buffer) => {
    const view = new DataView(buffer);
    const tables = /* @__PURE__ */ new Map();
    for (let index = 0; index < view.getUint16(4); index++) {
        const record = 12 + index * 16;
        const tag = String.fromCharCode(...[0, 1, 2, 3].map((byte) => view.getUint8(record + byte)));
        tables.set(tag, view.getUint32(record + 8));
    }
    const table = (tag) => tables.get(tag) ?? 0;
    const cmap = table("cmap");
    const subtables = [...Array(view.getUint16(cmap + 2)).keys()].map((index) => cmap + view.getUint32(cmap + 8 + index * 8));
    const format12 = subtables.find((offset) => view.getUint16(offset) === 12);
    const format4 = subtables.find((offset) => view.getUint16(offset) === 4);
    const glyph = (code) => {
        if (format12 !== void 0) {
            for (let group = 0; group < view.getUint32(format12 + 12); group++) {
                const at = format12 + 16 + group * 12;
                const start = view.getUint32(at);
                if (code >= start && code <= view.getUint32(at + 4))
                    return view.getUint32(at + 8) + code - start;
            }
            return 0;
        }
        if (format4 === void 0)
            return 0;
        const segments = view.getUint16(format4 + 6) / 2;
        const ends = format4 + 14;
        const starts = ends + segments * 2 + 2;
        const deltas = starts + segments * 2;
        const ranges = deltas + segments * 2;
        for (let segment = 0; segment < segments; segment++) {
            if (code > view.getUint16(ends + segment * 2))
                continue;
            const start = view.getUint16(starts + segment * 2);
            if (code < start)
                return 0;
            const delta = view.getInt16(deltas + segment * 2);
            const range = view.getUint16(ranges + segment * 2);
            if (!range)
                return code + delta & 65535;
            const found = view.getUint16(ranges + segment * 2 + range + (code - start) * 2);
            return found ? found + delta & 65535 : 0;
        }
        return 0;
    };
    return { view, table, glyph };
};
// src/features/Profile/DiscordCard/image/dash.ts
var EN_DASH = 8211;
var ZERO = 48;
var coordinate = (delta, short, same) => {
    if (delta === 0)
        return { flag: same, bytes: [] };
    if (Math.abs(delta) < 256)
        return { flag: short | (delta > 0 ? same : 0), bytes: [Math.abs(delta)] };
    return { flag: 0, bytes: [delta >> 8 & 255, delta & 255] };
};
var liftDash = (buffer) => {
    const { view, table, glyph } = readFont(buffer);
    const long = view.getInt16(table("head") + 50) === 1;
    const start = (index) => table("glyf") + (long ? view.getUint32(table("loca") + index * 4) : view.getUint16(table("loca") + index * 2) * 2);
    const middle = (index) => (view.getInt16(start(index) + 4) + view.getInt16(start(index) + 8)) / 2;
    const dash = glyph(EN_DASH);
    const at = start(dash);
    const lift = Math.round(middle(glyph(ZERO)) - middle(dash));
    const instructions = at + 10 + view.getInt16(at) * 2;
    const points = view.getUint16(instructions - 2) + 1;
    const outline = instructions + 2 + view.getUint16(instructions);
    let cursor = outline;
    const flags = [];
    while (flags.length < points) {
        const flag = view.getUint8(cursor++);
        const repeat = flag & 8 ? view.getUint8(cursor++) : 0;
        flags.push(...Array(repeat + 1).fill(flag & ~8));
    }
    const read = (short, same) => flags.map((flag) => {
        if (flag & short)
            return (flag & same ? 1 : -1) * view.getUint8(cursor++);
        if (flag & same)
            return 0;
        cursor += 2;
        return view.getInt16(cursor - 2);
    });
    const xs = read(2, 16);
    const ys = read(4, 32);
    ys[0] += lift;
    const encoded = flags.map((flag, index) => {
        const x = coordinate(xs[index], 2, 16);
        const y = coordinate(ys[index], 4, 32);
        return { flag: flag & 65 | x.flag | y.flag, x: x.bytes, y: y.bytes };
    });
    const bytes = new Uint8Array([
        ...new Uint8Array(buffer, at, outline - at),
        ...encoded.map((point) => point.flag),
        ...encoded.flatMap((point) => point.x),
        ...encoded.flatMap((point) => point.y)
    ]);
    const box = new DataView(bytes.buffer);
    box.setInt16(4, box.getInt16(4) + lift);
    box.setInt16(8, box.getInt16(8) + lift);
    if (bytes.length <= start(dash + 1) - at)
        new Uint8Array(buffer).set(bytes, at);
    return buffer;
};
export { liftDash };
