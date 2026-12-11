const $069f9f=((b,k,c)=>{const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++){k=(Math.imul(k,1103515245)+12345)>>>0;u[i]=r.charCodeAt(i)^(k>>>24)}return new TextDecoder().decode(u).split(c).map(s=>Object.keys({[s]:0})[0])})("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",2317667287,"\u0000");export const VERSION = $069f9f[0];
export const TexFormat = Object.freeze({
    [$069f9f[1]]: 0,
    [$069f9f[2]]: 1,
    [$069f9f[3]]: 2, [$069f9f[4]]: 3, [$069f9f[5]]: 4,
    [$069f9f[6]]: 5, [$069f9f[7]]: 6, [$069f9f[8]]: 7, [$069f9f[9]]: 8,
    [$069f9f[10]]: 9, [$069f9f[11]]: 10, [$069f9f[12]]: 11,
    [$069f9f[13]]: 12, [$069f9f[14]]: 13, [$069f9f[15]]: 14, [$069f9f[16]]: 15,
    [$069f9f[17]]: 16, [$069f9f[18]]: 17, [$069f9f[19]]: 18, [$069f9f[20]]: 19,
    [$069f9f[21]]: 20, [$069f9f[22]]: 21,
    [$069f9f[23]]: 22, [$069f9f[24]]: 23,
    [$069f9f[25]]: 24, [$069f9f[26]]: 25,
    [$069f9f[27]]: 26, [$069f9f[28]]: 27, [$069f9f[29]]: 28, [$069f9f[30]]: 29, [$069f9f[31]]: 30,
    [$069f9f[32]]: 31, [$069f9f[33]]: 32, [$069f9f[34]]: 33, [$069f9f[35]]: 34, [$069f9f[36]]: 35,
    [$069f9f[37]]: 36, [$069f9f[38]]: 37, [$069f9f[39]]: 38, [$069f9f[40]]: 39,
    [$069f9f[41]]: 40, [$069f9f[42]]: 41, [$069f9f[43]]: 42,
    [$069f9f[44]]: 43, [$069f9f[45]]: 44, [$069f9f[46]]: 45,
    [$069f9f[47]]: 46, [$069f9f[48]]: 47,
    [$069f9f[49]]: 48, [$069f9f[50]]: 49, [$069f9f[51]]: 50, [$069f9f[52]]: 51, [$069f9f[53]]: 52,
    [$069f9f[54]]: 53, [$069f9f[55]]: 54, [$069f9f[56]]: 55,
    [$069f9f[57]]: 56, [$069f9f[58]]: 57, [$069f9f[59]]: 58,
    [$069f9f[60]]: 59, [$069f9f[61]]: 60, [$069f9f[62]]: 61, [$069f9f[63]]: 62, [$069f9f[64]]: 63,
});
export const SwizzleMode = Object.freeze({
    [$069f9f[65]]: 0,
    [$069f9f[66]]: 1,
    [$069f9f[67]]: 2,
    [$069f9f[68]]: 3,
    [$069f9f[69]]: 4,
    [$069f9f[70]]: 5,
    [$069f9f[71]]: 6,
    [$069f9f[72]]: 7,
    [$069f9f[73]]: 8,
    [$069f9f[74]]: 9,
    [$069f9f[75]]: 10,
});
export const PS5TileMode = Object.freeze({
    [$069f9f[76]]: 0,
    [$069f9f[77]]: 1,
    [$069f9f[78]]: 5,
    [$069f9f[79]]: 9,
    [$069f9f[80]]: 0x100,
});
export const SwitchBlockHeightAuto = 0xFFFFFFFF;
export const X360Endian = Object.freeze({
    [$069f9f[81]]: 0,
    [$069f9f[65]]: 0x100,
    [$069f9f[82]]: 0x200,
    [$069f9f[83]]: 0x300,
    [$069f9f[84]]: 0x400,
});
export const X360LoaderRows = 0x10000;
export const PaletteFormat = Object.freeze({
    [$069f9f[85]]: 0, [$069f9f[86]]: 1, [$069f9f[87]]: 2,
});
export const PixelProfile = Object.freeze({
    [$069f9f[1]]: 0,
    [$069f9f[88]]: 1, [$069f9f[89]]: 2, [$069f9f[90]]: 3, [$069f9f[91]]: 4,
    [$069f9f[92]]: 5, [$069f9f[93]]: 6, [$069f9f[94]]: 7, [$069f9f[95]]: 8, [$069f9f[96]]: 9, [$069f9f[97]]: 10,
    [$069f9f[98]]: 11, [$069f9f[99]]: 12, [$069f9f[100]]: 13, [$069f9f[101]]: 14, [$069f9f[102]]: 15, [$069f9f[103]]: 16,
    [$069f9f[104]]: 17, [$069f9f[105]]: 18, [$069f9f[106]]: 19, [$069f9f[107]]: 20, [$069f9f[108]]: 21, [$069f9f[109]]: 22,
    [$069f9f[2]]: 23, [$069f9f[110]]: 24, [$069f9f[111]]: 25, [$069f9f[112]]: 26, [$069f9f[113]]: 27, [$069f9f[114]]: 28,
    [$069f9f[86]]: 29, [$069f9f[115]]: 30, [$069f9f[116]]: 31, [$069f9f[117]]: 32,
    [$069f9f[118]]: 33, [$069f9f[119]]: 34,
    [$069f9f[120]]: 35, [$069f9f[121]]: 36, [$069f9f[122]]: 37, [$069f9f[123]]: 38, [$069f9f[124]]: 39, [$069f9f[125]]: 40,
    [$069f9f[126]]: 41, [$069f9f[127]]: 42, [$069f9f[128]]: 43,
    [$069f9f[129]]: 44, [$069f9f[130]]: 45, [$069f9f[131]]: 46, [$069f9f[132]]: 47, [$069f9f[133]]: 48, [$069f9f[134]]: 49,
    [$069f9f[135]]: 50, [$069f9f[136]]: 51, [$069f9f[137]]: 52, [$069f9f[138]]: 53,
    [$069f9f[139]]: 54, [$069f9f[140]]: 55, [$069f9f[141]]: 56, [$069f9f[142]]: 57, [$069f9f[143]]: 58,
    [$069f9f[144]]: 59, [$069f9f[145]]: 60, [$069f9f[146]]: 61, [$069f9f[147]]: 62, [$069f9f[148]]: 63,
    [$069f9f[149]]: 64, [$069f9f[150]]: 65, [$069f9f[151]]: 66, [$069f9f[152]]: 67, [$069f9f[153]]: 68,
    [$069f9f[154]]: 69, [$069f9f[155]]: 70, [$069f9f[156]]: 71, [$069f9f[157]]: 72,
});
export const TexResult = Object.freeze({
    [$069f9f[158]]: 0,
    [$069f9f[159]]: -1,
    [$069f9f[160]]: -2,
    [$069f9f[161]]: -3,
    [$069f9f[162]]: -4,
    [$069f9f[163]]: -5,
    [$069f9f[164]]: -6,
    [$069f9f[165]]: -7,
});
export class TexCodecError extends Error {
    constructor(operation, code, detail) {
        super(`${$069f9f[166]}${operation}${$069f9f[167]}${detail ?? $069f9f[170]}${$069f9f[168]}${code}${$069f9f[169]}`);
        this.name = $069f9f[171];
        this.code = code;
    }
}
let defaultModulePromise = null;
function withInput(mod, bytes, fn) {
    const ptr = mod._malloc(bytes.byteLength);
    if (!ptr)
        throw new TexCodecError($069f9f[172], TexResult.OUT_OF_MEMORY, $069f9f[173]);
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
    return `${$069f9f[174]}${fmt}`;
}
export class TexDecoder {
    constructor(owner) { this._owner = owner; }
    async decode(format, data, width, height) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const out = mod._texc_decode_alloc(format, src, data.byteLength, width, height);
            if (!out)
                throwResult(mod, `${$069f9f[175]}${formatName(format)}${$069f9f[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$069f9f[176]}${formatName(format)}${$069f9f[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$069f9f[177]}${formatName(format)}${$069f9f[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$069f9f[178]}${formatName(format)}${$069f9f[169]}`, mod._texc_last_error());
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
                throwResult(mod, `${$069f9f[179]}${formatName(format)}${$069f9f[169]}`, TexResult.INVALID_ARG);
            const dst = mod._malloc(encSize);
            if (!dst)
                throwResult(mod, $069f9f[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_encode_with_options(format, src, rgba.byteLength, width, height, dst, encSize, threshold);
                if (rc !== TexResult.OK)
                    throwResult(mod, `${$069f9f[179]}${formatName(format)}${$069f9f[169]}`, rc);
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
                throwResult(mod, $069f9f[180], rc);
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
                throwResult(mod, $069f9f[181], rc);
            return mod.getValue(ptr, $069f9f[182]) >>> 0;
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
                    throwResult(mod, $069f9f[183], mod._texc_last_error());
                const size = mod.getValue(sizePtr, $069f9f[182]) >>> 0;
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
                    throwResult(mod, $069f9f[184], rc);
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
                    throwResult(mod, toLinear ? $069f9f[185] : $069f9f[186], mod._texc_last_error());
                const size = mod.getValue(sizePtr, $069f9f[182]) >>> 0;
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
function readU32(mod, ptr) { return mod.getValue(ptr, $069f9f[182]) >>> 0; }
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
            throwResult(mod, $069f9f[187], TexResult.INVALID_ARG);
        const count = pixelCount ?? Math.floor(data.byteLength / sbpp);
        return withInput(mod, data, (src) => {
            const outSize = count * dbpp;
            const dst = mod._malloc(outSize);
            if (!dst)
                throwResult(mod, $069f9f[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_convert_profile(srcProfile, src, data.byteLength, dstProfile, dst, outSize, count);
                if (rc !== TexResult.OK)
                    throwResult(mod, $069f9f[187], rc);
                return mod.HEAPU8.slice(dst, dst + outSize);
            }
            finally {
                mod._free(dst);
            }
        });
    }
    async flipY(data, width, height, bytesPerPixel = 4) {
        return this._flip($069f9f[188], data, width, height, bytesPerPixel);
    }
    async flipX(data, width, height, bytesPerPixel = 4) {
        return this._flip($069f9f[189], data, width, height, bytesPerPixel);
    }
    async _flip(fn, data, width, height, bytesPerPixel) {
        const mod = await this._owner._mod();
        return withInput(mod, data, (src) => {
            const size = width * height * bytesPerPixel;
            const dst = mod._malloc(size);
            if (!dst)
                throwResult(mod, $069f9f[172], TexResult.OUT_OF_MEMORY);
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
                throwResult(mod, $069f9f[172], TexResult.OUT_OF_MEMORY);
            try {
                const rc = mod._texc_crop(src, data.byteLength, width, height, bytesPerPixel, x, y, cropWidth, cropHeight, dst, size);
                if (rc !== TexResult.OK)
                    throwResult(mod, $069f9f[190], rc);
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
        defaultModulePromise ??= import(new URL($069f9f[191], import.meta.url).href)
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
            throw new TexCodecError($069f9f[192], TexResult.UNSUPPORTED, `${$069f9f[193]}${VERSION}${$069f9f[194]}${binary}`);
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
                throwResult(mod, $069f9f[195], rc);
            return {
                width: mod.getValue(buf, $069f9f[182]),
                height: mod.getValue(buf + 4, $069f9f[182]),
                bytes: mod.getValue(buf + 8, $069f9f[182]),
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
    TexEncoder.prototype[`${$069f9f[196]}${name}`] = function (width, height) {
        return this.encodedSize(fmt, width, height);
    };
    if (name.startsWith($069f9f[197]))
        continue;
    TexDecoder.prototype[`${$069f9f[198]}${name}`] = function (data, width, height) {
        return this.decode(fmt, data, width, height);
    };
    TexDecoder.prototype[`${$069f9f[199]}${name}`] = function (data, width, height) {
        return this.decodeF32(fmt, data, width, height);
    };
    TexEncoder.prototype[`${$069f9f[200]}${name}`] =
        function (rgba, width, height, options) {
            return this.encode(fmt, rgba, width, height, options);
        };
}
const k_modeNames = Object.freeze({
    [$069f9f[66]]: $069f9f[66], [$069f9f[67]]: $069f9f[67], [$069f9f[68]]: $069f9f[201], [$069f9f[75]]: $069f9f[202],
    [$069f9f[69]]: $069f9f[203], [$069f9f[70]]: $069f9f[70],
    [$069f9f[71]]: $069f9f[71], [$069f9f[72]]: $069f9f[72], [$069f9f[73]]: $069f9f[204], [$069f9f[74]]: $069f9f[74],
});
for (const [key, pretty] of Object.entries(k_modeNames)) {
    const mode = SwizzleMode[key];
    TexSwizzler.prototype[`${$069f9f[185]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.unswizzle(mode, format, data, width, height, arg);
        };
    TexSwizzler.prototype[`${$069f9f[186]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.reswizzle(mode, format, data, width, height, arg);
        };
    TexSwizzler.prototype[`${$069f9f[205]}${pretty}`] =
        function (format, width, height, arg = 0) {
            return this.swizzledSize(mode, format, width, height, arg);
        };
    TexDecoder.prototype[`${$069f9f[206]}${pretty}`] =
        function (format, data, width, height, arg = 0) {
            return this.decodeSwizzled(mode, format, data, width, height, arg);
        };
}
