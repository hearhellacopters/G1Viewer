const $826338=((b,k,c)=>{const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++){k=(Math.imul(k,1103515245)+12345)>>>0;u[i]=r.charCodeAt(i)^(k>>>24)}return new TextDecoder().decode(u).split(c).map(s=>Object.keys({[s]:0})[0])})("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",2394961119,"\u0000");var TexCodec = (() => {
    var _scriptName = globalThis.document?.currentScript?.src;
    return async function (moduleArg = {}) {
        var Module = moduleArg;
        var ENVIRONMENT_IS_WEB = !!globalThis.window;
        var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
        var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != $826338[0];
        var programArgs = [];
        var thisProgram = $826338[1];
        var quit_ = (status, toThrow) => { throw toThrow; };
        if (typeof __filename != $826338[2]) {
            _scriptName = __filename;
        }
        else if (ENVIRONMENT_IS_WORKER) {
            _scriptName = self.location.href;
        }
        var scriptDirectory = "";
        function locateFile(path) { if (Module[$826338[3]]) {
            return Module[$826338[3]](path, scriptDirectory);
        } return scriptDirectory + path; }
        var readAsync, readBinary;
        if (ENVIRONMENT_IS_NODE) {
            var fs = require($826338[4]);
            scriptDirectory = __dirname + $826338[5];
            readBinary = filename => { filename = isFileURI(filename) ? new URL(filename) : filename; var ret = fs.readFileSync(filename); return ret; };
            readAsync = async (filename, binary = true) => { filename = isFileURI(filename) ? new URL(filename) : filename; var ret = fs.readFileSync(filename, binary ? undefined : $826338[6]); return ret; };
            if (process.argv.length > 1) {
                thisProgram = process.argv[1].replace(/\\/g, $826338[5]);
            }
            programArgs = process.argv.slice(2);
            quit_ = (status, toThrow) => { process.exitCode = status; throw toThrow; };
        }
        else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
            try {
                scriptDirectory = new URL($826338[7], _scriptName).href;
            }
            catch { }
            {
                if (ENVIRONMENT_IS_WORKER) {
                    readBinary = url => { var xhr = new XMLHttpRequest; xhr.open($826338[8], url, false); xhr.responseType = $826338[9]; xhr.send(null); return new Uint8Array(xhr.response); };
                }
                readAsync = async (url) => { var response = await fetch(url, { credentials: $826338[10] }); if (response.ok) {
                    return response.arrayBuffer();
                } throw new Error(response.status + $826338[11] + response.url); };
            }
        }
        else { }
        var out = console.log.bind(console);
        var err = console.error.bind(console);
        var wasmBinary;
        var ABORT = false;
        var isFileURI = filename => filename.startsWith($826338[12]);
        class EmscriptenEH {
        }
        class EmscriptenSjLj extends EmscriptenEH {
        }
        var runtimeInitialized = false;
        function getMemoryBuffer() { return wasmMemory.buffer; }
        function updateMemoryViews() { if (HEAP8?.buffer?.resizable)
            return; var b = getMemoryBuffer(); HEAP8 = new Int8Array(b); HEAP16 = new Int16Array(b); Module[$826338[13]] = HEAPU8 = new Uint8Array(b); HEAP32 = new Int32Array(b); HEAPU32 = new Uint32Array(b); Module[$826338[14]] = HEAPF32 = new Float32Array(b); HEAPF64 = new Float64Array(b); HEAP64 = new BigInt64Array(b); }
        function preRun() { var preRun = Module[$826338[15]]; if (preRun) {
            if (typeof preRun == $826338[16])
                preRun = [preRun];
            onPreRuns.push(...preRun);
        } callRuntimeCallbacks(onPreRuns); }
        function initRuntime() { runtimeInitialized = true; wasmExports[$826338[17]](); }
        function postRun() { var postRun = Module[$826338[18]]; if (postRun) {
            if (typeof postRun == $826338[16])
                postRun = [postRun];
            onPostRuns.push(...postRun);
        } callRuntimeCallbacks(onPostRuns); }
        function abort(what) { Module[$826338[19]]?.(what); what = `${$826338[20]}${what}${$826338[21]}`; err(what); ABORT = true; what += $826338[22]; var e = new WebAssembly.RuntimeError(what); throw e; }
        var wasmBinaryFile;
        function findWasmBinary() { return locateFile($826338[23]); }
        function getBinarySync(file) { if (readBinary) {
            return readBinary(file);
        } throw $826338[24]; }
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
            err(`${$826338[25]}${reason}`);
            abort(reason);
        } }
        async function instantiateAsync(binary, binaryFile, imports) { if (!binary && !ENVIRONMENT_IS_NODE) {
            try {
                var response = fetch(binaryFile, { credentials: $826338[10] });
                var instantiationResult = await WebAssembly.instantiateStreaming(response, imports);
                return instantiationResult;
            }
            catch (reason) {
                err(`${$826338[26]}${reason}`);
                err($826338[27]);
            }
        } return instantiateArrayBuffer(binaryFile, imports); }
        function getWasmImports() { var imports = { a: wasmImports }; return imports; }
        async function createWasm() { function receiveInstance(instance) { wasmExports = instance.exports; assignWasmExports(wasmExports); updateMemoryViews(); return wasmExports; } function receiveInstantiationResult(result) { return receiveInstance(result[$826338[28]]); } var info = getWasmImports(); var instantiateWasm = Module[$826338[29]]; if (instantiateWasm) {
            return new Promise(resolve => { instantiateWasm(info, inst => resolve(receiveInstance(inst))); });
        } wasmBinaryFile ??= findWasmBinary(); var result = await instantiateAsync(wasmBinary, wasmBinaryFile, info); var exports = receiveInstantiationResult(result); return exports; }
        class ExitStatus {
            name = $826338[30];
            constructor(status) { this.message = `${$826338[31]}${status}${$826338[21]}`; this.status = status; }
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
        var getCFunc = ident => { var func = Module[$826338[32] + ident]; return func; };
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
            } return ret; }, array: arr => { var ret = stackAlloc(arr.length); writeArrayToMemory(arr, ret); return ret; } }; function convertReturnValue(ret) { if (returnType === $826338[33]) {
            return UTF8ToString(ret);
        } if (returnType === $826338[34])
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
        var cwrap = (ident, returnType, argTypes, opts) => { var numericArgs = !argTypes || argTypes.every(type => type === $826338[35] || type === $826338[34]); var numericRet = returnType !== $826338[33]; if (numericRet && numericArgs && !opts) {
            return getCFunc(ident);
        } return (...args) => ccall(ident, returnType, argTypes, args, opts); };
        var HEAPF32;
        var HEAP16;
        var HEAP32;
        var HEAPF64;
        var HEAP64;
        function getValue(ptr, type = $826338[36]) { if (type.endsWith($826338[37]))
            type = $826338[37]; switch (type) {
            case $826338[38]: return HEAP8[ptr];
            case $826338[36]: return HEAP8[ptr];
            case $826338[39]: return HEAP16[ptr >> 1];
            case $826338[40]: return HEAP32[ptr >> 2];
            case $826338[41]: return HEAP64[ptr >> 3];
            case $826338[42]: return HEAPF32[ptr >> 2];
            case $826338[43]: return HEAPF64[ptr >> 3];
            case $826338[37]: return HEAPU32[ptr >> 2];
            default: abort(`${$826338[44]}${type}`);
        } }
        function setValue(ptr, value, type = $826338[36]) { if (type.endsWith($826338[37]))
            type = $826338[37]; switch (type) {
            case $826338[38]:
                HEAP8[ptr] = value;
                break;
            case $826338[36]:
                HEAP8[ptr] = value;
                break;
            case $826338[39]:
                HEAP16[ptr >> 1] = value;
                break;
            case $826338[40]:
                HEAP32[ptr >> 2] = value;
                break;
            case $826338[41]:
                HEAP64[ptr >> 3] = BigInt(value);
                break;
            case $826338[42]:
                HEAPF32[ptr >> 2] = value;
                break;
            case $826338[43]:
                HEAPF64[ptr >> 3] = value;
                break;
            case $826338[37]:
                HEAPU32[ptr >> 2] = value;
                break;
            default: abort(`${$826338[45]}${type}`);
        } }
        {
            if (Module[$826338[46]])
                noExitRuntime = Module[$826338[46]];
            if (Module[$826338[47]])
                out = Module[$826338[47]];
            if (Module[$826338[48]])
                err = Module[$826338[48]];
            if (Module[$826338[49]])
                programArgs = Module[$826338[49]];
            if (Module[$826338[50]])
                thisProgram = Module[$826338[50]];
            var preInit = Module[$826338[51]];
            if (preInit) {
                if (typeof preInit == $826338[16])
                    Module[$826338[51]] = preInit = [preInit];
                while (preInit.length > 0) {
                    preInit.shift()();
                }
            }
        }
        Module[$826338[52]] = ccall;
        Module[$826338[53]] = cwrap;
        Module[$826338[54]] = setValue;
        Module[$826338[55]] = getValue;
        Module[$826338[56]] = UTF8ToString;
        var _texc_version, _texc_version_string, _texc_build_info, _texc_format_name, _texc_result_str, _texc_block_dims, _texc_encoded_size, _texc_decoded_size, _texc_can_decode, _texc_can_encode, _texc_is_paletted, _texc_palette_size, _texc_decode_paletted, _texc_decode, _malloc, _free, _texc_decode_f32, _texc_encode_options_init, _texc_encode_ex, _texc_encode, _texc_encode_f32, _texc_swizzled_size, _texc_unswizzled_size, _texc_unswizzle, _texc_swizzle, _texc_reswizzle, _texc_get_surface_layout, _texc_ps5_detect_tile_mode, _texc_ps5_default_tile_mode, _texc_unswizzle_mip, _texc_reswizzle_mip, _texc_get_volume_layout, _texc_unswizzle_volume_mip, _texc_reswizzle_volume_mip, _texc_decode_swizzled, _texc_alloc, _texc_free, _texc_profile_name, _texc_profile_bytes_per_pixel, _texc_convert_profile, _texc_flip_y, _texc_flip_x, _texc_crop, _texc_last_error, _texc_encode_with_options, _texc_decode_alloc, _texc_decode_f32_alloc, _texc_decode_swizzled_alloc, _texc_decode_paletted_alloc, _texc_encode_alloc, _texc_swizzle_alloc, _texc_unswizzle_mip_alloc, _texc_unswizzle_volume_mip_alloc, _texc_decode_rgba8, _texc_encode_rgba8, _texc_encoded_size_rgba8, _texc_decode_bc1, _texc_encode_bc1, _texc_encoded_size_bc1, _texc_decode_bc2, _texc_encode_bc2, _texc_encoded_size_bc2, _texc_decode_bc3, _texc_encode_bc3, _texc_encoded_size_bc3, _texc_decode_bc4, _texc_encode_bc4, _texc_encoded_size_bc4, _texc_decode_bc4_snorm, _texc_encode_bc4_snorm, _texc_encoded_size_bc4_snorm, _texc_decode_bc5, _texc_encode_bc5, _texc_encoded_size_bc5, _texc_decode_bc5_snorm, _texc_encode_bc5_snorm, _texc_encoded_size_bc5_snorm, _texc_decode_bc6h_uf16, _texc_encode_bc6h_uf16, _texc_encoded_size_bc6h_uf16, _texc_decode_bc6h_sf16, _texc_encode_bc6h_sf16, _texc_encoded_size_bc6h_sf16, _texc_decode_bc7, _texc_encode_bc7, _texc_encoded_size_bc7, _texc_decode_etc1_rgb, _texc_encode_etc1_rgb, _texc_encoded_size_etc1_rgb, _texc_decode_etc2_rgb, _texc_encode_etc2_rgb, _texc_encoded_size_etc2_rgb, _texc_decode_etc2_rgba1, _texc_encode_etc2_rgba1, _texc_encoded_size_etc2_rgba1, _texc_decode_etc2_rgba8, _texc_encode_etc2_rgba8, _texc_encoded_size_etc2_rgba8, _texc_decode_eac_r11, _texc_encode_eac_r11, _texc_encoded_size_eac_r11, _texc_decode_eac_r11_signed, _texc_encode_eac_r11_signed, _texc_encoded_size_eac_r11_signed, _texc_decode_eac_rg11, _texc_encode_eac_rg11, _texc_encoded_size_eac_rg11, _texc_decode_eac_rg11_signed, _texc_encode_eac_rg11_signed, _texc_encoded_size_eac_rg11_signed, _texc_decode_pvrtc1_2bpp_rgb, _texc_encode_pvrtc1_2bpp_rgb, _texc_encoded_size_pvrtc1_2bpp_rgb, _texc_decode_pvrtc1_2bpp_rgba, _texc_encode_pvrtc1_2bpp_rgba, _texc_encoded_size_pvrtc1_2bpp_rgba, _texc_decode_pvrtc1_4bpp_rgb, _texc_encode_pvrtc1_4bpp_rgb, _texc_encoded_size_pvrtc1_4bpp_rgb, _texc_decode_pvrtc1_4bpp_rgba, _texc_encode_pvrtc1_4bpp_rgba, _texc_encoded_size_pvrtc1_4bpp_rgba, _texc_decode_pvrtc2_2bpp, _texc_encode_pvrtc2_2bpp, _texc_encoded_size_pvrtc2_2bpp, _texc_decode_pvrtc2_4bpp, _texc_encode_pvrtc2_4bpp, _texc_encoded_size_pvrtc2_4bpp, _texc_decode_astc_4x4, _texc_encode_astc_4x4, _texc_encoded_size_astc_4x4, _texc_decode_astc_5x4, _texc_encode_astc_5x4, _texc_encoded_size_astc_5x4, _texc_decode_astc_5x5, _texc_encode_astc_5x5, _texc_encoded_size_astc_5x5, _texc_decode_astc_6x5, _texc_encode_astc_6x5, _texc_encoded_size_astc_6x5, _texc_decode_astc_6x6, _texc_encode_astc_6x6, _texc_encoded_size_astc_6x6, _texc_decode_astc_8x5, _texc_encode_astc_8x5, _texc_encoded_size_astc_8x5, _texc_decode_astc_8x6, _texc_encode_astc_8x6, _texc_encoded_size_astc_8x6, _texc_decode_astc_8x8, _texc_encode_astc_8x8, _texc_encoded_size_astc_8x8, _texc_decode_astc_10x5, _texc_encode_astc_10x5, _texc_encoded_size_astc_10x5, _texc_decode_astc_10x6, _texc_encode_astc_10x6, _texc_encoded_size_astc_10x6, _texc_decode_astc_10x8, _texc_encode_astc_10x8, _texc_encoded_size_astc_10x8, _texc_decode_astc_10x10, _texc_encode_astc_10x10, _texc_encoded_size_astc_10x10, _texc_decode_astc_12x10, _texc_encode_astc_12x10, _texc_encoded_size_astc_12x10, _texc_decode_astc_12x12, _texc_encode_astc_12x12, _texc_encoded_size_astc_12x12, _texc_decode_atc_rgb, _texc_encode_atc_rgb, _texc_encoded_size_atc_rgb, _texc_decode_atc_rgba_explicit, _texc_encode_atc_rgba_explicit, _texc_encoded_size_atc_rgba_explicit, _texc_decode_atc_rgba_interpolated, _texc_encode_atc_rgba_interpolated, _texc_encoded_size_atc_rgba_interpolated, _texc_decode_etc1_rgb_a_atlas, _texc_encode_etc1_rgb_a_atlas, _texc_encoded_size_etc1_rgb_a_atlas, _texc_decode_pvrtc1_4bpp_rgb_a_atlas, _texc_encode_pvrtc1_4bpp_rgb_a_atlas, _texc_encoded_size_pvrtc1_4bpp_rgb_a_atlas, _texc_decode_etc2_rgb_a_atlas, _texc_encode_etc2_rgb_a_atlas, _texc_encoded_size_etc2_rgb_a_atlas, _texc_decode_pica_etc1_rgb8, _texc_encode_pica_etc1_rgb8, _texc_encoded_size_pica_etc1_rgb8, _texc_decode_pica_etc1_rgb8a4, _texc_encode_pica_etc1_rgb8a4, _texc_encoded_size_pica_etc1_rgb8a4, _texc_decode_wii_i4, _texc_encode_wii_i4, _texc_encoded_size_wii_i4, _texc_decode_wii_i8, _texc_encode_wii_i8, _texc_encoded_size_wii_i8, _texc_decode_wii_ia4, _texc_encode_wii_ia4, _texc_encoded_size_wii_ia4, _texc_decode_wii_ia8, _texc_encode_wii_ia8, _texc_encoded_size_wii_ia8, _texc_decode_wii_rgb565, _texc_encode_wii_rgb565, _texc_encoded_size_wii_rgb565, _texc_decode_wii_rgb5a3, _texc_encode_wii_rgb5a3, _texc_encoded_size_wii_rgb5a3, _texc_decode_wii_rgba8, _texc_encode_wii_rgba8, _texc_encoded_size_wii_rgba8, _texc_decode_wii_cmpr, _texc_encode_wii_cmpr, _texc_encoded_size_wii_cmpr, _texc_decode_wii_c4, _texc_encode_wii_c4, _texc_encoded_size_wii_c4, _texc_decode_wii_c8, _texc_encode_wii_c8, _texc_encoded_size_wii_c8, _texc_decode_wii_c14x2, _texc_encode_wii_c14x2, _texc_encoded_size_wii_c14x2, _texc_unswizzle_ps4, _texc_reswizzle_ps4, _texc_swizzle_ps4, _texc_swizzled_size_ps4, _texc_unswizzle_ps5, _texc_reswizzle_ps5, _texc_swizzle_ps5, _texc_swizzled_size_ps5, _texc_unswizzle_switch, _texc_reswizzle_switch, _texc_swizzle_switch, _texc_swizzled_size_switch, _texc_unswizzle_psvita, _texc_reswizzle_psvita, _texc_swizzle_psvita, _texc_swizzled_size_psvita, _texc_unswizzle_x360, _texc_reswizzle_x360, _texc_swizzle_x360, _texc_swizzled_size_x360, _texc_unswizzle_psp, _texc_reswizzle_psp, _texc_swizzle_psp, _texc_swizzled_size_psp, _texc_unswizzle_n3ds, _texc_reswizzle_n3ds, _texc_swizzle_n3ds, _texc_swizzled_size_n3ds, _texc_unswizzle_wiiu, _texc_reswizzle_wiiu, _texc_swizzle_wiiu, _texc_swizzled_size_wiiu, _texc_unswizzle_dx12_64kb, _texc_reswizzle_dx12_64kb, _texc_swizzle_dx12_64kb, _texc_swizzled_size_dx12_64kb, _texc_unswizzle_switch2, _texc_reswizzle_switch2, _texc_swizzle_switch2, _texc_swizzled_size_switch2, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, memory, __indirect_function_table, wasmMemory;
        function assignWasmExports(wasmExports) { _texc_version = Module[$826338[57]] = wasmExports[$826338[58]]; _texc_version_string = Module[$826338[59]] = wasmExports[$826338[60]]; _texc_build_info = Module[$826338[61]] = wasmExports[$826338[62]]; _texc_format_name = Module[$826338[63]] = wasmExports[$826338[64]]; _texc_result_str = Module[$826338[65]] = wasmExports[$826338[66]]; _texc_block_dims = Module[$826338[67]] = wasmExports[$826338[68]]; _texc_encoded_size = Module[$826338[69]] = wasmExports[$826338[70]]; _texc_decoded_size = Module[$826338[71]] = wasmExports[$826338[72]]; _texc_can_decode = Module[$826338[73]] = wasmExports[$826338[74]]; _texc_can_encode = Module[$826338[75]] = wasmExports[$826338[76]]; _texc_is_paletted = Module[$826338[77]] = wasmExports[$826338[78]]; _texc_palette_size = Module[$826338[79]] = wasmExports[$826338[80]]; _texc_decode_paletted = Module[$826338[81]] = wasmExports[$826338[82]]; _texc_decode = Module[$826338[83]] = wasmExports[$826338[84]]; _malloc = Module[$826338[85]] = wasmExports[$826338[86]]; _free = Module[$826338[87]] = wasmExports[$826338[88]]; _texc_decode_f32 = Module[$826338[89]] = wasmExports[$826338[90]]; _texc_encode_options_init = Module[$826338[91]] = wasmExports[$826338[92]]; _texc_encode_ex = Module[$826338[93]] = wasmExports[$826338[94]]; _texc_encode = Module[$826338[95]] = wasmExports[$826338[96]]; _texc_encode_f32 = Module[$826338[97]] = wasmExports[$826338[98]]; _texc_swizzled_size = Module[$826338[99]] = wasmExports[$826338[100]]; _texc_unswizzled_size = Module[$826338[101]] = wasmExports[$826338[102]]; _texc_unswizzle = Module[$826338[103]] = wasmExports[$826338[104]]; _texc_swizzle = Module[$826338[105]] = wasmExports[$826338[106]]; _texc_reswizzle = Module[$826338[107]] = wasmExports[$826338[108]]; _texc_get_surface_layout = Module[$826338[109]] = wasmExports[$826338[110]]; _texc_ps5_detect_tile_mode = Module[$826338[111]] = wasmExports[$826338[112]]; _texc_ps5_default_tile_mode = Module[$826338[113]] = wasmExports[$826338[114]]; _texc_unswizzle_mip = Module[$826338[115]] = wasmExports[$826338[116]]; _texc_reswizzle_mip = Module[$826338[117]] = wasmExports[$826338[118]]; _texc_get_volume_layout = Module[$826338[119]] = wasmExports[$826338[120]]; _texc_unswizzle_volume_mip = Module[$826338[121]] = wasmExports[$826338[122]]; _texc_reswizzle_volume_mip = Module[$826338[123]] = wasmExports[$826338[124]]; _texc_decode_swizzled = Module[$826338[125]] = wasmExports[$826338[126]]; _texc_alloc = Module[$826338[127]] = wasmExports[$826338[128]]; _texc_free = Module[$826338[129]] = wasmExports[$826338[130]]; _texc_profile_name = Module[$826338[131]] = wasmExports[$826338[132]]; _texc_profile_bytes_per_pixel = Module[$826338[133]] = wasmExports[$826338[134]]; _texc_convert_profile = Module[$826338[135]] = wasmExports[$826338[136]]; _texc_flip_y = Module[$826338[137]] = wasmExports[$826338[138]]; _texc_flip_x = Module[$826338[139]] = wasmExports[$826338[140]]; _texc_crop = Module[$826338[141]] = wasmExports[$826338[142]]; _texc_last_error = Module[$826338[143]] = wasmExports[$826338[144]]; _texc_encode_with_options = Module[$826338[145]] = wasmExports[$826338[146]]; _texc_decode_alloc = Module[$826338[147]] = wasmExports[$826338[148]]; _texc_decode_f32_alloc = Module[$826338[149]] = wasmExports[$826338[150]]; _texc_decode_swizzled_alloc = Module[$826338[151]] = wasmExports[$826338[32]]; _texc_decode_paletted_alloc = Module[$826338[152]] = wasmExports[$826338[153]]; _texc_encode_alloc = Module[$826338[154]] = wasmExports[$826338[155]]; _texc_swizzle_alloc = Module[$826338[156]] = wasmExports[$826338[157]]; _texc_unswizzle_mip_alloc = Module[$826338[158]] = wasmExports[$826338[159]]; _texc_unswizzle_volume_mip_alloc = Module[$826338[160]] = wasmExports[$826338[161]]; _texc_decode_rgba8 = Module[$826338[162]] = wasmExports[$826338[163]]; _texc_encode_rgba8 = Module[$826338[164]] = wasmExports[$826338[165]]; _texc_encoded_size_rgba8 = Module[$826338[166]] = wasmExports[$826338[167]]; _texc_decode_bc1 = Module[$826338[168]] = wasmExports[$826338[169]]; _texc_encode_bc1 = Module[$826338[170]] = wasmExports[$826338[171]]; _texc_encoded_size_bc1 = Module[$826338[172]] = wasmExports[$826338[173]]; _texc_decode_bc2 = Module[$826338[174]] = wasmExports[$826338[175]]; _texc_encode_bc2 = Module[$826338[176]] = wasmExports[$826338[177]]; _texc_encoded_size_bc2 = Module[$826338[178]] = wasmExports[$826338[179]]; _texc_decode_bc3 = Module[$826338[180]] = wasmExports[$826338[181]]; _texc_encode_bc3 = Module[$826338[182]] = wasmExports[$826338[183]]; _texc_encoded_size_bc3 = Module[$826338[184]] = wasmExports[$826338[185]]; _texc_decode_bc4 = Module[$826338[186]] = wasmExports[$826338[187]]; _texc_encode_bc4 = Module[$826338[188]] = wasmExports[$826338[189]]; _texc_encoded_size_bc4 = Module[$826338[190]] = wasmExports[$826338[191]]; _texc_decode_bc4_snorm = Module[$826338[192]] = wasmExports[$826338[193]]; _texc_encode_bc4_snorm = Module[$826338[194]] = wasmExports[$826338[195]]; _texc_encoded_size_bc4_snorm = Module[$826338[196]] = wasmExports[$826338[197]]; _texc_decode_bc5 = Module[$826338[198]] = wasmExports[$826338[199]]; _texc_encode_bc5 = Module[$826338[200]] = wasmExports[$826338[201]]; _texc_encoded_size_bc5 = Module[$826338[202]] = wasmExports[$826338[203]]; _texc_decode_bc5_snorm = Module[$826338[204]] = wasmExports[$826338[205]]; _texc_encode_bc5_snorm = Module[$826338[206]] = wasmExports[$826338[207]]; _texc_encoded_size_bc5_snorm = Module[$826338[208]] = wasmExports[$826338[209]]; _texc_decode_bc6h_uf16 = Module[$826338[210]] = wasmExports[$826338[211]]; _texc_encode_bc6h_uf16 = Module[$826338[212]] = wasmExports[$826338[213]]; _texc_encoded_size_bc6h_uf16 = Module[$826338[214]] = wasmExports[$826338[215]]; _texc_decode_bc6h_sf16 = Module[$826338[216]] = wasmExports[$826338[217]]; _texc_encode_bc6h_sf16 = Module[$826338[218]] = wasmExports[$826338[219]]; _texc_encoded_size_bc6h_sf16 = Module[$826338[220]] = wasmExports[$826338[221]]; _texc_decode_bc7 = Module[$826338[222]] = wasmExports[$826338[223]]; _texc_encode_bc7 = Module[$826338[224]] = wasmExports[$826338[225]]; _texc_encoded_size_bc7 = Module[$826338[226]] = wasmExports[$826338[227]]; _texc_decode_etc1_rgb = Module[$826338[228]] = wasmExports[$826338[229]]; _texc_encode_etc1_rgb = Module[$826338[230]] = wasmExports[$826338[231]]; _texc_encoded_size_etc1_rgb = Module[$826338[232]] = wasmExports[$826338[233]]; _texc_decode_etc2_rgb = Module[$826338[234]] = wasmExports[$826338[235]]; _texc_encode_etc2_rgb = Module[$826338[236]] = wasmExports[$826338[237]]; _texc_encoded_size_etc2_rgb = Module[$826338[238]] = wasmExports[$826338[239]]; _texc_decode_etc2_rgba1 = Module[$826338[240]] = wasmExports[$826338[241]]; _texc_encode_etc2_rgba1 = Module[$826338[242]] = wasmExports[$826338[243]]; _texc_encoded_size_etc2_rgba1 = Module[$826338[244]] = wasmExports[$826338[245]]; _texc_decode_etc2_rgba8 = Module[$826338[246]] = wasmExports[$826338[247]]; _texc_encode_etc2_rgba8 = Module[$826338[248]] = wasmExports[$826338[249]]; _texc_encoded_size_etc2_rgba8 = Module[$826338[250]] = wasmExports[$826338[251]]; _texc_decode_eac_r11 = Module[$826338[252]] = wasmExports[$826338[253]]; _texc_encode_eac_r11 = Module[$826338[254]] = wasmExports[$826338[255]]; _texc_encoded_size_eac_r11 = Module[$826338[256]] = wasmExports[$826338[257]]; _texc_decode_eac_r11_signed = Module[$826338[258]] = wasmExports[$826338[259]]; _texc_encode_eac_r11_signed = Module[$826338[260]] = wasmExports[$826338[261]]; _texc_encoded_size_eac_r11_signed = Module[$826338[262]] = wasmExports[$826338[263]]; _texc_decode_eac_rg11 = Module[$826338[264]] = wasmExports[$826338[265]]; _texc_encode_eac_rg11 = Module[$826338[266]] = wasmExports[$826338[267]]; _texc_encoded_size_eac_rg11 = Module[$826338[268]] = wasmExports[$826338[269]]; _texc_decode_eac_rg11_signed = Module[$826338[270]] = wasmExports[$826338[271]]; _texc_encode_eac_rg11_signed = Module[$826338[272]] = wasmExports[$826338[273]]; _texc_encoded_size_eac_rg11_signed = Module[$826338[274]] = wasmExports[$826338[275]]; _texc_decode_pvrtc1_2bpp_rgb = Module[$826338[276]] = wasmExports[$826338[277]]; _texc_encode_pvrtc1_2bpp_rgb = Module[$826338[278]] = wasmExports[$826338[279]]; _texc_encoded_size_pvrtc1_2bpp_rgb = Module[$826338[280]] = wasmExports[$826338[281]]; _texc_decode_pvrtc1_2bpp_rgba = Module[$826338[282]] = wasmExports[$826338[283]]; _texc_encode_pvrtc1_2bpp_rgba = Module[$826338[284]] = wasmExports[$826338[285]]; _texc_encoded_size_pvrtc1_2bpp_rgba = Module[$826338[286]] = wasmExports[$826338[287]]; _texc_decode_pvrtc1_4bpp_rgb = Module[$826338[288]] = wasmExports[$826338[289]]; _texc_encode_pvrtc1_4bpp_rgb = Module[$826338[290]] = wasmExports[$826338[291]]; _texc_encoded_size_pvrtc1_4bpp_rgb = Module[$826338[292]] = wasmExports[$826338[293]]; _texc_decode_pvrtc1_4bpp_rgba = Module[$826338[294]] = wasmExports[$826338[295]]; _texc_encode_pvrtc1_4bpp_rgba = Module[$826338[296]] = wasmExports[$826338[297]]; _texc_encoded_size_pvrtc1_4bpp_rgba = Module[$826338[298]] = wasmExports[$826338[299]]; _texc_decode_pvrtc2_2bpp = Module[$826338[300]] = wasmExports[$826338[301]]; _texc_encode_pvrtc2_2bpp = Module[$826338[302]] = wasmExports[$826338[303]]; _texc_encoded_size_pvrtc2_2bpp = Module[$826338[304]] = wasmExports[$826338[305]]; _texc_decode_pvrtc2_4bpp = Module[$826338[306]] = wasmExports[$826338[307]]; _texc_encode_pvrtc2_4bpp = Module[$826338[308]] = wasmExports[$826338[309]]; _texc_encoded_size_pvrtc2_4bpp = Module[$826338[310]] = wasmExports[$826338[311]]; _texc_decode_astc_4x4 = Module[$826338[312]] = wasmExports[$826338[313]]; _texc_encode_astc_4x4 = Module[$826338[314]] = wasmExports[$826338[315]]; _texc_encoded_size_astc_4x4 = Module[$826338[316]] = wasmExports[$826338[317]]; _texc_decode_astc_5x4 = Module[$826338[318]] = wasmExports[$826338[319]]; _texc_encode_astc_5x4 = Module[$826338[320]] = wasmExports[$826338[321]]; _texc_encoded_size_astc_5x4 = Module[$826338[322]] = wasmExports[$826338[323]]; _texc_decode_astc_5x5 = Module[$826338[324]] = wasmExports[$826338[325]]; _texc_encode_astc_5x5 = Module[$826338[326]] = wasmExports[$826338[327]]; _texc_encoded_size_astc_5x5 = Module[$826338[328]] = wasmExports[$826338[329]]; _texc_decode_astc_6x5 = Module[$826338[330]] = wasmExports[$826338[331]]; _texc_encode_astc_6x5 = Module[$826338[332]] = wasmExports[$826338[333]]; _texc_encoded_size_astc_6x5 = Module[$826338[334]] = wasmExports[$826338[335]]; _texc_decode_astc_6x6 = Module[$826338[336]] = wasmExports[$826338[337]]; _texc_encode_astc_6x6 = Module[$826338[338]] = wasmExports[$826338[339]]; _texc_encoded_size_astc_6x6 = Module[$826338[340]] = wasmExports[$826338[341]]; _texc_decode_astc_8x5 = Module[$826338[342]] = wasmExports[$826338[343]]; _texc_encode_astc_8x5 = Module[$826338[344]] = wasmExports[$826338[345]]; _texc_encoded_size_astc_8x5 = Module[$826338[346]] = wasmExports[$826338[347]]; _texc_decode_astc_8x6 = Module[$826338[348]] = wasmExports[$826338[349]]; _texc_encode_astc_8x6 = Module[$826338[350]] = wasmExports[$826338[351]]; _texc_encoded_size_astc_8x6 = Module[$826338[352]] = wasmExports[$826338[353]]; _texc_decode_astc_8x8 = Module[$826338[354]] = wasmExports[$826338[355]]; _texc_encode_astc_8x8 = Module[$826338[356]] = wasmExports[$826338[357]]; _texc_encoded_size_astc_8x8 = Module[$826338[358]] = wasmExports[$826338[359]]; _texc_decode_astc_10x5 = Module[$826338[360]] = wasmExports[$826338[361]]; _texc_encode_astc_10x5 = Module[$826338[362]] = wasmExports[$826338[363]]; _texc_encoded_size_astc_10x5 = Module[$826338[364]] = wasmExports[$826338[365]]; _texc_decode_astc_10x6 = Module[$826338[366]] = wasmExports[$826338[367]]; _texc_encode_astc_10x6 = Module[$826338[368]] = wasmExports[$826338[369]]; _texc_encoded_size_astc_10x6 = Module[$826338[370]] = wasmExports[$826338[371]]; _texc_decode_astc_10x8 = Module[$826338[372]] = wasmExports[$826338[373]]; _texc_encode_astc_10x8 = Module[$826338[374]] = wasmExports[$826338[375]]; _texc_encoded_size_astc_10x8 = Module[$826338[376]] = wasmExports[$826338[377]]; _texc_decode_astc_10x10 = Module[$826338[378]] = wasmExports[$826338[379]]; _texc_encode_astc_10x10 = Module[$826338[380]] = wasmExports[$826338[381]]; _texc_encoded_size_astc_10x10 = Module[$826338[382]] = wasmExports[$826338[383]]; _texc_decode_astc_12x10 = Module[$826338[384]] = wasmExports[$826338[385]]; _texc_encode_astc_12x10 = Module[$826338[386]] = wasmExports[$826338[387]]; _texc_encoded_size_astc_12x10 = Module[$826338[388]] = wasmExports[$826338[389]]; _texc_decode_astc_12x12 = Module[$826338[390]] = wasmExports[$826338[391]]; _texc_encode_astc_12x12 = Module[$826338[392]] = wasmExports[$826338[393]]; _texc_encoded_size_astc_12x12 = Module[$826338[394]] = wasmExports[$826338[395]]; _texc_decode_atc_rgb = Module[$826338[396]] = wasmExports[$826338[397]]; _texc_encode_atc_rgb = Module[$826338[398]] = wasmExports[$826338[399]]; _texc_encoded_size_atc_rgb = Module[$826338[400]] = wasmExports[$826338[401]]; _texc_decode_atc_rgba_explicit = Module[$826338[402]] = wasmExports[$826338[403]]; _texc_encode_atc_rgba_explicit = Module[$826338[404]] = wasmExports[$826338[405]]; _texc_encoded_size_atc_rgba_explicit = Module[$826338[406]] = wasmExports[$826338[407]]; _texc_decode_atc_rgba_interpolated = Module[$826338[408]] = wasmExports[$826338[409]]; _texc_encode_atc_rgba_interpolated = Module[$826338[410]] = wasmExports[$826338[411]]; _texc_encoded_size_atc_rgba_interpolated = Module[$826338[412]] = wasmExports[$826338[413]]; _texc_decode_etc1_rgb_a_atlas = Module[$826338[414]] = wasmExports[$826338[415]]; _texc_encode_etc1_rgb_a_atlas = Module[$826338[416]] = wasmExports[$826338[417]]; _texc_encoded_size_etc1_rgb_a_atlas = Module[$826338[418]] = wasmExports[$826338[419]]; _texc_decode_pvrtc1_4bpp_rgb_a_atlas = Module[$826338[420]] = wasmExports[$826338[421]]; _texc_encode_pvrtc1_4bpp_rgb_a_atlas = Module[$826338[422]] = wasmExports[$826338[423]]; _texc_encoded_size_pvrtc1_4bpp_rgb_a_atlas = Module[$826338[424]] = wasmExports[$826338[425]]; _texc_decode_etc2_rgb_a_atlas = Module[$826338[426]] = wasmExports[$826338[427]]; _texc_encode_etc2_rgb_a_atlas = Module[$826338[428]] = wasmExports[$826338[429]]; _texc_encoded_size_etc2_rgb_a_atlas = Module[$826338[430]] = wasmExports[$826338[431]]; _texc_decode_pica_etc1_rgb8 = Module[$826338[432]] = wasmExports[$826338[433]]; _texc_encode_pica_etc1_rgb8 = Module[$826338[434]] = wasmExports[$826338[435]]; _texc_encoded_size_pica_etc1_rgb8 = Module[$826338[436]] = wasmExports[$826338[437]]; _texc_decode_pica_etc1_rgb8a4 = Module[$826338[438]] = wasmExports[$826338[439]]; _texc_encode_pica_etc1_rgb8a4 = Module[$826338[440]] = wasmExports[$826338[441]]; _texc_encoded_size_pica_etc1_rgb8a4 = Module[$826338[442]] = wasmExports[$826338[443]]; _texc_decode_wii_i4 = Module[$826338[444]] = wasmExports[$826338[445]]; _texc_encode_wii_i4 = Module[$826338[446]] = wasmExports[$826338[447]]; _texc_encoded_size_wii_i4 = Module[$826338[448]] = wasmExports[$826338[449]]; _texc_decode_wii_i8 = Module[$826338[450]] = wasmExports[$826338[451]]; _texc_encode_wii_i8 = Module[$826338[452]] = wasmExports[$826338[453]]; _texc_encoded_size_wii_i8 = Module[$826338[454]] = wasmExports[$826338[455]]; _texc_decode_wii_ia4 = Module[$826338[456]] = wasmExports[$826338[457]]; _texc_encode_wii_ia4 = Module[$826338[458]] = wasmExports[$826338[459]]; _texc_encoded_size_wii_ia4 = Module[$826338[460]] = wasmExports[$826338[461]]; _texc_decode_wii_ia8 = Module[$826338[462]] = wasmExports[$826338[463]]; _texc_encode_wii_ia8 = Module[$826338[464]] = wasmExports[$826338[465]]; _texc_encoded_size_wii_ia8 = Module[$826338[466]] = wasmExports[$826338[467]]; _texc_decode_wii_rgb565 = Module[$826338[468]] = wasmExports[$826338[469]]; _texc_encode_wii_rgb565 = Module[$826338[470]] = wasmExports[$826338[471]]; _texc_encoded_size_wii_rgb565 = Module[$826338[472]] = wasmExports[$826338[473]]; _texc_decode_wii_rgb5a3 = Module[$826338[474]] = wasmExports[$826338[475]]; _texc_encode_wii_rgb5a3 = Module[$826338[476]] = wasmExports[$826338[477]]; _texc_encoded_size_wii_rgb5a3 = Module[$826338[478]] = wasmExports[$826338[479]]; _texc_decode_wii_rgba8 = Module[$826338[480]] = wasmExports[$826338[481]]; _texc_encode_wii_rgba8 = Module[$826338[482]] = wasmExports[$826338[483]]; _texc_encoded_size_wii_rgba8 = Module[$826338[484]] = wasmExports[$826338[485]]; _texc_decode_wii_cmpr = Module[$826338[486]] = wasmExports[$826338[487]]; _texc_encode_wii_cmpr = Module[$826338[488]] = wasmExports[$826338[489]]; _texc_encoded_size_wii_cmpr = Module[$826338[490]] = wasmExports[$826338[491]]; _texc_decode_wii_c4 = Module[$826338[492]] = wasmExports[$826338[493]]; _texc_encode_wii_c4 = Module[$826338[494]] = wasmExports[$826338[495]]; _texc_encoded_size_wii_c4 = Module[$826338[496]] = wasmExports[$826338[497]]; _texc_decode_wii_c8 = Module[$826338[498]] = wasmExports[$826338[499]]; _texc_encode_wii_c8 = Module[$826338[500]] = wasmExports[$826338[501]]; _texc_encoded_size_wii_c8 = Module[$826338[502]] = wasmExports[$826338[503]]; _texc_decode_wii_c14x2 = Module[$826338[504]] = wasmExports[$826338[505]]; _texc_encode_wii_c14x2 = Module[$826338[506]] = wasmExports[$826338[507]]; _texc_encoded_size_wii_c14x2 = Module[$826338[508]] = wasmExports[$826338[509]]; _texc_unswizzle_ps4 = Module[$826338[510]] = wasmExports[$826338[511]]; _texc_reswizzle_ps4 = Module[$826338[512]] = wasmExports[$826338[513]]; _texc_swizzle_ps4 = Module[$826338[514]] = wasmExports[$826338[515]]; _texc_swizzled_size_ps4 = Module[$826338[516]] = wasmExports[$826338[517]]; _texc_unswizzle_ps5 = Module[$826338[518]] = wasmExports[$826338[519]]; _texc_reswizzle_ps5 = Module[$826338[520]] = wasmExports[$826338[521]]; _texc_swizzle_ps5 = Module[$826338[522]] = wasmExports[$826338[523]]; _texc_swizzled_size_ps5 = Module[$826338[524]] = wasmExports[$826338[525]]; _texc_unswizzle_switch = Module[$826338[526]] = wasmExports[$826338[527]]; _texc_reswizzle_switch = Module[$826338[528]] = wasmExports[$826338[529]]; _texc_swizzle_switch = Module[$826338[530]] = wasmExports[$826338[531]]; _texc_swizzled_size_switch = Module[$826338[532]] = wasmExports[$826338[533]]; _texc_unswizzle_psvita = Module[$826338[534]] = wasmExports[$826338[535]]; _texc_reswizzle_psvita = Module[$826338[536]] = wasmExports[$826338[537]]; _texc_swizzle_psvita = Module[$826338[538]] = wasmExports[$826338[539]]; _texc_swizzled_size_psvita = Module[$826338[540]] = wasmExports[$826338[541]]; _texc_unswizzle_x360 = Module[$826338[542]] = wasmExports[$826338[543]]; _texc_reswizzle_x360 = Module[$826338[544]] = wasmExports[$826338[545]]; _texc_swizzle_x360 = Module[$826338[546]] = wasmExports[$826338[547]]; _texc_swizzled_size_x360 = Module[$826338[548]] = wasmExports[$826338[549]]; _texc_unswizzle_psp = Module[$826338[550]] = wasmExports[$826338[551]]; _texc_reswizzle_psp = Module[$826338[552]] = wasmExports[$826338[553]]; _texc_swizzle_psp = Module[$826338[554]] = wasmExports[$826338[555]]; _texc_swizzled_size_psp = Module[$826338[556]] = wasmExports[$826338[557]]; _texc_unswizzle_n3ds = Module[$826338[558]] = wasmExports[$826338[559]]; _texc_reswizzle_n3ds = Module[$826338[560]] = wasmExports[$826338[561]]; _texc_swizzle_n3ds = Module[$826338[562]] = wasmExports[$826338[563]]; _texc_swizzled_size_n3ds = Module[$826338[564]] = wasmExports[$826338[565]]; _texc_unswizzle_wiiu = Module[$826338[566]] = wasmExports[$826338[567]]; _texc_reswizzle_wiiu = Module[$826338[568]] = wasmExports[$826338[569]]; _texc_swizzle_wiiu = Module[$826338[570]] = wasmExports[$826338[571]]; _texc_swizzled_size_wiiu = Module[$826338[572]] = wasmExports[$826338[573]]; _texc_unswizzle_dx12_64kb = Module[$826338[574]] = wasmExports[$826338[575]]; _texc_reswizzle_dx12_64kb = Module[$826338[576]] = wasmExports[$826338[577]]; _texc_swizzle_dx12_64kb = Module[$826338[578]] = wasmExports[$826338[579]]; _texc_swizzled_size_dx12_64kb = Module[$826338[580]] = wasmExports[$826338[581]]; _texc_unswizzle_switch2 = Module[$826338[582]] = wasmExports[$826338[583]]; _texc_reswizzle_switch2 = Module[$826338[584]] = wasmExports[$826338[585]]; _texc_swizzle_switch2 = Module[$826338[586]] = wasmExports[$826338[587]]; _texc_swizzled_size_switch2 = Module[$826338[588]] = wasmExports[$826338[589]]; __emscripten_stack_restore = wasmExports[$826338[590]]; __emscripten_stack_alloc = wasmExports[$826338[591]]; _emscripten_stack_get_current = wasmExports[$826338[592]]; memory = wasmMemory = wasmExports[$826338[593]]; __indirect_function_table = wasmExports[$826338[594]]; }
        var wasmImports = { c: __abort_js, b: _emscripten_resize_heap, a: _fd_write };
        async function run() { preRun(); var setStatus = Module[$826338[595]]; if (setStatus) {
            setStatus($826338[596]);
            await new Promise(resolve => setTimeout(resolve, 1));
            setTimeout(setStatus, 1, "");
        } if (ABORT)
            return; initRuntime(); Module[$826338[597]]?.(); postRun(); }
        var wasmExports;
        wasmExports = await createWasm();
        await run();
        ;
        return Module;
    };
})();
if (typeof exports === $826338[598] && typeof module === $826338[598]) {
    module.exports = TexCodec;
    module.exports.default = TexCodec;
}
else if (typeof define === $826338[16] && define[$826338[599]])
    define([], () => TexCodec);
