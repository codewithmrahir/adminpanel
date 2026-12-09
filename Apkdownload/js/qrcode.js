/**
 * Zero-dependency ISO/IEC 18004 QR Code Model 2 SVG Generator (Byte Mode, ECC Level M, Versions 1-14)
 * Works completely offline with no external CDN requests.
 */
(function (global) {
  "use strict";

  // Level M table: [totalCodewords, ecPerBlock, g1Count, g1Data, g2Count, g2Data]
  var RS_TABLE_M = {
    1:  [26,  10, 1, 16, 0, 0],
    2:  [44,  16, 1, 28, 0, 0],
    3:  [70,  26, 1, 44, 0, 0],
    4:  [100, 18, 2, 32, 0, 0],
    5:  [134, 24, 2, 43, 0, 0],
    6:  [172, 16, 4, 27, 0, 0],
    7:  [196, 18, 4, 31, 0, 0],
    8:  [242, 22, 2, 38, 2, 39],
    9:  [292, 22, 3, 36, 2, 37],
    10: [346, 26, 4, 43, 1, 44],
    11: [404, 30, 1, 50, 4, 51],
    12: [466, 22, 6, 36, 2, 37],
    13: [532, 22, 8, 37, 1, 38],
    14: [581, 24, 4, 40, 5, 41]
  };

  var ALIGNMENT_POS = {
    1:  [],
    2:  [6, 18],
    3:  [6, 22],
    4:  [6, 26],
    5:  [6, 30],
    6:  [6, 34],
    7:  [6, 22, 38],
    8:  [6, 24, 42],
    9:  [6, 26, 46],
    10: [6, 28, 50],
    11: [6, 30, 54],
    12: [6, 32, 58],
    13: [6, 34, 62],
    14: [6, 26, 46, 66]
  };

  // GF(256) with primitive polynomial 0x11D
  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    var gen = rsGeneratorPoly(ecCount);
    var res = new Array(ecCount).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      res.shift();
      res.push(0);
      if (factor !== 0) {
        for (var j = 0; j < ecCount; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      if (code < 0x80) out.push(code);
      else if (code < 0x800) {
        out.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      } else {
        out.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
      }
    }
    return out;
  }

  function selectVersion(byteLen) {
    for (var v = 1; v <= 14; v++) {
      var spec = RS_TABLE_M[v];
      var dataCodewords = spec[2] * spec[3] + spec[4] * spec[5];
      var headerBits = 4 + (v <= 9 ? 8 : 16);
      var capacityBytes = Math.floor((dataCodewords * 8 - headerBits) / 8);
      if (byteLen <= capacityBytes) return v;
    }
    return 14;
  }

  function encodeDataBits(bytes, version) {
    var spec = RS_TABLE_M[version];
    var totalDataCodewords = spec[2] * spec[3] + spec[4] * spec[5];
    var maxBytes = Math.floor((totalDataCodewords * 8 - 4 - (version <= 9 ? 8 : 16)) / 8);
    var payload = bytes.slice(0, maxBytes);

    var bits = [];
    function pushBits(val, count) {
      for (var i = count - 1; i >= 0; i--) {
        bits.push((val >> i) & 1);
      }
    }

    // Mode: Byte (0100)
    pushBits(0x4, 4);
    // Character count indicator
    pushBits(payload.length, version <= 9 ? 8 : 16);
    for (var i = 0; i < payload.length; i++) {
      pushBits(payload[i], 8);
    }

    var totalBits = totalDataCodewords * 8;
    var terminator = Math.min(4, totalBits - bits.length);
    pushBits(0, terminator);

    while (bits.length % 8 !== 0) bits.push(0);

    var padToggle = 0;
    while (bits.length < totalBits) {
      pushBits(padToggle % 2 === 0 ? 0xec : 0x11, 8);
      padToggle++;
    }

    var codewords = [];
    for (var b = 0; b < bits.length; b += 8) {
      var byteVal = 0;
      for (var k = 0; k < 8; k++) {
        byteVal = (byteVal << 1) | bits[b + k];
      }
      codewords.push(byteVal);
    }
    return codewords;
  }

  function buildFinalCodewords(dataCodewords, version) {
    var spec = RS_TABLE_M[version];
    var ecCount = spec[1];
    var g1Count = spec[2], g1Len = spec[3];
    var g2Count = spec[4], g2Len = spec[5];

    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;

    for (var i = 0; i < g1Count; i++) {
      var blk1 = dataCodewords.slice(offset, offset + g1Len);
      offset += g1Len;
      dataBlocks.push(blk1);
      ecBlocks.push(rsComputeRemainder(blk1, ecCount));
    }

    for (var j = 0; j < g2Count; j++) {
      var blk2 = dataCodewords.slice(offset, offset + g2Len);
      offset += g2Len;
      dataBlocks.push(blk2);
      ecBlocks.push(rsComputeRemainder(blk2, ecCount));
    }

    var out = [];
    var maxDataLen = Math.max(g1Len, g2Len);
    for (var c = 0; c < maxDataLen; c++) {
      for (var d = 0; d < dataBlocks.length; d++) {
        if (c < dataBlocks[d].length) out.push(dataBlocks[d][c]);
      }
    }
    for (var e = 0; e < ecCount; e++) {
      for (var eb = 0; eb < ecBlocks.length; eb++) {
        out.push(ecBlocks[eb][e]);
      }
    }
    return out;
  }

  function createMatrix(version) {
    var size = version * 4 + 17;
    var modules = Array.from({ length: size }, function () {
      return new Int8Array(size); // 0 = empty, 1 = dark, -1 = light
    });
    var isFunc = Array.from({ length: size }, function () {
      return new Uint8Array(size);
    });

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : -1;
      isFunc[r][c] = 1;
    }

    function drawFinder(topR, leftC) {
      for (var r = -1; r <= 7; r++) {
        for (var c = -1; c <= 7; c++) {
          var rr = topR + r;
          var cc = leftC + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          var isBorder = r === -1 || r === 7 || c === -1 || c === 7;
          var isOuter = r === 0 || r === 6 || c === 0 || c === 6;
          var isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          setFunc(rr, cc, !isBorder && (isOuter || isInner));
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    var centers = ALIGNMENT_POS[version];
    for (var i = 0; i < centers.length; i++) {
      for (var j = 0; j < centers.length; j++) {
        var cr = centers[i];
        var cc = centers[j];
        if ((cr === 6 && cc === 6) || (cr === 6 && cc === size - 7) || (cr === size - 7 && cc === 6)) {
          continue;
        }
        for (var dr = -2; dr <= 2; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            var dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(cr + dr, cc + dc, dark);
          }
        }
      }
    }

    // Timing patterns
    for (var t = 8; t < size - 8; t++) {
      var darkTiming = t % 2 === 0;
      if (!isFunc[6][t]) setFunc(6, t, darkTiming);
      if (!isFunc[t][6]) setFunc(t, 6, darkTiming);
    }

    // Dark module
    setFunc(size - 8, 8, true);

    // Reserve format info modules
    for (var f = 0; f < 9; f++) {
      if (f !== 6) {
        isFunc[8][f] = 1;
        isFunc[f][8] = 1;
      }
    }
    for (var f2 = size - 8; f2 < size; f2++) {
      isFunc[8][f2] = 1;
      if (f2 !== size - 8) isFunc[f2][8] = 1;
    }

    // Version info for >= 7
    if (version >= 7) {
      var rem = version;
      for (var bit = 0; bit < 12; bit++) {
        rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
      }
      var verBits = (version << 12) | rem;
      for (var vi = 0; vi < 18; vi++) {
        var vDark = ((verBits >> vi) & 1) === 1;
        var a = Math.floor(vi / 3);
        var b = size - 11 + (vi % 3);
        setFunc(a, b, vDark);
        setFunc(b, a, vDark);
      }
    }

    return { size: size, modules: modules, isFunc: isFunc };
  }

  function placeData(matrix, codewords) {
    var size = matrix.size;
    var modules = matrix.modules;
    var isFunc = matrix.isFunc;
    var bitIdx = 0;
    var totalBits = codewords.length * 8;

    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var j = 0; j < 2; j++) {
          var col = right - j;
          var upward = ((right + 1) & 2) === 0;
          var row = upward ? size - 1 - vert : vert;
          if (isFunc[row][col]) continue;
          var dark = false;
          if (bitIdx < totalBits) {
            dark = ((codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx++;
          }
          modules[row][col] = dark ? 1 : -1;
        }
      }
    }
  }

  function applyFormatInfo(modules, size, maskPattern) {
    // Level M = 00
    var data = (0 << 3) | maskPattern;
    var rem = data;
    for (var i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    }
    var bits = ((data << 10) | rem) ^ 0x5412;

    for (var k = 0; k < 15; k++) {
      var dark = ((bits >> k) & 1) === 1 ? 1 : -1;
      if (k < 6) modules[k][8] = dark;
      else if (k < 8) modules[k + 1][8] = dark;
      else modules[size - 15 + k][8] = dark;

      if (k < 8) modules[8][size - 1 - k] = dark;
      else if (k < 9) modules[8][15 - k] = dark;
      else modules[8][14 - k] = dark;
    }
  }

  function maskCondition(pattern, r, c) {
    switch (pattern) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
      case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
      case 7: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
      default: return false;
    }
  }

  function penaltyScore(modules, size) {
    var penalty = 0;
    // Rule 1: consecutive runs
    for (var r = 0; r < size; r++) {
      var runColorH = 0, runLenH = 0;
      var runColorV = 0, runLenV = 0;
      for (var c = 0; c < size; c++) {
        var h = modules[r][c] === 1;
        if (c === 0 || h !== runColorH) {
          if (runLenH >= 5) penalty += 3 + (runLenH - 5);
          runColorH = h;
          runLenH = 1;
        } else {
          runLenH++;
        }

        var v = modules[c][r] === 1;
        if (c === 0 || v !== runColorV) {
          if (runLenV >= 5) penalty += 3 + (runLenV - 5);
          runColorV = v;
          runLenV = 1;
        } else {
          runLenV++;
        }
      }
      if (runLenH >= 5) penalty += 3 + (runLenH - 5);
      if (runLenV >= 5) penalty += 3 + (runLenV - 5);
    }

    // Rule 2: 2x2 blocks
    for (var r2 = 0; r2 < size - 1; r2++) {
      for (var c2 = 0; c2 < size - 1; c2++) {
        var val = modules[r2][c2];
        if (val === modules[r2][c2 + 1] && val === modules[r2 + 1][c2] && val === modules[r2 + 1][c2 + 1]) {
          penalty += 3;
        }
      }
    }

    // Rule 3: finder-like patterns
    function checkLine(arr) {
      for (var i = 0; i <= arr.length - 11; i++) {
        var p1 = arr[i] === 1 && arr[i+1] === -1 && arr[i+2] === 1 && arr[i+3] === 1 && arr[i+4] === 1 && arr[i+5] === -1 && arr[i+6] === 1 && arr[i+7] === -1 && arr[i+8] === -1 && arr[i+9] === -1 && arr[i+10] === -1;
        var p2 = arr[i] === -1 && arr[i+1] === -1 && arr[i+2] === -1 && arr[i+3] === -1 && arr[i+4] === 1 && arr[i+5] === -1 && arr[i+6] === 1 && arr[i+7] === 1 && arr[i+8] === 1 && arr[i+9] === -1 && arr[i+10] === 1;
        if (p1 || p2) penalty += 40;
      }
    }
    for (var r3 = 0; r3 < size; r3++) {
      checkLine(modules[r3]);
      var colArr = [];
      for (var cr = 0; cr < size; cr++) colArr.push(modules[cr][r3]);
      checkLine(colArr);
    }

    // Rule 4: dark ratio
    var darkCount = 0;
    for (var r4 = 0; r4 < size; r4++) {
      for (var c4 = 0; c4 < size; c4++) {
        if (modules[r4][c4] === 1) darkCount++;
      }
    }
    var percent = (darkCount * 100) / (size * size);
    var k = Math.floor(Math.abs(percent - 50) / 5);
    penalty += k * 10;
    return penalty;
  }

  function generateMatrix(text) {
    var bytes = utf8Bytes(String(text || ""));
    var version = selectVersion(bytes.length);
    var dataCodewords = encodeDataBits(bytes, version);
    var finalCodewords = buildFinalCodewords(dataCodewords, version);
    var matrix = createMatrix(version);
    placeData(matrix, finalCodewords);

    var bestMask = 0;
    var bestScore = Infinity;
    var bestModules = null;

    for (var m = 0; m < 8; m++) {
      var candidate = matrix.modules.map(function (row) {
        return new Int8Array(row);
      });
      for (var r = 0; r < matrix.size; r++) {
        for (var c = 0; c < matrix.size; c++) {
          if (!matrix.isFunc[r][c] && maskCondition(m, r, c)) {
            candidate[r][c] = -candidate[r][c];
          }
        }
      }
      applyFormatInfo(candidate, matrix.size, m);
      var score = penaltyScore(candidate, matrix.size);
      if (score < bestScore) {
        bestScore = score;
        bestMask = m;
        bestModules = candidate;
      }
    }

    return {
      version: version,
      mask: bestMask,
      size: matrix.size,
      modules: bestModules
    };
  }

  function toSVG(text) {
    var qr = generateMatrix(text);
    var size = qr.size;
    var modules = qr.modules;
    var paths = [];
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        if (modules[r][c] === 1) {
          paths.push("M" + c + "," + r + "h1v1h-1z");
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      size +
      " " +
      size +
      '" shape-rendering="crispEdges">' +
      '<rect width="100%" height="100%" fill="#ffffff"/>' +
      '<path d="' +
      paths.join("") +
      '" fill="#0b0b12"/>' +
      "</svg>"
    );
  }

  global.SimpleQRCode = {
    generateMatrix: generateMatrix,
    toSVG: toSVG
  };
})(window);
