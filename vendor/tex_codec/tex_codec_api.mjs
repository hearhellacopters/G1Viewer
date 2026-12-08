const $aac309=((b,k,c)=>{const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++){k=(Math.imul(k,1103515245)+12345)>>>0;u[i]=r.charCodeAt(i)^(k>>>24)}return new TextDecoder().decode(u).split(c).map(s=>Object.keys({[s]:0})[0])})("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",3690140508,"\u0000");export const VERSION = $aac309[0];
export const TexFormat = Object.freeze({
    [$aac309[1]]: 0,
    [$aac309[2]]: 1,
    [$aac309[3]]: 2, [$aac309[4]]: 3, [$aac309[5]]: 4,
    [$aac309[6]]: 5, [$aac309[7]]: 6, [$aac309[8]]: 7, [$aac309[9]]: 8,
    [$aac309[10]]: 9, [$aac309[11]]: 10, [$aac309[12]]: 11,
    [$aac309[13]]: 12, [$aac309[14]]: 13, [$aac309[15]]: 14, [$aac309[16]]: 15,
    [$aac309[17]]: 16, [$aac309[18]]: 17, [$aac309[19]]: 18, [$aac309[20]]: 19,
    [$aac309[21]]: 20, [$aac309[22]]: 21,
    [$aac309[23]]: 22, [$aac309[24]]: 23,
    [$aac309[25]]: 24, [$aac309[26]]: 25,
    [$aac309[27]]: 26, [$aac309[28]]: 27, [$aac309[29]]: 28, [$aac309[30]]: 29, [$aac309[31]]: 30,
    [$aac309[32]]: 31, [$aac309[33]]: 32, [$aac309[34]]: 33, [$aac309[35]]: 34, [$aac309[36]]: 35,
    [$aac309[37]]: 36, [$aac309[38]]: 37, [$aac309[39]]: 38, [$aac309[40]]: 39,
    [$aac309[41]]: 40, [$aac309[42]]: 41, [$aac309[43]]: 42,
    [$aac309[44]]: 43, [$aac309[45]]: 44, [$aac309[46]]: 45,
    [$aac309[47]]: 46, [$aac309[48]]: 47,
    [$aac309[49]]: 48, [$aac309[50]]: 49, [$aac309[51]]: 50, [$aac309[52]]: 51, [$aac309[53]]: 52,
    [$aac309[54]]: 53, [$aac309[55]]: 54, [$aac309[56]]: 55,
    [$aac309[57]]: 56, [$aac309[58]]: 57, [$aac309[59]]: 58,
    [$aac309[60]]: 59, [$aac309[61]]: 60, [$aac309[62]]: 61, [$aac309[63]]: 62, [$aac309[64]]: 63,
});
export const SwizzleMode = Object.freeze({
    [$aac309[65]]: 0,
    [$aac309[66]]: 1,
    [$aac309[67]]: 2,
    [$aac309[68]]: 3,
    [$aac309[69]]: 4,
    [$aac309[70]]: 5,
    [$aac309[71]]: 6,
    [$aac309[72]]: 7,
    [$aac309[73]]: 8,
    [$aac309[74]]: 9,
    [$aac309[75]]: 10,
});
export const PS5TileMode = Object.freeze({
    [$aac309[76]]: 0,
    [$aac309[77]]: 1,
    [$aac309[78]]: 5,
    [$aac309[79]]: 9,
    [$aac309[80]]: 0x100,
});
export const SwitchBlockHeightAuto = 0xFFFFFFFF;
export const X360Endian = Object.freeze({
    [$aac309[81]]: 0,
    [$aac309[65]]: 0x100,
    [$aac309[82]]: 0x200,
    [$aac309[83]]: 0x300,
    [$aac309[84]]: 0x400,
});
export const X360LoaderRows = 0x10000;
export const PaletteFormat = Object.freeze({
    [$aac309[85]]: 0, [$aac309[86]]: 1, [$aac309[87]]: 2,
});
export const PixelProfile = Object.freeze({
    [$aac309[1]]: 0,
    [$aac309[88]]: 1, [$aac309[89]]: 2, [$aac309[90]]: 3, [$aac309[91]]: 4,
    [$aac309[92]]: 5, [$aac309[93]]: 6, [$aac309[94]]: 7, [$aac309[95]]: 8, [$aac309[96]]: 9, [$aac309[97]]: 10,
    [$aac309[98]]: 11, [$aac309[99]]: 12, [$aac309[100]]: 13, [$aac309[101]]: 14, [$aac309[102]]: 15, [$aac309[103]]: 16,
    [$aac309[104]]: 17, [$aac309[105]]: 18, [$aac309[106]]: 19, [$aac309[107]]: 20, [$aac309[108]]: 21, [$aac309[109]]: 22,
    [$aac309[2]]: 23, [$aac309[110]]: 24, [$aac309[111]]: 25, [$aac309[112]]: 26, [$aac309[113]]: 27, [$aac309[114]]: 28,
    [$aac309[86]]: 29, [$aac309[115]]: 30, [$aac309[116]]: 31, [$aac309[117]]: 32,
    [$aac309[118]]: 33, [$aac309[119]]: 34,
    [$aac309[120]]: 35, [$aac309[121]]: 36, [$aac309[122]]: 37, [$aac309[123]]: 38, [$aac309[124]]: 39, [$aac309[125]]: 40,
    [$aac309[126]]: 41, [$aac309[127]]: 42, [$aac309[128]]: 43,
    [$aac309[129]]: 44, [$aac309[130]]: 45, [$aac309[131]]: 46, [$aac309[132]]: 47, [$aac309[133]]: 48, [$aac309[134]]: 49,
    [$aac309[135]]: 50, [$aac309[136]]: 51, [$aac309[137]]: 52, [$aac309[138]]: 53,
    [$aac309[139]]: 54, [$aac309[140]]: 55, [$aac309[141]]: 56, [$aac309[142]]: 57, [$aac309[143]]: 58,
    [$aac309[144]]: 59, [$aac309[145]]: 60, [$aac309[146]]: 61, [$aac309[147]]: 62, [$aac309[148]]: 63,
    [$aac309[149]]: 64, [$aac309[150]]: 65, [$aac309[151]]: 66, [$aac309[152]]: 67, [$aac309[153]]: 68,
    [$aac309[154]]: 69, [$aac309[155]]: 70, [$aac309[156]]: 71, [$aac309[157]]: 72,
});
export const TexResult = Object.freeze({
    [$aac309[158]]: 0,
    [$aac309[159]]: -1,
    [$aac309[160]]: -2,
    [$aac309[161]]: -3,
    [$aac309[162]]: -4,
    [$aac309[163]]: -5,
    [$aac309[164]]: -6,
    [$aac309[165]]: -7,
});
export class TexCodecError extends Error {
    constructor(operation, code, detail) {
        super(`${$aac309[166]}${operation}${$aac309[167]}${detail ?? $aac309[170]}${$aac309[168]}${code}${$aac309[169]}`);
        this.name = $aac309[171];
        this.code = code;
    }
}
let defaultModulePromise = null;
function withInput(mod, bytes, fn) {
    const ptr = mod._malloc(bytes.byteLength);
    if (!ptr)
        throw new TexCodecError($aac309[172], TexResult.OUT_OF_MEMORY, $aac309[173]);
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
    return `${$aac309[174]}${fmt}`;
}
export class TexDecoder {
    constructor(owner) { this._owner = owner; }
    async decode(format, data, width, height) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const out = mod._texc_decode_alloc(format, src, data.byteLength, width, height);
            if (!out)
                throwResult(mod, `${$aac309[175]}${formatName(format)}${$aac309[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$aac309[176]}${formatName(format)}${$aac309[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$aac309[177]}${formatName(format)}${$aac309[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$aac309[178]}${formatName(format)}${$aac309[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$aac309[179]}${formatName(format)}${$aac309[169]}`, TexResult.INVALID_ARG);
            const dst = mod._malloc(encSize);
            if (!dst)
                throwResult(mod, $aac309[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_encode_with_options(format, src, rgba.byteLength, width, height, dst, encSize, threshold);
                if (rc !== TexResult.OK)
                    throwResult(mod, `${$aac309[179]}${formatName(format)}${$aac309[169]}`, rc);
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
                throwResult(mod, $aac309[180], rc);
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
                throwResult(mod, $aac309[181], rc);
            return mod.getValue(ptr, $aac309[182]) >>> 0;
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
                    throwResult(mod, $aac309[183], mod._texc_last_error());
                const size = mod.getValue(sizePtr, $aac309[182]) >>> 0;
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
                    throwResult(mod, $aac309[184], rc);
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
                    throwResult(mod, toLinear ? $aac309[185] : $aac309[186], mod._texc_last_error());
                const size = mod.getValue(sizePtr, $aac309[182]) >>> 0;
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
function readU32(mod, ptr) { return mod.getValue(ptr, $aac309[182]) >>> 0; }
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
            throwResult(mod, $aac309[187], TexResult.INVALID_ARG);
        const count = pixelCount ?? Math.floor(data.byteLength / sbpp);
        return withInput(mod, data, (src) => {
            const outSize = count * dbpp;
            const dst = mod._malloc(outSize);
            if (!dst)
                throwResult(mod, $aac309[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_convert_profile(srcProfile, src, data.byteLength, dstProfile, dst, outSize, count);
                if (rc !== TexResult.OK)
                    throwResult(mod, $aac309[187], rc);
                return mod.HEAPU8.slice(dst, dst + outSize);
            }
            finally {
                mod._free(dst);
            }
        });
    }
    async flipY(data, width, height, bytesPerPixel = 4) {
        return this._flip($aac309[188], data, width, height, bytesPerPixel);
    }
    async flipX(data, width, height, bytesPerPixel = 4) {
        return this._flip($aac309[189], data, width, height, bytesPerPixel);
    }
    async _flip(fn, data, width, height, bytesPerPixel) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const size = width * height * bytesPerPixel;
            const dst = mod._malloc(size);
            if (!dst)
                throwResult(mod, $aac309[172], TexResult.OUT_OF_MEMORY);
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
                throwResult(mod, $aac309[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_crop(src, data.byteLength, width, height, bytesPerPixel, x, y, cropWidth, cropHeight, dst, size);
                if (rc !== TexResult.OK)
                    throwResult(mod, $aac309[190], rc);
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
        defaultModulePromise ??= import(new URL($aac309[191], import.meta.url).href)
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
            throw new TexCodecError($aac309[192], TexResult.UNSUPPORTED, `${$aac309[193]}${VERSION}${$aac309[194]}${binary}`);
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
                throwResult(mod, $aac309[195], rc);
            return {
                width: mod.getValue(buf, $aac309[182]),
                height: mod.getValue(buf + 4, $aac309[182]),
                bytes: mod.getValue(buf + 8, $aac309[182]),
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
    TexEncoder.prototype[`${$aac309[196]}${name}`] = function (width, height) {
        return this.encodedSize(fmt, width, height);
    };
    if (name.startsWith($aac309[197]))
        continue;
    TexDecoder.prototype[`${$aac309[198]}${name}`] = function (data, width, height) {
        return this.decode(fmt, data, width, height);
    };
    TexDecoder.prototype[`${$aac309[199]}${name}`] = function (data, width, height) {
        return this.decodeF32(fmt, data, width, height);
    };
    TexEncoder.prototype[`${$aac309[200]}${name}`] =
        function (rgba, width, height, options) {
            return this.encode(fmt, rgba, width, height, options);
        };
}
const k_modeNames = Object.freeze({
    [$aac309[66]]: $aac309[66], [$aac309[67]]: $aac309[67], [$aac309[68]]: $aac309[201], [$aac309[75]]: $aac309[202],
    [$aac309[69]]: $aac309[203], [$aac309[70]]: $aac309[70],
    [$aac309[71]]: $aac309[71], [$aac309[72]]: $aac309[72], [$aac309[73]]: $aac309[204], [$aac309[74]]: $aac309[74],
});
for (const [key, pretty] of Object.entries(k_modeNames)) {
    const mode = SwizzleMode[key];
    TexSwizzler.prototype[`${$aac309[185]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.unswizzle(mode, format, data, width, height, arg);
        };
    TexSwizzler.prototype[`${$aac309[186]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.reswizzle(mode, format, data, width, height, arg);
        };
    TexSwizzler.prototype[`${$aac309[205]}${pretty}`] =
        function (format, width, height, arg = 0) {
            return this.swizzledSize(mode, format, width, height, arg);
        };
    TexDecoder.prototype[`${$aac309[206]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.decodeSwizzled(mode, format, data, width, height, arg);
        };
}
