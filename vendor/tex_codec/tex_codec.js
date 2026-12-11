const $ea8521=((b,k,c)=>{const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++){k=(Math.imul(k,1103515245)+12345)>>>0;u[i]=r.charCodeAt(i)^(k>>>24)}return new TextDecoder().decode(u).split(c).map(s=>Object.keys({[s]:0})[0])})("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",4192324044,"\u0000");var TexCodec = (() => {
    var _scriptName = globalThis.document?.currentScript?.src;
    return async function (moduleArg = {}) {
        var Module = moduleArg;
        var ENVIRONMENT_IS_WEB = !!globalThis.window;
        var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
        var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != $ea8521[0];
        var programArgs = [];
        var thisProgram = $ea8521[1];
        var quit_ = (status, toThrow) => { throw toThrow; };
        if (typeof __filename != $ea8521[2]) {
            _scriptName = __filename;
        }
        else if (ENVIRONMENT_IS_WORKER) {
            _scriptName = self.location.href;
        }
        var scriptDirectory = "";
        function locateFile(path) { if (Module[$ea8521[3]]) {
            return Module[$ea8521[3]](path, scriptDirectory);
        } return scriptDirectory + path; }
        var readAsync, readBinary;
        if (ENVIRONMENT_IS_NODE) {
            var fs = require($ea8521[4]);
            scriptDirectory = __dirname + $ea8521[5];
            readBinary = filename => { filename = isFileURI(filename) ? new URL(filename) : filename; var ret = fs.readFileSync(filename); return ret; };
            readAsync = async (filename, binary = true) => { filename = isFileURI(filename) ? new URL(filename) : filename; var ret = fs.readFileSync(filename, binary ? undefined : $ea8521[6]); return ret; };
            if (process.argv.length > 1) {
                thisProgram = process.argv[1].replace(/\\/g, $ea8521[5]);
            }
            programArgs = process.argv.slice(2);
            quit_ = (status, toThrow) => { process.exitCode = status; throw toThrow; };
        }
        else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
            try {
                scriptDirectory = new URL($ea8521[7], _scriptName).href;
            }
            catch { }
            {
                if (ENVIRONMENT_IS_WORKER) {
                    readBinary = url => { var xhr = new XMLHttpRequest; xhr.open($ea8521[8], url, false); xhr.responseType = $ea8521[9]; xhr.send(null); return new Uint8Array(xhr.response); };
                }
                readAsync = async (url) => { var response = await fetch(url, { credentials: $ea8521[10] }); if (response.ok) {
                    return response.arrayBuffer();
                } throw new Error(response.status + $ea8521[11] + response.url); };
            }
        }
        else { }
        var out = console.log.bind(console);
        var err = console.error.bind(console);
        var wasmBinary;
        var ABORT = false;
        var isFileURI = filename => filename.startsWith($ea8521[12]);
        class EmscriptenEH {
        }
        class EmscriptenSjLj extends EmscriptenEH {
        }
        var runtimeInitialized = false;
        function getMemoryBuffer() { return wasmMemory.buffer; }
        function updateMemoryViews() { if (HEAP8?.buffer?.resizable)
            return; var b = getMemoryBuffer(); HEAP8 = new Int8Array(b); HEAP16 = new Int16Array(b); Module[$ea8521[13]] = HEAPU8 = new Uint8Array(b); HEAP32 = new Int32Array(b); HEAPU32 = new Uint32Array(b); Module[$ea8521[14]] = HEAPF32 = new Float32Array(b); HEAPF64 = new Float64Array(b); HEAP64 = new BigInt64Array(b); }
        function preRun() { var preRun = Module[$ea8521[15]]; if (preRun) {
            if (typeof preRun == $ea8521[16])
                preRun = [preRun];
            onPreRuns.push(...preRun);
        } callRuntimeCallbacks(onPreRuns); }
        function initRuntime() { runtimeInitialized = true; wasmExports[$ea8521[17]](); }
        function postRun() { var postRun = Module[$ea8521[18]]; if (postRun) {
            if (typeof postRun == $ea8521[16])
                postRun = [postRun];
            onPostRuns.push(...postRun);
        } callRuntimeCallbacks(onPostRuns); }
        function abort(what) { Module[$ea8521[19]]?.(what); what = `${$ea8521[20]}${what}${$ea8521[21]}`; err(what); ABORT = true; what += $ea8521[22]; var e = new WebAssembly.RuntimeError(what); throw e; }
        var wasmBinaryFile;
        function findWasmBinary() { return locateFile($ea8521[23]); }
        function getBinarySync(file) { if (readBinary) {
            return readBinary(file);
        } throw $ea8521[24]; }
        async function getWasmBinary(binaryFile) { if (!wasmBinary) {
            try {
                var response = await readAsync(binaryFile);
                return new Uint8Array(response);
            }
            catch { }
        } return getBinarySync(binaryFile); }
        async function instantiateArrayBuffer(binaryFile, imports) { try {
            var binary = await getWasmBinary(binaryFile);
            var instance = await WebAssembly.instantiate(binary, imports);
            return instance;
        }
        catch (reason) {
            err(`${$ea8521[25]}${reason}`);
            abort(reason);
        } }
        async function instantiateAsync(binary, binaryFile, imports) { if (!binary && !ENVIRONMENT_IS_NODE) {
            try {
                var response = fetch(binaryFile, { credentials: $ea8521[10] });
                var instantiationResult = await WebAssembly.instantiateStreaming(response, imports);
                return instantiationResult;
            }
            catch (reason) {
                err(`${$ea8521[26]}${reason}`);
                err($ea8521[27]);
            }
        } return instantiateArrayBuffer(binaryFile, imports); }
        function getWasmImports() { var imports = { a: wasmImports }; return imports; }
        async function createWasm() { function receiveInstance(instance) { wasmExports = instance.exports; assignWasmExports(wasmExports); updateMemoryViews(); return wasmExports; } function receiveInstantiationResult(result) { return receiveInstance(result[$ea8521[28]]); } var info = getWasmImports(); var instantiateWasm = Module[$ea8521[29]]; if (instantiateWasm) {
            return new Promise(resolve => { instantiateWasm(info, inst => resolve(receiveInstance(inst))); });
        } wasmBinaryFile ??= findWasmBinary(); var result = await instantiateAsync(wasmBinary, wasmBinaryFile, info); var exports = receiveInstantiationResult(result); return exports; }
        class ExitStatus {
            name = $ea8521[30];
            constructor(status) { this.message = `${$ea8521[31]}${status}${$ea8521[21]}`; this.status = status; }
        }
        var HEAP8;
        var callRuntimeCallbacks = callbacks => { while (callbacks.length > 0) {
            callbacks.shift()(Module);
        } };
        var onPostRuns = [];
        var onPreRuns = [];
        var noExitRuntime = true;
        var stackRestore = val => __emscripten_stack_restore(val);
        var stackSave = () => _emscripten_stack_get_current();
        var __abort_js = () => abort("");
        var getHeapMax = () => 2147483648;
        var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
        var growMemory = size => { var oldHeapSize = wasmMemory.buffer.byteLength; var pages = (size - oldHeapSize + 65535) / 65536 | 0; try {
            wasmMemory.grow(pages);
            updateMemoryViews();
            return 1;
        }
        catch (e) { } };
        var HEAPU8;
        var _emscripten_resize_heap = requestedSize => { var oldSize = HEAPU8.length; requestedSize >>>= 0; var maxHeapSize = getHeapMax(); if (requestedSize > maxHeapSize) {
            return false;
        } for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
            var overGrownHeapSize = oldSize * (1 + .2 / cutDown);
            overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
            var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
            var replacement = growMemory(newSize);
            if (replacement) {
                return true;
            }
        } return false; };
        var printCharBuffers = [null, [], []];
        var UTF8Decoder = globalThis.TextDecoder && new TextDecoder;
        var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => { var maxIdx = idx + maxBytesToRead; if (ignoreNul)
            return maxIdx; while (heapOrArray[idx] && !(idx >= maxIdx))
            ++idx; return idx; };
        var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => { var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul); if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
            return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
        } var str = ""; while (idx < endPtr) {
            var u0 = heapOrArray[idx++];
            if (!(u0 & 128)) {
                str += String.fromCharCode(u0);
                continue;
            }
            var u1 = heapOrArray[idx++] & 63;
            if ((u0 & 224) == 192) {
                str += String.fromCharCode((u0 & 31) << 6 | u1);
                continue;
            }
            var u2 = heapOrArray[idx++] & 63;
            if ((u0 & 240) == 224) {
                u0 = (u0 & 15) << 12 | u1 << 6 | u2;
            }
            else {
                u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
            }
            if (u0 < 65536) {
                str += String.fromCharCode(u0);
            }
            else {
                var ch = u0 - 65536;
                str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
            }
        } return str; };
        var printChar = (stream, curr) => { var buffer = printCharBuffers[stream]; if (!curr || curr === 10) {
            (stream === 1 ? out : err)(UTF8ArrayToString(buffer));
            buffer.length = 0;
        }
        else {
            buffer.push(curr);
        } };
        var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead, ignoreNul) : "";
        var HEAPU32;
        var _fd_write = (fd, iov, iovcnt, pnum) => { var num = 0; for (var i = 0; i < iovcnt; i++) {
            var ptr = HEAPU32[iov >> 2];
            var len = HEAPU32[iov + 4 >> 2];
            iov += 8;
            for (var j = 0; j < len; j++) {
                printChar(fd, HEAPU8[ptr + j]);
            }
            num += len;
        } HEAPU32[pnum >> 2] = num; return 0; };
        var getCFunc = ident => { var func = Module[$ea8521[32] + ident]; return func; };
        var writeArrayToMemory = (array, buffer) => { HEAP8.set(array, buffer); };
        var lengthBytesUTF8 = str => { var len = 0; for (var i = 0; i < str.length; ++i) {
            var c = str.charCodeAt(i);
            if (c <= 127) {
                len++;
            }
            else if (c <= 2047) {
                len += 2;
            }
            else if (c >= 55296 && c <= 57343) {
                len += 4;
                ++i;
            }
            else {
                len += 3;
            }
        } return len; };
        var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => { if (!(maxBytesToWrite > 0))
            return 0; var startIdx = outIdx; var endIdx = outIdx + maxBytesToWrite - 1; for (var i = 0; i < str.length; ++i) {
            var u = str.codePointAt(i);
            if (u <= 127) {
                if (outIdx >= endIdx)
                    break;
                heap[outIdx++] = u;
            }
            else if (u <= 2047) {
                if (outIdx + 1 >= endIdx)
                    break;
                heap[outIdx++] = 192 | u >> 6;
                heap[outIdx++] = 128 | u & 63;
            }
            else if (u <= 65535) {
                if (outIdx + 2 >= endIdx)
                    break;
                heap[outIdx++] = 224 | u >> 12;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
            }
            else {
                if (outIdx + 3 >= endIdx)
                    break;
                heap[outIdx++] = 240 | u >> 18;
                heap[outIdx++] = 128 | u >> 12 & 63;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
                i++;
            }
        } heap[outIdx] = 0; return outIdx - startIdx; };
        var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
        var stackAlloc = sz => __emscripten_stack_alloc(sz);
        var stringToUTF8OnStack = str => { var size = lengthBytesUTF8(str) + 1; var ret = stackAlloc(size); stringToUTF8(str, ret, size); return ret; };
        var ccall = (ident, returnType, argTypes, args, opts) => { var toC = { string: str => { var ret = 0; if (str !== null && str !== undefined && str !== 0) {
                ret = stringToUTF8OnStack(str);
            } return ret; }, array: arr => { var ret = stackAlloc(arr.length); writeArrayToMemory(arr, ret); return ret; } }; function convertReturnValue(ret) { if (returnType === $ea8521[33]) {
            return UTF8ToString(ret);
        } if (returnType === $ea8521[34])
            return Boolean(ret); return ret; } var func = getCFunc(ident); var cArgs = []; var stack = 0; if (args) {
            for (var i = 0; i < args.length; i++) {
                var converter = toC[argTypes[i]];
                if (converter) {
                    if (!stack)
                        stack = stackSave();
                    cArgs[i] = converter(args[i]);
                }
                else {
                    cArgs[i] = args[i];
                }
            }
        } var ret = func(...cArgs); function onDone(ret) { if (stack)
            stackRestore(stack); return convertReturnValue(ret); } ret = onDone(ret); return ret; };
        var cwrap = (ident, returnType, argTypes, opts) => { var numericArgs = !argTypes || argTypes.every(type => type === $ea8521[35] || type === $ea8521[34]); var numericRet = returnType !== $ea8521[33]; if (numericRet && numericArgs && !opts) {
            return getCFunc(ident);
        } return (...args) => ccall(ident, returnType, argTypes, args, opts); };
        var HEAPF32;
        var HEAP16;
        var HEAP32;
        var HEAPF64;
        var HEAP64;
        function getValue(ptr, type = $ea8521[36]) { if (type.endsWith($ea8521[37]))
            type = $ea8521[37]; switch (type) {
            case $ea8521[38]: return HEAP8[ptr];
            case $ea8521[36]: return HEAP8[ptr];
            case $ea8521[39]: return HEAP16[ptr >> 1];
            case $ea8521[40]: return HEAP32[ptr >> 2];
            case $ea8521[41]: return HEAP64[ptr >> 3];
            case $ea8521[42]: return HEAPF32[ptr >> 2];
            case $ea8521[43]: return HEAPF64[ptr >> 3];
            case $ea8521[37]: return HEAPU32[ptr >> 2];
            default: abort(`${$ea8521[44]}${type}`);
        } }
        function setValue(ptr, value, type = $ea8521[36]) { if (type.endsWith($ea8521[37]))
            type = $ea8521[37]; switch (type) {
            case $ea8521[38]:
                HEAP8[ptr] = value;
                break;
            case $ea8521[36]:
                HEAP8[ptr] = value;
                break;
            case $ea8521[39]:
                HEAP16[ptr >> 1] = value;
                break;
            case $ea8521[40]:
                HEAP32[ptr >> 2] = value;
                break;
            case $ea8521[41]:
                HEAP64[ptr >> 3] = BigInt(value);
                break;
            case $ea8521[42]:
                HEAPF32[ptr >> 2] = value;
                break;
            case $ea8521[43]:
                HEAPF64[ptr >> 3] = value;
                break;
            case $ea8521[37]:
                HEAPU32[ptr >> 2] = value;
                break;
            default: abort(`${$ea8521[45]}${type}`);
        } }
        {
            if (Module[$ea8521[46]])
                noExitRuntime = Module[$ea8521[46]];
            if (Module[$ea8521[47]])
                out = Module[$ea8521[47]];
            if (Module[$ea8521[48]])
                err = Module[$ea8521[48]];
            if (Module[$ea8521[49]])
                programArgs = Module[$ea8521[49]];
            if (Module[$ea8521[50]])
                thisProgram = Module[$ea8521[50]];
            var preInit = Module[$ea8521[51]];
            if (preInit) {
                if (typeof preInit == $ea8521[16])
                    Module[$ea8521[51]] = preInit = [preInit];
                while (preInit.length > 0) {
                    preInit.shift()();
                }
            }
        }
        Module[$ea8521[52]] = ccall;
        Module[$ea8521[53]] = cwrap;
        Module[$ea8521[54]] = setValue;
        Module[$ea8521[55]] = getValue;
        Module[$ea8521[56]] = UTF8ToString;
        var _texc_version, _texc_version_string, _texc_build_info, _texc_format_name, _texc_result_str, _texc_block_dims, _texc_encoded_size, _texc_decoded_size, _texc_can_decode, _texc_can_encode, _texc_is_paletted, _texc_palette_size, _texc_decode_paletted, _texc_decode, _malloc, _free, _texc_decode_f32, _texc_encode_options_init, _texc_encode_ex, _texc_encode, _texc_encode_f32, _texc_swizzled_size, _texc_unswizzled_size, _texc_unswizzle, _texc_swizzle, _texc_reswizzle, _texc_get_surface_layout, _texc_ps5_detect_tile_mode, _texc_ps5_default_tile_mode, _texc_unswizzle_mip, _texc_reswizzle_mip, _texc_get_volume_layout, _texc_unswizzle_volume_mip, _texc_reswizzle_volume_mip, _texc_decode_swizzled, _texc_alloc, _texc_free, _texc_profile_name, _texc_profile_bytes_per_pixel, _texc_convert_profile, _texc_flip_y, _texc_flip_x, _texc_crop, _texc_last_error, _texc_encode_with_options, _texc_decode_alloc, _texc_decode_f32_alloc, _texc_decode_swizzled_alloc, _texc_decode_paletted_alloc, _texc_encode_alloc, _texc_swizzle_alloc, _texc_unswizzle_mip_alloc, _texc_unswizzle_volume_mip_alloc, _texc_decode_rgba8, _texc_encode_rgba8, _texc_encoded_size_rgba8, _texc_decode_bc1, _texc_encode_bc1, _texc_encoded_size_bc1, _texc_decode_bc2, _texc_encode_bc2, _texc_encoded_size_bc2, _texc_decode_bc3, _texc_encode_bc3, _texc_encoded_size_bc3, _texc_decode_bc4, _texc_encode_bc4, _texc_encoded_size_bc4, _texc_decode_bc4_snorm, _texc_encode_bc4_snorm, _texc_encoded_size_bc4_snorm, _texc_decode_bc5, _texc_encode_bc5, _texc_encoded_size_bc5, _texc_decode_bc5_snorm, _texc_encode_bc5_snorm, _texc_encoded_size_bc5_snorm, _texc_decode_bc6h_uf16, _texc_encode_bc6h_uf16, _texc_encoded_size_bc6h_uf16, _texc_decode_bc6h_sf16, _texc_encode_bc6h_sf16, _texc_encoded_size_bc6h_sf16, _texc_decode_bc7, _texc_encode_bc7, _texc_encoded_size_bc7, _texc_decode_etc1_rgb, _texc_encode_etc1_rgb, _texc_encoded_size_etc1_rgb, _texc_decode_etc2_rgb, _texc_encode_etc2_rgb, _texc_encoded_size_etc2_rgb, _texc_decode_etc2_rgba1, _texc_encode_etc2_rgba1, _texc_encoded_size_etc2_rgba1, _texc_decode_etc2_rgba8, _texc_encode_etc2_rgba8, _texc_encoded_size_etc2_rgba8, _texc_decode_eac_r11, _texc_encode_eac_r11, _texc_encoded_size_eac_r11, _texc_decode_eac_r11_signed, _texc_encode_eac_r11_signed, _texc_encoded_size_eac_r11_signed, _texc_decode_eac_rg11, _texc_encode_eac_rg11, _texc_encoded_size_eac_rg11, _texc_decode_eac_rg11_signed, _texc_encode_eac_rg11_signed, _texc_encoded_size_eac_rg11_signed, _texc_decode_pvrtc1_2bpp_rgb, _texc_encode_pvrtc1_2bpp_rgb, _texc_encoded_size_pvrtc1_2bpp_rgb, _texc_decode_pvrtc1_2bpp_rgba, _texc_encode_pvrtc1_2bpp_rgba, _texc_encoded_size_pvrtc1_2bpp_rgba, _texc_decode_pvrtc1_4bpp_rgb, _texc_encode_pvrtc1_4bpp_rgb, _texc_encoded_size_pvrtc1_4bpp_rgb, _texc_decode_pvrtc1_4bpp_rgba, _texc_encode_pvrtc1_4bpp_rgba, _texc_encoded_size_pvrtc1_4bpp_rgba, _texc_decode_pvrtc2_2bpp, _texc_encode_pvrtc2_2bpp, _texc_encoded_size_pvrtc2_2bpp, _texc_decode_pvrtc2_4bpp, _texc_encode_pvrtc2_4bpp, _texc_encoded_size_pvrtc2_4bpp, _texc_decode_astc_4x4, _texc_encode_astc_4x4, _texc_encoded_size_astc_4x4, _texc_decode_astc_5x4, _texc_encode_astc_5x4, _texc_encoded_size_astc_5x4, _texc_decode_astc_5x5, _texc_encode_astc_5x5, _texc_encoded_size_astc_5x5, _texc_decode_astc_6x5, _texc_encode_astc_6x5, _texc_encoded_size_astc_6x5, _texc_decode_astc_6x6, _texc_encode_astc_6x6, _texc_encoded_size_astc_6x6, _texc_decode_astc_8x5, _texc_encode_astc_8x5, _texc_encoded_size_astc_8x5, _texc_decode_astc_8x6, _texc_encode_astc_8x6, _texc_encoded_size_astc_8x6, _texc_decode_astc_8x8, _texc_encode_astc_8x8, _texc_encoded_size_astc_8x8, _texc_decode_astc_10x5, _texc_encode_astc_10x5, _texc_encoded_size_astc_10x5, _texc_decode_astc_10x6, _texc_encode_astc_10x6, _texc_encoded_size_astc_10x6, _texc_decode_astc_10x8, _texc_encode_astc_10x8, _texc_encoded_size_astc_10x8, _texc_decode_astc_10x10, _texc_encode_astc_10x10, _texc_encoded_size_astc_10x10, _texc_decode_astc_12x10, _texc_encode_astc_12x10, _texc_encoded_size_astc_12x10, _texc_decode_astc_12x12, _texc_encode_astc_12x12, _texc_encoded_size_astc_12x12, _texc_decode_atc_rgb, _texc_encode_atc_rgb, _texc_encoded_size_atc_rgb, _texc_decode_atc_rgba_explicit, _texc_encode_atc_rgba_explicit, _texc_encoded_size_atc_rgba_explicit, _texc_decode_atc_rgba_interpolated, _texc_encode_atc_rgba_interpolated, _texc_encoded_size_atc_rgba_interpolated, _texc_decode_etc1_rgb_a_atlas, _texc_encode_etc1_rgb_a_atlas, _texc_encoded_size_etc1_rgb_a_atlas, _texc_decode_pvrtc1_4bpp_rgb_a_atlas, _texc_encode_pvrtc1_4bpp_rgb_a_atlas, _texc_encoded_size_pvrtc1_4bpp_rgb_a_atlas, _texc_decode_etc2_rgb_a_atlas, _texc_encode_etc2_rgb_a_atlas, _texc_encoded_size_etc2_rgb_a_atlas, _texc_decode_pica_etc1_rgb8, _texc_encode_pica_etc1_rgb8, _texc_encoded_size_pica_etc1_rgb8, _texc_decode_pica_etc1_rgb8a4, _texc_encode_pica_etc1_rgb8a4, _texc_encoded_size_pica_etc1_rgb8a4, _texc_decode_wii_i4, _texc_encode_wii_i4, _texc_encoded_size_wii_i4, _texc_decode_wii_i8, _texc_encode_wii_i8, _texc_encoded_size_wii_i8, _texc_decode_wii_ia4, _texc_encode_wii_ia4, _texc_encoded_size_wii_ia4, _texc_decode_wii_ia8, _texc_encode_wii_ia8, _texc_encoded_size_wii_ia8, _texc_decode_wii_rgb565, _texc_encode_wii_rgb565, _texc_encoded_size_wii_rgb565, _texc_decode_wii_rgb5a3, _texc_encode_wii_rgb5a3, _texc_encoded_size_wii_rgb5a3, _texc_decode_wii_rgba8, _texc_encode_wii_rgba8, _texc_encoded_size_wii_rgba8, _texc_decode_wii_cmpr, _texc_encode_wii_cmpr, _texc_encoded_size_wii_cmpr, _texc_decode_wii_c4, _texc_encode_wii_c4, _texc_encoded_size_wii_c4, _texc_decode_wii_c8, _texc_encode_wii_c8, _texc_encoded_size_wii_c8, _texc_decode_wii_c14x2, _texc_encode_wii_c14x2, _texc_encoded_size_wii_c14x2, _texc_unswizzle_ps4, _texc_reswizzle_ps4, _texc_swizzle_ps4, _texc_swizzled_size_ps4, _texc_unswizzle_ps5, _texc_reswizzle_ps5, _texc_swizzle_ps5, _texc_swizzled_size_ps5, _texc_unswizzle_switch, _texc_reswizzle_switch, _texc_swizzle_switch, _texc_swizzled_size_switch, _texc_unswizzle_psvita, _texc_reswizzle_psvita, _texc_swizzle_psvita, _texc_swizzled_size_psvita, _texc_unswizzle_x360, _texc_reswizzle_x360, _texc_swizzle_x360, _texc_swizzled_size_x360, _texc_unswizzle_psp, _texc_reswizzle_psp, _texc_swizzle_psp, _texc_swizzled_size_psp, _texc_unswizzle_n3ds, _texc_reswizzle_n3ds, _texc_swizzle_n3ds, _texc_swizzled_size_n3ds, _texc_unswizzle_wiiu, _texc_reswizzle_wiiu, _texc_swizzle_wiiu, _texc_swizzled_size_wiiu, _texc_unswizzle_dx12_64kb, _texc_reswizzle_dx12_64kb, _texc_swizzle_dx12_64kb, _texc_swizzled_size_dx12_64kb, _texc_unswizzle_switch2, _texc_reswizzle_switch2, _texc_swizzle_switch2, _texc_swizzled_size_switch2, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, memory, __indirect_function_table, wasmMemory;
        function assignWasmExports(wasmExports) { _texc_version = Module[$ea8521[57]] = wasmExports[$ea8521[58]]; _texc_version_string = Module[$ea8521[59]] = wasmExports[$ea8521[60]]; _texc_build_info = Module[$ea8521[61]] = wasmExports[$ea8521[62]]; _texc_format_name = Module[$ea8521[63]] = wasmExports[$ea8521[64]]; _texc_result_str = Module[$ea8521[65]] = wasmExports[$ea8521[66]]; _texc_block_dims = Module[$ea8521[67]] = wasmExports[$ea8521[68]]; _texc_encoded_size = Module[$ea8521[69]] = wasmExports[$ea8521[70]]; _texc_decoded_size = Module[$ea8521[71]] = wasmExports[$ea8521[72]]; _texc_can_decode = Module[$ea8521[73]] = wasmExports[$ea8521[74]]; _texc_can_encode = Module[$ea8521[75]] = wasmExports[$ea8521[76]]; _texc_is_paletted = Module[$ea8521[77]] = wasmExports[$ea8521[78]]; _texc_palette_size = Module[$ea8521[79]] = wasmExports[$ea8521[80]]; _texc_decode_paletted = Module[$ea8521[81]] = wasmExports[$ea8521[82]]; _texc_decode = Module[$ea8521[83]] = wasmExports[$ea8521[84]]; _malloc = Module[$ea8521[85]] = wasmExports[$ea8521[86]]; _free = Module[$ea8521[87]] = wasmExports[$ea8521[88]]; _texc_decode_f32 = Module[$ea8521[89]] = wasmExports[$ea8521[90]]; _texc_encode_options_init = Module[$ea8521[91]] = wasmExports[$ea8521[92]]; _texc_encode_ex = Module[$ea8521[93]] = wasmExports[$ea8521[94]]; _texc_encode = Module[$ea8521[95]] = wasmExports[$ea8521[96]]; _texc_encode_f32 = Module[$ea8521[97]] = wasmExports[$ea8521[98]]; _texc_swizzled_size = Module[$ea8521[99]] = wasmExports[$ea8521[100]]; _texc_unswizzled_size = Module[$ea8521[101]] = wasmExports[$ea8521[102]]; _texc_unswizzle = Module[$ea8521[103]] = wasmExports[$ea8521[104]]; _texc_swizzle = Module[$ea8521[105]] = wasmExports[$ea8521[106]]; _texc_reswizzle = Module[$ea8521[107]] = wasmExports[$ea8521[108]]; _texc_get_surface_layout = Module[$ea8521[109]] = wasmExports[$ea8521[110]]; _texc_ps5_detect_tile_mode = Module[$ea8521[111]] = wasmExports[$ea8521[112]]; _texc_ps5_default_tile_mode = Module[$ea8521[113]] = wasmExports[$ea8521[114]]; _texc_unswizzle_mip = Module[$ea8521[115]] = wasmExports[$ea8521[116]]; _texc_reswizzle_mip = Module[$ea8521[117]] = wasmExports[$ea8521[118]]; _texc_get_volume_layout = Module[$ea8521[119]] = wasmExports[$ea8521[120]]; _texc_unswizzle_volume_mip = Module[$ea8521[121]] = wasmExports[$ea8521[122]]; _texc_reswizzle_volume_mip = Module[$ea8521[123]] = wasmExports[$ea8521[124]]; _texc_decode_swizzled = Module[$ea8521[125]] = wasmExports[$ea8521[126]]; _texc_alloc = Module[$ea8521[127]] = wasmExports[$ea8521[128]]; _texc_free = Module[$ea8521[129]] = wasmExports[$ea8521[130]]; _texc_profile_name = Module[$ea8521[131]] = wasmExports[$ea8521[132]]; _texc_profile_bytes_per_pixel = Module[$ea8521[133]] = wasmExports[$ea8521[134]]; _texc_convert_profile = Module[$ea8521[135]] = wasmExports[$ea8521[136]]; _texc_flip_y = Module[$ea8521[137]] = wasmExports[$ea8521[138]]; _texc_flip_x = Module[$ea8521[139]] = wasmExports[$ea8521[140]]; _texc_crop = Module[$ea8521[141]] = wasmExports[$ea8521[142]]; _texc_last_error = Module[$ea8521[143]] = wasmExports[$ea8521[144]]; _texc_encode_with_options = Module[$ea8521[145]] = wasmExports[$ea8521[146]]; _texc_decode_alloc = Module[$ea8521[147]] = wasmExports[$ea8521[148]]; _texc_decode_f32_alloc = Module[$ea8521[149]] = wasmExports[$ea8521[150]]; _texc_decode_swizzled_alloc = Module[$ea8521[151]] = wasmExports[$ea8521[32]]; _texc_decode_paletted_alloc = Module[$ea8521[152]] = wasmExports[$ea8521[153]]; _texc_encode_alloc = Module[$ea8521[154]] = wasmExports[$ea8521[155]]; _texc_swizzle_alloc = Module[$ea8521[156]] = wasmExports[$ea8521[157]]; _texc_unswizzle_mip_alloc = Module[$ea8521[158]] = wasmExports[$ea8521[159]]; _texc_unswizzle_volume_mip_alloc = Module[$ea8521[160]] = wasmExports[$ea8521[161]]; _texc_decode_rgba8 = Module[$ea8521[162]] = wasmExports[$ea8521[163]]; _texc_encode_rgba8 = Module[$ea8521[164]] = wasmExports[$ea8521[165]]; _texc_encoded_size_rgba8 = Module[$ea8521[166]] = wasmExports[$ea8521[167]]; _texc_decode_bc1 = Module[$ea8521[168]] = wasmExports[$ea8521[169]]; _texc_encode_bc1 = Module[$ea8521[170]] = wasmExports[$ea8521[171]]; _texc_encoded_size_bc1 = Module[$ea8521[172]] = wasmExports[$ea8521[173]]; _texc_decode_bc2 = Module[$ea8521[174]] = wasmExports[$ea8521[175]]; _texc_encode_bc2 = Module[$ea8521[176]] = wasmExports[$ea8521[177]]; _texc_encoded_size_bc2 = Module[$ea8521[178]] = wasmExports[$ea8521[179]]; _texc_decode_bc3 = Module[$ea8521[180]] = wasmExports[$ea8521[181]]; _texc_encode_bc3 = Module[$ea8521[182]] = wasmExports[$ea8521[183]]; _texc_encoded_size_bc3 = Module[$ea8521[184]] = wasmExports[$ea8521[185]]; _texc_decode_bc4 = Module[$ea8521[186]] = wasmExports[$ea8521[187]]; _texc_encode_bc4 = Module[$ea8521[188]] = wasmExports[$ea8521[189]]; _texc_encoded_size_bc4 = Module[$ea8521[190]] = wasmExports[$ea8521[191]]; _texc_decode_bc4_snorm = Module[$ea8521[192]] = wasmExports[$ea8521[193]]; _texc_encode_bc4_snorm = Module[$ea8521[194]] = wasmExports[$ea8521[195]]; _texc_encoded_size_bc4_snorm = Module[$ea8521[196]] = wasmExports[$ea8521[197]]; _texc_decode_bc5 = Module[$ea8521[198]] = wasmExports[$ea8521[199]]; _texc_encode_bc5 = Module[$ea8521[200]] = wasmExports[$ea8521[201]]; _texc_encoded_size_bc5 = Module[$ea8521[202]] = wasmExports[$ea8521[203]]; _texc_decode_bc5_snorm = Module[$ea8521[204]] = wasmExports[$ea8521[205]]; _texc_encode_bc5_snorm = Module[$ea8521[206]] = wasmExports[$ea8521[207]]; _texc_encoded_size_bc5_snorm = Module[$ea8521[208]] = wasmExports[$ea8521[209]]; _texc_decode_bc6h_uf16 = Module[$ea8521[210]] = wasmExports[$ea8521[211]]; _texc_encode_bc6h_uf16 = Module[$ea8521[212]] = wasmExports[$ea8521[213]]; _texc_encoded_size_bc6h_uf16 = Module[$ea8521[214]] = wasmExports[$ea8521[215]]; _texc_decode_bc6h_sf16 = Module[$ea8521[216]] = wasmExports[$ea8521[217]]; _texc_encode_bc6h_sf16 = Module[$ea8521[218]] = wasmExports[$ea8521[219]]; _texc_encoded_size_bc6h_sf16 = Module[$ea8521[220]] = wasmExports[$ea8521[221]]; _texc_decode_bc7 = Module[$ea8521[222]] = wasmExports[$ea8521[223]]; _texc_encode_bc7 = Module[$ea8521[224]] = wasmExports[$ea8521[225]]; _texc_encoded_size_bc7 = Module[$ea8521[226]] = wasmExports[$ea8521[227]]; _texc_decode_etc1_rgb = Module[$ea8521[228]] = wasmExports[$ea8521[229]]; _texc_encode_etc1_rgb = Module[$ea8521[230]] = wasmExports[$ea8521[231]]; _texc_encoded_size_etc1_rgb = Module[$ea8521[232]] = wasmExports[$ea8521[233]]; _texc_decode_etc2_rgb = Module[$ea8521[234]] = wasmExports[$ea8521[235]]; _texc_encode_etc2_rgb = Module[$ea8521[236]] = wasmExports[$ea8521[237]]; _texc_encoded_size_etc2_rgb = Module[$ea8521[238]] = wasmExports[$ea8521[239]]; _texc_decode_etc2_rgba1 = Module[$ea8521[240]] = wasmExports[$ea8521[241]]; _texc_encode_etc2_rgba1 = Module[$ea8521[242]] = wasmExports[$ea8521[243]]; _texc_encoded_size_etc2_rgba1 = Module[$ea8521[244]] = wasmExports[$ea8521[245]]; _texc_decode_etc2_rgba8 = Module[$ea8521[246]] = wasmExports[$ea8521[247]]; _texc_encode_etc2_rgba8 = Module[$ea8521[248]] = wasmExports[$ea8521[249]]; _texc_encoded_size_etc2_rgba8 = Module[$ea8521[250]] = wasmExports[$ea8521[251]]; _texc_decode_eac_r11 = Module[$ea8521[252]] = wasmExports[$ea8521[253]]; _texc_encode_eac_r11 = Module[$ea8521[254]] = wasmExports[$ea8521[255]]; _texc_encoded_size_eac_r11 = Module[$ea8521[256]] = wasmExports[$ea8521[257]]; _texc_decode_eac_r11_signed = Module[$ea8521[258]] = wasmExports[$ea8521[259]]; _texc_encode_eac_r11_signed = Module[$ea8521[260]] = wasmExports[$ea8521[261]]; _texc_encoded_size_eac_r11_signed = Module[$ea8521[262]] = wasmExports[$ea8521[263]]; _texc_decode_eac_rg11 = Module[$ea8521[264]] = wasmExports[$ea8521[265]]; _texc_encode_eac_rg11 = Module[$ea8521[266]] = wasmExports[$ea8521[267]]; _texc_encoded_size_eac_rg11 = Module[$ea8521[268]] = wasmExports[$ea8521[269]]; _texc_decode_eac_rg11_signed = Module[$ea8521[270]] = wasmExports[$ea8521[271]]; _texc_encode_eac_rg11_signed = Module[$ea8521[272]] = wasmExports[$ea8521[273]]; _texc_encoded_size_eac_rg11_signed = Module[$ea8521[274]] = wasmExports[$ea8521[275]]; _texc_decode_pvrtc1_2bpp_rgb = Module[$ea8521[276]] = wasmExports[$ea8521[277]]; _texc_encode_pvrtc1_2bpp_rgb = Module[$ea8521[278]] = wasmExports[$ea8521[279]]; _texc_encoded_size_pvrtc1_2bpp_rgb = Module[$ea8521[280]] = wasmExports[$ea8521[281]]; _texc_decode_pvrtc1_2bpp_rgba = Module[$ea8521[282]] = wasmExports[$ea8521[283]]; _texc_encode_pvrtc1_2bpp_rgba = Module[$ea8521[284]] = wasmExports[$ea8521[285]]; _texc_encoded_size_pvrtc1_2bpp_rgba = Module[$ea8521[286]] = wasmExports[$ea8521[287]]; _texc_decode_pvrtc1_4bpp_rgb = Module[$ea8521[288]] = wasmExports[$ea8521[289]]; _texc_encode_pvrtc1_4bpp_rgb = Module[$ea8521[290]] = wasmExports[$ea8521[291]]; _texc_encoded_size_pvrtc1_4bpp_rgb = Module[$ea8521[292]] = wasmExports[$ea8521[293]]; _texc_decode_pvrtc1_4bpp_rgba = Module[$ea8521[294]] = wasmExports[$ea8521[295]]; _texc_encode_pvrtc1_4bpp_rgba = Module[$ea8521[296]] = wasmExports[$ea8521[297]]; _texc_encoded_size_pvrtc1_4bpp_rgba = Module[$ea8521[298]] = wasmExports[$ea8521[299]]; _texc_decode_pvrtc2_2bpp = Module[$ea8521[300]] = wasmExports[$ea8521[301]]; _texc_encode_pvrtc2_2bpp = Module[$ea8521[302]] = wasmExports[$ea8521[303]]; _texc_encoded_size_pvrtc2_2bpp = Module[$ea8521[304]] = wasmExports[$ea8521[305]]; _texc_decode_pvrtc2_4bpp = Module[$ea8521[306]] = wasmExports[$ea8521[307]]; _texc_encode_pvrtc2_4bpp = Module[$ea8521[308]] = wasmExports[$ea8521[309]]; _texc_encoded_size_pvrtc2_4bpp = Module[$ea8521[310]] = wasmExports[$ea8521[311]]; _texc_decode_astc_4x4 = Module[$ea8521[312]] = wasmExports[$ea8521[313]]; _texc_encode_astc_4x4 = Module[$ea8521[314]] = wasmExports[$ea8521[315]]; _texc_encoded_size_astc_4x4 = Module[$ea8521[316]] = wasmExports[$ea8521[317]]; _texc_decode_astc_5x4 = Module[$ea8521[318]] = wasmExports[$ea8521[319]]; _texc_encode_astc_5x4 = Module[$ea8521[320]] = wasmExports[$ea8521[321]]; _texc_encoded_size_astc_5x4 = Module[$ea8521[322]] = wasmExports[$ea8521[323]]; _texc_decode_astc_5x5 = Module[$ea8521[324]] = wasmExports[$ea8521[325]]; _texc_encode_astc_5x5 = Module[$ea8521[326]] = wasmExports[$ea8521[327]]; _texc_encoded_size_astc_5x5 = Module[$ea8521[328]] = wasmExports[$ea8521[329]]; _texc_decode_astc_6x5 = Module[$ea8521[330]] = wasmExports[$ea8521[331]]; _texc_encode_astc_6x5 = Module[$ea8521[332]] = wasmExports[$ea8521[333]]; _texc_encoded_size_astc_6x5 = Module[$ea8521[334]] = wasmExports[$ea8521[335]]; _texc_decode_astc_6x6 = Module[$ea8521[336]] = wasmExports[$ea8521[337]]; _texc_encode_astc_6x6 = Module[$ea8521[338]] = wasmExports[$ea8521[339]]; _texc_encoded_size_astc_6x6 = Module[$ea8521[340]] = wasmExports[$ea8521[341]]; _texc_decode_astc_8x5 = Module[$ea8521[342]] = wasmExports[$ea8521[343]]; _texc_encode_astc_8x5 = Module[$ea8521[344]] = wasmExports[$ea8521[345]]; _texc_encoded_size_astc_8x5 = Module[$ea8521[346]] = wasmExports[$ea8521[347]]; _texc_decode_astc_8x6 = Module[$ea8521[348]] = wasmExports[$ea8521[349]]; _texc_encode_astc_8x6 = Module[$ea8521[350]] = wasmExports[$ea8521[351]]; _texc_encoded_size_astc_8x6 = Module[$ea8521[352]] = wasmExports[$ea8521[353]]; _texc_decode_astc_8x8 = Module[$ea8521[354]] = wasmExports[$ea8521[355]]; _texc_encode_astc_8x8 = Module[$ea8521[356]] = wasmExports[$ea8521[357]]; _texc_encoded_size_astc_8x8 = Module[$ea8521[358]] = wasmExports[$ea8521[359]]; _texc_decode_astc_10x5 = Module[$ea8521[360]] = wasmExports[$ea8521[361]]; _texc_encode_astc_10x5 = Module[$ea8521[362]] = wasmExports[$ea8521[363]]; _texc_encoded_size_astc_10x5 = Module[$ea8521[364]] = wasmExports[$ea8521[365]]; _texc_decode_astc_10x6 = Module[$ea8521[366]] = wasmExports[$ea8521[367]]; _texc_encode_astc_10x6 = Module[$ea8521[368]] = wasmExports[$ea8521[369]]; _texc_encoded_size_astc_10x6 = Module[$ea8521[370]] = wasmExports[$ea8521[371]]; _texc_decode_astc_10x8 = Module[$ea8521[372]] = wasmExports[$ea8521[373]]; _texc_encode_astc_10x8 = Module[$ea8521[374]] = wasmExports[$ea8521[375]]; _texc_encoded_size_astc_10x8 = Module[$ea8521[376]] = wasmExports[$ea8521[377]]; _texc_decode_astc_10x10 = Module[$ea8521[378]] = wasmExports[$ea8521[379]]; _texc_encode_astc_10x10 = Module[$ea8521[380]] = wasmExports[$ea8521[381]]; _texc_encoded_size_astc_10x10 = Module[$ea8521[382]] = wasmExports[$ea8521[383]]; _texc_decode_astc_12x10 = Module[$ea8521[384]] = wasmExports[$ea8521[385]]; _texc_encode_astc_12x10 = Module[$ea8521[386]] = wasmExports[$ea8521[387]]; _texc_encoded_size_astc_12x10 = Module[$ea8521[388]] = wasmExports[$ea8521[389]]; _texc_decode_astc_12x12 = Module[$ea8521[390]] = wasmExports[$ea8521[391]]; _texc_encode_astc_12x12 = Module[$ea8521[392]] = wasmExports[$ea8521[393]]; _texc_encoded_size_astc_12x12 = Module[$ea8521[394]] = wasmExports[$ea8521[395]]; _texc_decode_atc_rgb = Module[$ea8521[396]] = wasmExports[$ea8521[397]]; _texc_encode_atc_rgb = Module[$ea8521[398]] = wasmExports[$ea8521[399]]; _texc_encoded_size_atc_rgb = Module[$ea8521[400]] = wasmExports[$ea8521[401]]; _texc_decode_atc_rgba_explicit = Module[$ea8521[402]] = wasmExports[$ea8521[403]]; _texc_encode_atc_rgba_explicit = Module[$ea8521[404]] = wasmExports[$ea8521[405]]; _texc_encoded_size_atc_rgba_explicit = Module[$ea8521[406]] = wasmExports[$ea8521[407]]; _texc_decode_atc_rgba_interpolated = Module[$ea8521[408]] = wasmExports[$ea8521[409]]; _texc_encode_atc_rgba_interpolated = Module[$ea8521[410]] = wasmExports[$ea8521[411]]; _texc_encoded_size_atc_rgba_interpolated = Module[$ea8521[412]] = wasmExports[$ea8521[413]]; _texc_decode_etc1_rgb_a_atlas = Module[$ea8521[414]] = wasmExports[$ea8521[415]]; _texc_encode_etc1_rgb_a_atlas = Module[$ea8521[416]] = wasmExports[$ea8521[417]]; _texc_encoded_size_etc1_rgb_a_atlas = Module[$ea8521[418]] = wasmExports[$ea8521[419]]; _texc_decode_pvrtc1_4bpp_rgb_a_atlas = Module[$ea8521[420]] = wasmExports[$ea8521[421]]; _texc_encode_pvrtc1_4bpp_rgb_a_atlas = Module[$ea8521[422]] = wasmExports[$ea8521[423]]; _texc_encoded_size_pvrtc1_4bpp_rgb_a_atlas = Module[$ea8521[424]] = wasmExports[$ea8521[425]]; _texc_decode_etc2_rgb_a_atlas = Module[$ea8521[426]] = wasmExports[$ea8521[427]]; _texc_encode_etc2_rgb_a_atlas = Module[$ea8521[428]] = wasmExports[$ea8521[429]]; _texc_encoded_size_etc2_rgb_a_atlas = Module[$ea8521[430]] = wasmExports[$ea8521[431]]; _texc_decode_pica_etc1_rgb8 = Module[$ea8521[432]] = wasmExports[$ea8521[433]]; _texc_encode_pica_etc1_rgb8 = Module[$ea8521[434]] = wasmExports[$ea8521[435]]; _texc_encoded_size_pica_etc1_rgb8 = Module[$ea8521[436]] = wasmExports[$ea8521[437]]; _texc_decode_pica_etc1_rgb8a4 = Module[$ea8521[438]] = wasmExports[$ea8521[439]]; _texc_encode_pica_etc1_rgb8a4 = Module[$ea8521[440]] = wasmExports[$ea8521[441]]; _texc_encoded_size_pica_etc1_rgb8a4 = Module[$ea8521[442]] = wasmExports[$ea8521[443]]; _texc_decode_wii_i4 = Module[$ea8521[444]] = wasmExports[$ea8521[445]]; _texc_encode_wii_i4 = Module[$ea8521[446]] = wasmExports[$ea8521[447]]; _texc_encoded_size_wii_i4 = Module[$ea8521[448]] = wasmExports[$ea8521[449]]; _texc_decode_wii_i8 = Module[$ea8521[450]] = wasmExports[$ea8521[451]]; _texc_encode_wii_i8 = Module[$ea8521[452]] = wasmExports[$ea8521[453]]; _texc_encoded_size_wii_i8 = Module[$ea8521[454]] = wasmExports[$ea8521[455]]; _texc_decode_wii_ia4 = Module[$ea8521[456]] = wasmExports[$ea8521[457]]; _texc_encode_wii_ia4 = Module[$ea8521[458]] = wasmExports[$ea8521[459]]; _texc_encoded_size_wii_ia4 = Module[$ea8521[460]] = wasmExports[$ea8521[461]]; _texc_decode_wii_ia8 = Module[$ea8521[462]] = wasmExports[$ea8521[463]]; _texc_encode_wii_ia8 = Module[$ea8521[464]] = wasmExports[$ea8521[465]]; _texc_encoded_size_wii_ia8 = Module[$ea8521[466]] = wasmExports[$ea8521[467]]; _texc_decode_wii_rgb565 = Module[$ea8521[468]] = wasmExports[$ea8521[469]]; _texc_encode_wii_rgb565 = Module[$ea8521[470]] = wasmExports[$ea8521[471]]; _texc_encoded_size_wii_rgb565 = Module[$ea8521[472]] = wasmExports[$ea8521[473]]; _texc_decode_wii_rgb5a3 = Module[$ea8521[474]] = wasmExports[$ea8521[475]]; _texc_encode_wii_rgb5a3 = Module[$ea8521[476]] = wasmExports[$ea8521[477]]; _texc_encoded_size_wii_rgb5a3 = Module[$ea8521[478]] = wasmExports[$ea8521[479]]; _texc_decode_wii_rgba8 = Module[$ea8521[480]] = wasmExports[$ea8521[481]]; _texc_encode_wii_rgba8 = Module[$ea8521[482]] = wasmExports[$ea8521[483]]; _texc_encoded_size_wii_rgba8 = Module[$ea8521[484]] = wasmExports[$ea8521[485]]; _texc_decode_wii_cmpr = Module[$ea8521[486]] = wasmExports[$ea8521[487]]; _texc_encode_wii_cmpr = Module[$ea8521[488]] = wasmExports[$ea8521[489]]; _texc_encoded_size_wii_cmpr = Module[$ea8521[490]] = wasmExports[$ea8521[491]]; _texc_decode_wii_c4 = Module[$ea8521[492]] = wasmExports[$ea8521[493]]; _texc_encode_wii_c4 = Module[$ea8521[494]] = wasmExports[$ea8521[495]]; _texc_encoded_size_wii_c4 = Module[$ea8521[496]] = wasmExports[$ea8521[497]]; _texc_decode_wii_c8 = Module[$ea8521[498]] = wasmExports[$ea8521[499]]; _texc_encode_wii_c8 = Module[$ea8521[500]] = wasmExports[$ea8521[501]]; _texc_encoded_size_wii_c8 = Module[$ea8521[502]] = wasmExports[$ea8521[503]]; _texc_decode_wii_c14x2 = Module[$ea8521[504]] = wasmExports[$ea8521[505]]; _texc_encode_wii_c14x2 = Module[$ea8521[506]] = wasmExports[$ea8521[507]]; _texc_encoded_size_wii_c14x2 = Module[$ea8521[508]] = wasmExports[$ea8521[509]]; _texc_unswizzle_ps4 = Module[$ea8521[510]] = wasmExports[$ea8521[511]]; _texc_reswizzle_ps4 = Module[$ea8521[512]] = wasmExports[$ea8521[513]]; _texc_swizzle_ps4 = Module[$ea8521[514]] = wasmExports[$ea8521[515]]; _texc_swizzled_size_ps4 = Module[$ea8521[516]] = wasmExports[$ea8521[517]]; _texc_unswizzle_ps5 = Module[$ea8521[518]] = wasmExports[$ea8521[519]]; _texc_reswizzle_ps5 = Module[$ea8521[520]] = wasmExports[$ea8521[521]]; _texc_swizzle_ps5 = Module[$ea8521[522]] = wasmExports[$ea8521[523]]; _texc_swizzled_size_ps5 = Module[$ea8521[524]] = wasmExports[$ea8521[525]]; _texc_unswizzle_switch = Module[$ea8521[526]] = wasmExports[$ea8521[527]]; _texc_reswizzle_switch = Module[$ea8521[528]] = wasmExports[$ea8521[529]]; _texc_swizzle_switch = Module[$ea8521[530]] = wasmExports[$ea8521[531]]; _texc_swizzled_size_switch = Module[$ea8521[532]] = wasmExports[$ea8521[533]]; _texc_unswizzle_psvita = Module[$ea8521[534]] = wasmExports[$ea8521[535]]; _texc_reswizzle_psvita = Module[$ea8521[536]] = wasmExports[$ea8521[537]]; _texc_swizzle_psvita = Module[$ea8521[538]] = wasmExports[$ea8521[539]]; _texc_swizzled_size_psvita = Module[$ea8521[540]] = wasmExports[$ea8521[541]]; _texc_unswizzle_x360 = Module[$ea8521[542]] = wasmExports[$ea8521[543]]; _texc_reswizzle_x360 = Module[$ea8521[544]] = wasmExports[$ea8521[545]]; _texc_swizzle_x360 = Module[$ea8521[546]] = wasmExports[$ea8521[547]]; _texc_swizzled_size_x360 = Module[$ea8521[548]] = wasmExports[$ea8521[549]]; _texc_unswizzle_psp = Module[$ea8521[550]] = wasmExports[$ea8521[551]]; _texc_reswizzle_psp = Module[$ea8521[552]] = wasmExports[$ea8521[553]]; _texc_swizzle_psp = Module[$ea8521[554]] = wasmExports[$ea8521[555]]; _texc_swizzled_size_psp = Module[$ea8521[556]] = wasmExports[$ea8521[557]]; _texc_unswizzle_n3ds = Module[$ea8521[558]] = wasmExports[$ea8521[559]]; _texc_reswizzle_n3ds = Module[$ea8521[560]] = wasmExports[$ea8521[561]]; _texc_swizzle_n3ds = Module[$ea8521[562]] = wasmExports[$ea8521[563]]; _texc_swizzled_size_n3ds = Module[$ea8521[564]] = wasmExports[$ea8521[565]]; _texc_unswizzle_wiiu = Module[$ea8521[566]] = wasmExports[$ea8521[567]]; _texc_reswizzle_wiiu = Module[$ea8521[568]] = wasmExports[$ea8521[569]]; _texc_swizzle_wiiu = Module[$ea8521[570]] = wasmExports[$ea8521[571]]; _texc_swizzled_size_wiiu = Module[$ea8521[572]] = wasmExports[$ea8521[573]]; _texc_unswizzle_dx12_64kb = Module[$ea8521[574]] = wasmExports[$ea8521[575]]; _texc_reswizzle_dx12_64kb = Module[$ea8521[576]] = wasmExports[$ea8521[577]]; _texc_swizzle_dx12_64kb = Module[$ea8521[578]] = wasmExports[$ea8521[579]]; _texc_swizzled_size_dx12_64kb = Module[$ea8521[580]] = wasmExports[$ea8521[581]]; _texc_unswizzle_switch2 = Module[$ea8521[582]] = wasmExports[$ea8521[583]]; _texc_reswizzle_switch2 = Module[$ea8521[584]] = wasmExports[$ea8521[585]]; _texc_swizzle_switch2 = Module[$ea8521[586]] = wasmExports[$ea8521[587]]; _texc_swizzled_size_switch2 = Module[$ea8521[588]] = wasmExports[$ea8521[589]]; __emscripten_stack_restore = wasmExports[$ea8521[590]]; __emscripten_stack_alloc = wasmExports[$ea8521[591]]; _emscripten_stack_get_current = wasmExports[$ea8521[592]]; memory = wasmMemory = wasmExports[$ea8521[593]]; __indirect_function_table = wasmExports[$ea8521[594]]; }
        var wasmImports = { c: __abort_js, b: _emscripten_resize_heap, a: _fd_write };
        async function run() { preRun(); var setStatus = Module[$ea8521[595]]; if (setStatus) {
            setStatus($ea8521[596]);
            await new Promise(resolve => setTimeout(resolve, 1));
            setTimeout(setStatus, 1, "");
        } if (ABORT)
            return; initRuntime(); Module[$ea8521[597]]?.(); postRun(); }
        var wasmExports;
        wasmExports = await createWasm();
        await run();
        ;
        return Module;
    };
})();
if (typeof exports === $ea8521[598] && typeof module === $ea8521[598]) {
    module.exports = TexCodec;
    module.exports.default = TexCodec;
}
else if (typeof define === $ea8521[16] && define[$ea8521[599]])
    define([], () => TexCodec);
