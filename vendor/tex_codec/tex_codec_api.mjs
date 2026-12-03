const $cb1c78=((b,k,c)=>{const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++){k=(Math.imul(k,1103515245)+12345)>>>0;u[i]=r.charCodeAt(i)^(k>>>24)}return new TextDecoder().decode(u).split(c).map(s=>Object.keys({[s]:0})[0])})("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",2189961720,"\u0000");export const VERSION = $cb1c78[0];
export const TexFormat = Object.freeze({
    [$cb1c78[1]]: 0,
    [$cb1c78[2]]: 1,
    [$cb1c78[3]]: 2, [$cb1c78[4]]: 3, [$cb1c78[5]]: 4,
    [$cb1c78[6]]: 5, [$cb1c78[7]]: 6, [$cb1c78[8]]: 7, [$cb1c78[9]]: 8,
    [$cb1c78[10]]: 9, [$cb1c78[11]]: 10, [$cb1c78[12]]: 11,
    [$cb1c78[13]]: 12, [$cb1c78[14]]: 13, [$cb1c78[15]]: 14, [$cb1c78[16]]: 15,
    [$cb1c78[17]]: 16, [$cb1c78[18]]: 17, [$cb1c78[19]]: 18, [$cb1c78[20]]: 19,
    [$cb1c78[21]]: 20, [$cb1c78[22]]: 21,
    [$cb1c78[23]]: 22, [$cb1c78[24]]: 23,
    [$cb1c78[25]]: 24, [$cb1c78[26]]: 25,
    [$cb1c78[27]]: 26, [$cb1c78[28]]: 27, [$cb1c78[29]]: 28, [$cb1c78[30]]: 29, [$cb1c78[31]]: 30,
    [$cb1c78[32]]: 31, [$cb1c78[33]]: 32, [$cb1c78[34]]: 33, [$cb1c78[35]]: 34, [$cb1c78[36]]: 35,
    [$cb1c78[37]]: 36, [$cb1c78[38]]: 37, [$cb1c78[39]]: 38, [$cb1c78[40]]: 39,
    [$cb1c78[41]]: 40, [$cb1c78[42]]: 41, [$cb1c78[43]]: 42,
    [$cb1c78[44]]: 43, [$cb1c78[45]]: 44, [$cb1c78[46]]: 45,
    [$cb1c78[47]]: 46, [$cb1c78[48]]: 47,
    [$cb1c78[49]]: 48, [$cb1c78[50]]: 49, [$cb1c78[51]]: 50, [$cb1c78[52]]: 51, [$cb1c78[53]]: 52,
    [$cb1c78[54]]: 53, [$cb1c78[55]]: 54, [$cb1c78[56]]: 55,
    [$cb1c78[57]]: 56, [$cb1c78[58]]: 57, [$cb1c78[59]]: 58,
    [$cb1c78[60]]: 59, [$cb1c78[61]]: 60, [$cb1c78[62]]: 61, [$cb1c78[63]]: 62, [$cb1c78[64]]: 63,
});
export const SwizzleMode = Object.freeze({
    [$cb1c78[65]]: 0,
    [$cb1c78[66]]: 1,
    [$cb1c78[67]]: 2,
    [$cb1c78[68]]: 3,
    [$cb1c78[69]]: 4,
    [$cb1c78[70]]: 5,
    [$cb1c78[71]]: 6,
    [$cb1c78[72]]: 7,
    [$cb1c78[73]]: 8,
    [$cb1c78[74]]: 9,
    [$cb1c78[75]]: 10,
});
export const PS5TileMode = Object.freeze({
    [$cb1c78[76]]: 0,
    [$cb1c78[77]]: 1,
    [$cb1c78[78]]: 5,
    [$cb1c78[79]]: 9,
    [$cb1c78[80]]: 0x100,
});
export const SwitchBlockHeightAuto = 0xFFFFFFFF;
export const X360Endian = Object.freeze({
    [$cb1c78[81]]: 0,
    [$cb1c78[65]]: 0x100,
    [$cb1c78[82]]: 0x200,
    [$cb1c78[83]]: 0x300,
    [$cb1c78[84]]: 0x400,
});
export const X360LoaderRows = 0x10000;
export const PaletteFormat = Object.freeze({
    [$cb1c78[85]]: 0, [$cb1c78[86]]: 1, [$cb1c78[87]]: 2,
});
export const PixelProfile = Object.freeze({
    [$cb1c78[1]]: 0,
    [$cb1c78[88]]: 1, [$cb1c78[89]]: 2, [$cb1c78[90]]: 3, [$cb1c78[91]]: 4,
    [$cb1c78[92]]: 5, [$cb1c78[93]]: 6, [$cb1c78[94]]: 7, [$cb1c78[95]]: 8, [$cb1c78[96]]: 9, [$cb1c78[97]]: 10,
    [$cb1c78[98]]: 11, [$cb1c78[99]]: 12, [$cb1c78[100]]: 13, [$cb1c78[101]]: 14, [$cb1c78[102]]: 15, [$cb1c78[103]]: 16,
    [$cb1c78[104]]: 17, [$cb1c78[105]]: 18, [$cb1c78[106]]: 19, [$cb1c78[107]]: 20, [$cb1c78[108]]: 21, [$cb1c78[109]]: 22,
    [$cb1c78[2]]: 23, [$cb1c78[110]]: 24, [$cb1c78[111]]: 25, [$cb1c78[112]]: 26, [$cb1c78[113]]: 27, [$cb1c78[114]]: 28,
    [$cb1c78[86]]: 29, [$cb1c78[115]]: 30, [$cb1c78[116]]: 31, [$cb1c78[117]]: 32,
    [$cb1c78[118]]: 33, [$cb1c78[119]]: 34,
    [$cb1c78[120]]: 35, [$cb1c78[121]]: 36, [$cb1c78[122]]: 37, [$cb1c78[123]]: 38, [$cb1c78[124]]: 39, [$cb1c78[125]]: 40,
    [$cb1c78[126]]: 41, [$cb1c78[127]]: 42, [$cb1c78[128]]: 43,
    [$cb1c78[129]]: 44, [$cb1c78[130]]: 45, [$cb1c78[131]]: 46, [$cb1c78[132]]: 47, [$cb1c78[133]]: 48, [$cb1c78[134]]: 49,
    [$cb1c78[135]]: 50, [$cb1c78[136]]: 51, [$cb1c78[137]]: 52, [$cb1c78[138]]: 53,
    [$cb1c78[139]]: 54, [$cb1c78[140]]: 55, [$cb1c78[141]]: 56, [$cb1c78[142]]: 57, [$cb1c78[143]]: 58,
    [$cb1c78[144]]: 59, [$cb1c78[145]]: 60, [$cb1c78[146]]: 61, [$cb1c78[147]]: 62, [$cb1c78[148]]: 63,
    [$cb1c78[149]]: 64, [$cb1c78[150]]: 65, [$cb1c78[151]]: 66, [$cb1c78[152]]: 67, [$cb1c78[153]]: 68,
    [$cb1c78[154]]: 69, [$cb1c78[155]]: 70, [$cb1c78[156]]: 71, [$cb1c78[157]]: 72,
});
export const TexResult = Object.freeze({
    [$cb1c78[158]]: 0,
    [$cb1c78[159]]: -1,
    [$cb1c78[160]]: -2,
    [$cb1c78[161]]: -3,
    [$cb1c78[162]]: -4,
    [$cb1c78[163]]: -5,
    [$cb1c78[164]]: -6,
    [$cb1c78[165]]: -7,
});
export class TexCodecError extends Error {
    constructor(operation, code, detail) {
        super(`${$cb1c78[166]}${operation}${$cb1c78[167]}${detail ?? $cb1c78[170]}${$cb1c78[168]}${code}${$cb1c78[169]}`);
        this.name = $cb1c78[171];
        this.code = code;
    }
}
let defaultModulePromise = null;
function withInput(mod, bytes, fn) {
    const ptr = mod._malloc(bytes.byteLength);
    if (!ptr)
        throw new TexCodecError($cb1c78[172], TexResult.OUT_OF_MEMORY, $cb1c78[173]);
    try {
        mod.HEAPU8.set(bytes, ptr);
        return fn(ptr);
    }
    finally {
        mod._free(ptr);
    }
}
function throwResult(mod, operation, code) {
    const strPtr = mod._texc_result_str(code);
    throw new TexCodecError(operation, code, strPtr ? mod.UTF8ToString(strPtr) : undefined);
}
function formatName(fmt) {
    for (const [k, v] of Object.entries(TexFormat))
        if (v === fmt)
            return k;
    return `${$cb1c78[174]}${fmt}`;
}
export class TexDecoder {
    constructor(owner) { this._owner = owner; }
    async decode(format, data, width, height) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const out = mod._texc_decode_alloc(format, src, data.byteLength, width, height);
            if (!out)
                throwResult(mod, `${$cb1c78[175]}${formatName(format)}${$cb1c78[169]}`, mod._texc_last_error());
            const rgba = mod.HEAPU8.slice(out, out + width * height * 4);
            mod._texc_free(out);
            return rgba;
        });
    }
    async decodeF32(format, data, width, height) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const out = mod._texc_decode_f32_alloc(format, src, data.byteLength, width, height);
            if (!out)
                throwResult(mod, `${$cb1c78[176]}${formatName(format)}${$cb1c78[169]}`, mod._texc_last_error());
            const px = new Float32Array(mod.HEAPF32.buffer.slice(out, out + width * height * 16));
            mod._texc_free(out);
            return px;
        });
    }
    async decodeSwizzled(mode, format, data, width, height, arg = 0) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const out = mod._texc_decode_swizzled_alloc(mode, format, src, data.byteLength, width, height, arg);
            if (!out)
                throwResult(mod, `${$cb1c78[177]}${formatName(format)}${$cb1c78[169]}`, mod._texc_last_error());
            const rgba = mod.HEAPU8.slice(out, out + width * height * 4);
            mod._texc_free(out);
            return rgba;
        });
    }
    async paletteSize(format) {
        return (await this._owner._mod())._texc_palette_size(format);
    }
    async decodePaletted(format, data, width, height, palette, paletteFormat) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => withInput(mod, palette, (pal) => {
            const out = mod._texc_decode_paletted_alloc(format, src, data.byteLength, width, height, pal, palette.byteLength, paletteFormat);
            if (!out)
                throwResult(mod, `${$cb1c78[178]}${formatName(format)}${$cb1c78[169]}`, mod._texc_last_error());
            const rgba = mod.HEAPU8.slice(out, out + width * height * 4);
            mod._texc_free(out);
            return rgba;
        }));
    }
}
export class TexEncoder {
    constructor(owner) { this._owner = owner; }
    async encodedSize(format, width, height) {
        const mod = await this._owner._mod();
        return mod._texc_encoded_size(format, width, height);
    }
    async encode(format, rgba, width, height, options = {}) {
        const mod = await this._owner._mod();
        const threshold = options.alphaThreshold ?? 128;
        return withInput(mod, rgba, (src) => {
            const encSize = mod._texc_encoded_size(format, width, height);
            if (!encSize)
                throwResult(mod, `${$cb1c78[179]}${formatName(format)}${$cb1c78[169]}`, TexResult.INVALID_ARG);
            const dst = mod._malloc(encSize);
            if (!dst)
                throwResult(mod, $cb1c78[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_encode_with_options(format, src, rgba.byteLength, width, height, dst, encSize, threshold);
                if (rc !== TexResult.OK)
                    throwResult(mod, `${$cb1c78[179]}${formatName(format)}${$cb1c78[169]}`, rc);
                return mod.HEAPU8.slice(dst, dst + encSize);
            }
            finally {
                mod._free(dst);
            }
        });
    }
}
export class TexSwizzler {
    constructor(owner) { this._owner = owner; }
    async swizzledSize(mode, format, width, height, arg = 0) {
        const mod = await this._owner._mod();
        return mod._texc_swizzled_size(mode, format, width, height, arg);
    }
    async unswizzledSize(mode, format, width, height, arg = 0) {
        const mod = await this._owner._mod();
        return mod._texc_unswizzled_size(mode, format, width, height, arg);
    }
    async unswizzle(mode, format, data, width, height, arg = 0) {
        return this._convert(mode, format, data, width, height, arg, 1);
    }
    async reswizzle(mode, format, data, width, height, arg = 0) {
        return this._convert(mode, format, data, width, height, arg, 0);
    }
    async swizzle(mode, format, data, width, height, arg = 0) {
        return this.reswizzle(mode, format, data, width, height, arg);
    }
    async surfaceLayout(mode, format, width, height, mipCount, { sliceCount = 1, arg = 0, depth = 1 } = {}) {
        const mod = await this._owner._mod();
        const ptr = mod._malloc(k_layoutSize);
        try {
            const rc = depth > 1
                ? mod._texc_get_volume_layout(mode, format, width, height, depth, mipCount, arg, ptr)
                : mod._texc_get_surface_layout(mode, format, width, height, mipCount, sliceCount, arg, ptr);
            if (rc !== 0)
                throwResult(mod, $cb1c78[180], rc);
            return readLayout(mod, ptr);
        }
        finally {
            mod._free(ptr);
        }
    }
    async detectPS5TileMode(format, width, height, mipCount, dataSize, { sliceCount = 1 } = {}) {
        const mod = await this._owner._mod();
        const ptr = mod._malloc(4);
        try {
            const rc = mod._texc_ps5_detect_tile_mode(format, width, height, mipCount, sliceCount, BigInt(dataSize), ptr);
            if (rc !== 0)
                throwResult(mod, $cb1c78[181], rc);
            return mod.getValue(ptr, $cb1c78[182]) >>> 0;
        }
        finally {
            mod._free(ptr);
        }
    }
    async defaultPS5TileMode(format, width, height) {
        const mod = await this._owner._mod();
        return mod._texc_ps5_default_tile_mode(format, width, height) >>> 0;
    }
    async unswizzleMip(mode, format, surface, width, height, mipCount, mip, { sliceCount = 1, slice = 0, arg = 0, depth = 1 } = {}) {
        const mod = await this._owner._mod();
        return withInput(mod, surface, (src) => {
            const sizePtr = mod._malloc(4);
            try {
                const out = depth > 1
                    ? mod._texc_unswizzle_volume_mip_alloc(mode, format, src, surface.byteLength, width, height, depth, mipCount, arg, mip, sizePtr)
                    : mod._texc_unswizzle_mip_alloc(mode, format, src, surface.byteLength, width, height, mipCount, sliceCount, arg, mip, slice, sizePtr);
                if (!out)
                    throwResult(mod, $cb1c78[183], mod._texc_last_error());
                const size = mod.getValue(sizePtr, $cb1c78[182]) >>> 0;
                const bytes = mod.HEAPU8.slice(out, out + size);
                mod._texc_free(out);
                return bytes;
            }
            finally {
                mod._free(sizePtr);
            }
        });
    }
    async reswizzleMip(mode, format, surface, mipData, width, height, mipCount, mip, { sliceCount = 1, slice = 0, arg = 0, depth = 1 } = {}) {
        const mod = await this._owner._mod();
        return withInput(mod, mipData, (src) => {
            const surf = mod._malloc(surface.byteLength || 1);
            try {
                mod.HEAPU8.set(surface, surf);
                const rc = depth > 1
                    ? mod._texc_reswizzle_volume_mip(mode, format, width, height, depth, mipCount, arg, mip, src, mipData.byteLength, surf, surface.byteLength)
                    : mod._texc_reswizzle_mip(mode, format, width, height, mipCount, sliceCount, arg, mip, slice, src, mipData.byteLength, surf, surface.byteLength);
                if (rc !== 0)
                    throwResult(mod, $cb1c78[184], rc);
                return mod.HEAPU8.slice(surf, surf + surface.byteLength);
            }
            finally {
                mod._free(surf);
            }
        });
    }
    async _convert(mode, format, data, width, height, arg, toLinear) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const sizePtr = mod._malloc(4);
            try {
                const out = mod._texc_swizzle_alloc(mode, format, src, data.byteLength, width, height, arg, toLinear, sizePtr);
                if (!out)
                    throwResult(mod, toLinear ? $cb1c78[185] : $cb1c78[186], mod._texc_last_error());
                const size = mod.getValue(sizePtr, $cb1c78[182]) >>> 0;
                const bytes = mod.HEAPU8.slice(out, out + size);
                mod._texc_free(out);
                return bytes;
            }
            finally {
                mod._free(sizePtr);
            }
        });
    }
}
const k_mipLayoutSize = 48;
const k_layoutSize = 48 + 16 * k_mipLayoutSize;
function readU32(mod, ptr) { return mod.getValue(ptr, $cb1c78[182]) >>> 0; }
function readU64(mod, ptr) {
    return readU32(mod, ptr + 4) * 4294967296 + readU32(mod, ptr);
}
function readLayout(mod, p) {
    const u32 = (o) => readU32(mod, p + o);
    const mipCount = u32(0);
    const mips = [];
    for (let i = 0; i < mipCount; i++) {
        const m = p + 48 + i * k_mipLayoutSize;
        const mu = (o) => readU32(mod, m + o);
        mips.push({
            width: mu(0), height: mu(4), paddedWidth: mu(8), paddedHeight: mu(12),
            offset: readU64(mod, m + 16), size: readU64(mod, m + 24),
            inTail: mu(32) !== 0, tailX: mu(36), tailY: mu(40),
            depth: mu(44) || 1,
        });
    }
    return {
        mipCount, sliceCount: u32(4), firstMipInTail: u32(8),
        blockWidth: u32(12), blockHeight: u32(16), blockBytes: u32(20),
        elementBytes: u32(24), sliceSize: readU64(mod, p + 32),
        totalSize: readU64(mod, p + 40), mips,
    };
}
export class TexImage {
    constructor(owner) { this._owner = owner; }
    async profileBytesPerPixel(profile) {
        const mod = await this._owner._mod();
        return mod._texc_profile_bytes_per_pixel(profile);
    }
    async convertProfile(srcProfile, dstProfile, data, pixelCount) {
        const mod = await this._owner._mod();
        const sbpp = mod._texc_profile_bytes_per_pixel(srcProfile);
        const dbpp = mod._texc_profile_bytes_per_pixel(dstProfile);
        if (!sbpp || !dbpp)
            throwResult(mod, $cb1c78[187], TexResult.INVALID_ARG);
        const count = pixelCount ?? Math.floor(data.byteLength / sbpp);
        return withInput(mod, data, (src) => {
            const outSize = count * dbpp;
            const dst = mod._malloc(outSize);
            if (!dst)
                throwResult(mod, $cb1c78[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_convert_profile(srcProfile, src, data.byteLength, dstProfile, dst, outSize, count);
                if (rc !== TexResult.OK)
                    throwResult(mod, $cb1c78[187], rc);
                return mod.HEAPU8.slice(dst, dst + outSize);
            }
            finally {
                mod._free(dst);
            }
        });
    }
    async flipY(data, width, height, bytesPerPixel = 4) {
        return this._flip($cb1c78[188], data, width, height, bytesPerPixel);
    }
    async flipX(data, width, height, bytesPerPixel = 4) {
        return this._flip($cb1c78[189], data, width, height, bytesPerPixel);
    }
    async _flip(fn, data, width, height, bytesPerPixel) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const size = width * height * bytesPerPixel;
            const dst = mod._malloc(size);
            if (!dst)
                throwResult(mod, $cb1c78[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod[fn](src, data.byteLength, dst, size, width, height, bytesPerPixel);
                if (rc !== TexResult.OK)
                    throwResult(mod, fn.slice(6), rc);
                return mod.HEAPU8.slice(dst, dst + size);
            }
            finally {
                mod._free(dst);
            }
        });
    }
    async crop(data, width, height, bytesPerPixel, x, y, cropWidth, cropHeight) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const size = cropWidth * cropHeight * bytesPerPixel;
            const dst = mod._malloc(size);
            if (!dst)
                throwResult(mod, $cb1c78[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_crop(src, data.byteLength, width, height, bytesPerPixel, x, y, cropWidth, cropHeight, dst, size);
                if (rc !== TexResult.OK)
                    throwResult(mod, $cb1c78[190], rc);
                return mod.HEAPU8.slice(dst, dst + size);
            }
            finally {
                mod._free(dst);
            }
        });
    }
}
export class TexCodec {
    constructor(module) {
        this.module = module;
        this.decoder = new TexDecoder(this);
        this.encoder = new TexEncoder(this);
        this.swizzler = new TexSwizzler(this);
        this.image = new TexImage(this);
    }
    static async load(options = {}) {
        if (options.factory)
            return new TexCodec(await options.factory());
        if (options.moduleUrl) {
            const factory = (await import(options.moduleUrl.toString())).default;
            return new TexCodec(await factory());
        }
        defaultModulePromise ??= import(new URL($cb1c78[191], import.meta.url).href)
            .then((m) => m.default());
        return new TexCodec(await defaultModulePromise);
    }
    async version() {
        const mod = await this._mod();
        const v = mod._texc_version();
        return {
            major: v >>> 16,
            minor: (v >>> 8) & 0xff,
            patch: v & 0xff,
            string: mod.UTF8ToString(mod._texc_version_string()),
            wrapper: VERSION,
        };
    }
    async buildInfo() {
        const mod = await this._mod();
        return mod.UTF8ToString(mod._texc_build_info());
    }
    async checkVersion(options = {}) {
        const { string: binary } = await this.version();
        const ok = binary === VERSION;
        if (!ok && options.throwOnMismatch)
            throw new TexCodecError($cb1c78[192], TexResult.UNSUPPORTED, `${$cb1c78[193]}${VERSION}${$cb1c78[194]}${binary}`);
        return ok;
    }
    async formatName(format) {
        const mod = await this._mod();
        const p = mod._texc_format_name(format);
        return p ? mod.UTF8ToString(p) : null;
    }
    async blockDims(format) {
        const mod = await this._mod();
        const buf = mod._malloc(12);
        try {
            const rc = mod._texc_block_dims(format, buf, buf + 4, buf + 8);
            if (rc !== TexResult.OK)
                throwResult(mod, $cb1c78[195], rc);
            return {
                width: mod.getValue(buf, $cb1c78[182]),
                height: mod.getValue(buf + 4, $cb1c78[182]),
                bytes: mod.getValue(buf + 8, $cb1c78[182]),
            };
        }
        finally {
            mod._free(buf);
        }
    }
    async _mod() { return this.module; }
}
for (const [name, fmt] of Object.entries(TexFormat)) {
    if (fmt === TexFormat.INVALID)
        continue;
    TexEncoder.prototype[`${$cb1c78[196]}${name}`] = function (width, height) {
        return this.encodedSize(fmt, width, height);
    };
    if (name.startsWith($cb1c78[197]))
        continue;
    TexDecoder.prototype[`${$cb1c78[198]}${name}`] = function (data, width, height) {
        return this.decode(fmt, data, width, height);
    };
    TexDecoder.prototype[`${$cb1c78[199]}${name}`] = function (data, width, height) {
        return this.decodeF32(fmt, data, width, height);
    };
    TexEncoder.prototype[`${$cb1c78[200]}${name}`] =
        function (rgba, width, height, options) {
            return this.encode(fmt, rgba, width, height, options);
        };
}
const k_modeNames = Object.freeze({
    [$cb1c78[66]]: $cb1c78[66], [$cb1c78[67]]: $cb1c78[67], [$cb1c78[68]]: $cb1c78[201], [$cb1c78[75]]: $cb1c78[202],
    [$cb1c78[69]]: $cb1c78[203], [$cb1c78[70]]: $cb1c78[70],
    [$cb1c78[71]]: $cb1c78[71], [$cb1c78[72]]: $cb1c78[72], [$cb1c78[73]]: $cb1c78[204], [$cb1c78[74]]: $cb1c78[74],
});
for (const [key, pretty] of Object.entries(k_modeNames)) {
    const mode = SwizzleMode[key];
    TexSwizzler.prototype[`${$cb1c78[185]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.unswizzle(mode, format, data, width, height, arg);
        };
    TexSwizzler.prototype[`${$cb1c78[186]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.reswizzle(mode, format, data, width, height, arg);
        };
    TexSwizzler.prototype[`${$cb1c78[205]}${pretty}`] =
        function (format, width, height, arg = 0) {
            return this.swizzledSize(mode, format, width, height, arg);
        };
    TexDecoder.prototype[`${$cb1c78[206]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.decodeSwizzled(mode, format, data, width, height, arg);
        };
}
