export interface H3Profile { quant: "FP16" | "INT8" | "GGUF_Q4"; offloadEncoder: boolean; tiledVae: boolean; maxMp: number; }

export function selectH3Profile(vramGb: number): H3Profile {
  if (vramGb >= 32) return { quant: "FP16", offloadEncoder: false, tiledVae: false, maxMp: 16 };
  if (vramGb >= 16) return { quant: "INT8", offloadEncoder: true, tiledVae: true, maxMp: 8 };
  return { quant: "GGUF_Q4", offloadEncoder: true, tiledVae: true, maxMp: 2 };
}
